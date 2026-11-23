import express from 'express';import http from 'node:http';import crypto from 'node:crypto';import path from 'node:path';import fs from 'node:fs';import{fileURLToPath}from 'node:url';import{Server}from 'socket.io';import{createStore}from './store.js';
try{for(const l of fs.readFileSync(path.join(process.cwd(),'.env'),'utf8').split(/\r?\n/)){const m=l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);if(m&&!l.trim().startsWith('#')&&!(m[1] in process.env))process.env[m[1]]=m[2].replace(/^["']|["']$/g,'')}}catch{}
const PORT=+process.env.PORT||3000,MB=1048576,MAX=+process.env.MAX_BUNDLE_BYTES||10*MB,CT_MAX=Math.ceil((MAX+16+65536)*4/3),TTL=300,TOMB=3600;
const store=createStore(process.env.REDIS_URL);
if(store.kind=='memory')console.warn('[burnpipe] REDIS_URL not set: using the in-memory store (one server, nothing is saved to disk). Fine for a demo.');
const SECRET=process.env.RL_SECRET||crypto.randomBytes(32).toString('hex');
const hmac=s=>crypto.createHmac('sha256',SECRET).update(s).digest('hex'),sha=s=>crypto.createHash('sha256').update(s).digest('hex'),tok=()=>crypto.randomBytes(32).toString('base64url');
const isId=s=>typeof s=='string'&&/^[A-Za-z0-9_-]{43}$/.test(s),isB64=(s,m)=>typeof s=='string'&&s.length<=m&&/^[A-Za-z0-9_-]*$/.test(s);
const cookie=(r,n)=>(r.headers.cookie||'').split(';').map(s=>s.trim().split('=')).find(p=>p[0]==n)?.[1];
const fail=(res,st,error,x={})=>res.status(st).json({error,...x}),busy=res=>{console.error('[burnpipe] store error');fail(res,503,'server_busy')};
const app=express(),server=http.createServer(app),io=new Server(server);
app.disable('x-powered-by');app.set('trust proxy',process.env.TRUST_PROXY==='true'?1:false);
app.use((req,res,next)=>{let h=req.headers.host||'';if(!/^[\w.:-]+$/.test(h))h='';
 res.set({'Content-Security-Policy':`default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' ws://${h} wss://${h}; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'});
 if(req.secure)res.set('Strict-Transport-Security','max-age=63072000; includeSubDomains');if(req.path.startsWith('/api'))res.set('Cache-Control','no-store');
 let rid=cookie(req,'rid');if(!/^[a-f0-9]{32}$/.test(rid||'')){rid=crypto.randomBytes(16).toString('hex');res.cookie('rid',rid,{httpOnly:true,sameSite:'strict',secure:req.secure,maxAge:864e5})}req.rid=rid;next()});
app.use(express.json({limit:CT_MAX+8192}));
// ---- token buckets (receiver attempts) ----
const bget=async(k,cap,ms)=>{const v=await store.get(k);let[t,ts]=v?v.split('|').map(Number):[cap,Date.now()];return Math.min(cap,t+(Date.now()-ts)/ms)};
const bset=(k,t,cap,ms)=>store.set(k,t+'|'+Date.now(),Math.ceil(cap*ms/1000)+60);
// ---- puzzle (proof of work) ----
const chal=d=>{const id=crypto.randomBytes(16).toString('base64url'),exp=Date.now()+12e4;return{id,difficulty:d,expiresAt:exp,sig:hmac(`${id}|${d}|${exp}`)}};
async function pow(req,need){const h=req.headers['x-pow'];if(typeof h!='string')return false;const[id,d,exp,sig,n]=h.split('.');
 if(!id||!n||!/^\d{1,10}$/.test(n)||+d<need||+exp<Date.now()||hmac(`${id}|${d}|${exp}`)!==sig)return false;
 const x=crypto.createHash('sha256').update(`${id}|${n}`).digest();let z=0;for(const v of x){if(v==0){z+=8;continue}z+=Math.clz32(v)-24;break}
 return z>=+d&&await store.setnx('pow:'+id,120)}
let mc=[0,0];const memf=async()=>{if(Date.now()-mc[0]>5000)mc=[Date.now(),await store.mem().catch(()=>0)];return mc[1]};
// ---- usage allowances: [name, window seconds, pipes, bytes]; per device, per IP is 5x ----
const LIM=[['live',300,5,0],['h',3600,10,50*MB],['d',86400,30,150*MB]];
app.post('/api/v1/pipes',async(req,res)=>{try{const b=req.body||{};
 if(typeof b.ciphertext=='string'&&b.ciphertext.length>CT_MAX)return fail(res,413,'payload_too_large');
 if(!isId(b.lookupId)||!isB64(b.iv,16)||b.iv.length!=16||!b.ciphertext||!isB64(b.ciphertext,CT_MAX)||(b.note!=null&&(typeof b.note!='string'||b.note.length>60)))return fail(res,400,'bad_request');
 const size=Math.floor(b.ciphertext.length*3/4),day=new Date().toISOString().slice(0,10),sc={dev:hmac(day+'|d|'+req.rid),ip:hmac(day+'|i|'+req.ip)},keys=[];let soft=0;
 for(const[nm,sec,max,mb]of LIM)for(const[sn,mul]of[['dev',1],['ip',5]]){const kp=`u:${nm}:p:${sn}:${sc[sn]}`,kb=`u:${nm}:b:${sn}:${sc[sn]}`,p=await store.count(kp),by=await store.count(kb);
  if(p.n+1>max*mul||(mb&&by.n+size>mb*mul))return res.status(429).json({error:'quota_exceeded',retryAfter:Math.max(p.ttl,by.ttl,60)});
  if(p.n+1>=.8*max*mul||(mb&&by.n+size>=.8*mb*mul))soft=1;keys.push([kp,1,sec],[kb,size,sec])}
 const mf=await memf();let need=soft?14:0;if(mf>=.95||(mf>=.85&&size>MB))return fail(res,503,'server_busy');if(mf>=.7&&size>MB)need=18;
 if(need&&!await pow(req,need))return res.status(428).json({error:'pow_required',challenge:chal(need)});
 const senderToken=tok(),expiresAt=Date.now()+TTL*1000;
 if(!await store.create(b.lookupId,{iv:b.iv,ct:b.ciphertext,note:b.note||'',senderTokenHash:sha(senderToken),expiresAt},TTL))return fail(res,409,'lookup_collision');
 for(const[k,n,s]of keys)await store.incrBy(k,n,s);await store.set('live:'+b.lookupId,sc.dev+'|'+sc.ip,TTL);res.status(201).json({expiresAt,senderToken})}catch(e){busy(res)}});
app.post('/api/v1/pipes/open',async(req,res)=>{try{const id=req.body?.lookupId;if(!isId(id))return fail(res,400,'bad_request');
 const DK='rl:a:'+hmac(req.rid+'|'+req.ip),IK='rl:ai:'+hmac(req.ip);let dt=await bget(DK,3,12e4),it=await bget(IK,15,24e3);
 if(dt<1||it<1)return res.status(429).json({error:'rate_limited',retryAfter:Math.ceil(Math.max((1-dt)*120,(1-it)*24))});
 const ackToken=tok(),p=await store.open(id,sha(ackToken));
 if(!p){dt-=1;it-=1;await bset(DK,dt,3,12e4);await bset(IK,it,15,24e3);return fail(res,404,'pipe_not_found',{attemptsLeft:Math.max(0,Math.floor(dt))})}
 await store.del(DK);if(p.state=='active')io.to(id).emit('pipe:opened',{at:Date.now()});
 res.json({iv:p.iv,ciphertext:p.ct,note:p.note,ackToken})}catch(e){busy(res)}});
async function rel(id){const v=await store.take('live:'+id);if(!v)return;const[d,i]=v.split('|');for(const k of['u:live:p:dev:'+d,'u:live:p:ip:'+i]){const c=await store.count(k);if(c.n>0)await store.incrBy(k,-1,300)}}
async function doAck(id,t){if(!isId(id)||!isId(t))return'bad_request';const r=await store.ack(id,sha(t),TOMB);if(r=='ok'){await rel(id);io.to(id).emit('pipe:burned',{at:Date.now()})}return r}
const lim=async(res,k,max,sec)=>{const n=await store.hit(k,sec);if(n<=max)return false;const c=await store.count(k);res.status(429).json({error:'rate_limited',retryAfter:c.ttl>0?c.ttl:sec});return true};
app.post('/api/v1/pipes/ack',async(req,res)=>{try{if(await lim(res,'rl:x:'+hmac(req.ip),60,60))return;const r=await doAck(req.body?.lookupId,req.body?.ackToken);
 if(r=='ok')return res.status(204).end();if(r=='bad_request')return fail(res,400,r);fail(res,404,'pipe_not_found')}catch(e){busy(res)}});
app.post('/api/v1/pipes/status',async(req,res)=>{try{const{lookupId:id,senderToken:t}=req.body||{};if(!isId(id)||!isId(t))return fail(res,400,'bad_request');
 if(await lim(res,'rl:st:'+sha(t),60,60))return;const s=await store.status(id);if(!s||s.senderTokenHash!==sha(t))return fail(res,404,'pipe_not_found');res.json({state:s.state,expiresAt:s.expiresAt})}catch(e){busy(res)}});
app.post('/api/v1/pipes/cancel',async(req,res)=>{try{const{lookupId:id,senderToken:t}=req.body||{};if(!isId(id)||!isId(t))return fail(res,400,'bad_request');
 if(await lim(res,'rl:x:'+hmac(req.ip),60,60))return;const r=await store.cancel(id,sha(t),TOMB);
 if(r=='ok'){await rel(id);io.to(id).emit('pipe:cancelled',{at:Date.now()});return res.status(204).end()}if(r=='busy')return fail(res,409,'pipe_in_use');fail(res,404,'pipe_not_found')}catch(e){busy(res)}});
app.get('/healthz',async(q,r)=>{try{await store.ping();r.send('ok')}catch{r.status(503).send('down')}});
const here=path.dirname(fileURLToPath(import.meta.url)),PUB=path.join(here,'../../public'),PAGES=path.join(here,'../pages');
const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SITE={OPERATOR:process.env.OPERATOR||'BurnPipe Transfer',CONTACT_EMAIL:process.env.CONTACT_EMAIL||'burnpipetransfer@proton.me'};
const page=n=>(q,r)=>{const f=path.join(PAGES,n+'.html'),d=fs.statSync(f).mtime.toISOString().slice(0,10);r.type('html').send(fs.readFileSync(f,'utf8').replace(/\{\{(\w+)\}\}/g,(m,k)=>k=='UPDATED'?d:esc(SITE[k]??m)))};
for(const n of['terms','privacy','contact'])app.get('/'+n,page(n));
app.get('/favicon.ico',(q,r)=>r.redirect(301,'/favicon.svg'));
app.use(express.static(PUB,{maxAge:process.env.NODE_ENV=='production'?'1h':0,setHeaders:(res,p)=>{if(p.endsWith('sw.js'))res.set('Cache-Control','no-cache')}}));
app.use((q,r,n)=>q.method!='GET'||q.path.startsWith('/api')||q.path.startsWith('/socket.io')?n():r.status(404).type('html').send(fs.readFileSync(path.join(PAGES,'404.html'),'utf8')));
app.use((e,req,res,next)=>e.type=='entity.too.large'?fail(res,413,'payload_too_large'):fail(res,400,'bad_request'));
io.on('connection',s=>{
 s.on('sender:subscribe',async(p,cb)=>{try{const st=isId(p?.lookupId)&&isId(p?.senderToken)&&await store.status(p.lookupId);
  if(!st||st.senderTokenHash!==sha(p.senderToken))return cb?.({error:'pipe_not_found'});s.join(p.lookupId);cb?.({state:st.state,expiresAt:st.expiresAt})}catch{cb?.({error:'server_busy'})}});
 s.on('receiver:ack',async(p,cb)=>{try{cb?.({ok:await doAck(p?.lookupId,p?.ackToken)=='ok'})}catch{cb?.({ok:false})}})});
server.listen(PORT,()=>console.log(`[burnpipe] listening on :${PORT} (${store.kind} store)`));
