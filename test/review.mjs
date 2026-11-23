// Bug-hunt checks: size boundary, odd inputs, live-pipe release, client puzzle solver, zip names, bundle validation.
import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';
const B=process.env.BASE||'http://localhost:3000';let ck='';
const post=async(p,b,h={},raw)=>{const r=await fetch(B+'/api/v1/'+p,{method:'POST',headers:{'content-type':'application/json',cookie:ck,...h},body:raw??JSON.stringify(b)});const sc=r.headers.get('set-cookie');if(sc)ck=sc.split(';')[0];let j={};try{j=r.status==204?{}:await r.json()}catch{}return{s:r.status,j}};
const eq=(n,a,b)=>{if(a!==b){console.error('FAIL',n,a,b);process.exitCode=1}else console.log('ok  ',n)};
const rnd=n=>crypto.randomBytes(n).toString('base64url'),mk=()=>({lookupId:rnd(32),iv:rnd(12),ciphertext:'QUJD'});
const src=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8').split('class App{')[0];
const ctx={matchMedia:()=>({matches:true}),fetch:(u,o)=>fetch(B+u,{...o,headers:{...o.headers,cookie:ck}}),crypto:globalThis.crypto,TextEncoder,TextDecoder,btoa,atob,Blob,File:globalThis.File,Response,URL,console};
vm.createContext(ctx);vm.runInContext(src+';this.solve=solve;this.zip=zip;this.safeName=safeName;this.unpack=unpack',ctx);
// 1. size boundary: content of exactly 10 MB plus the bundle header must be accepted
eq('10 MB bundle accepted',(await post('pipes',{...mk(),ciphertext:'A'.repeat(Math.ceil((10485760+16+4096)*4/3))})).s,201);
eq('far over the limit refused',(await post('pipes',{...mk(),ciphertext:'A'.repeat(Math.ceil((10485760+16+70000)*4/3))})).s,413);
// 2. odd inputs never crash the server
const bad=['','null','[]','123','"x"','{','{"lookupId":1}','{"lookupId":null,"senderToken":[]}','{"lookupId":{"a":1}}','{"lookupId":"'+'A'.repeat(43)+'","ackToken":5}'];let worst=0;
for(const p of['pipes','pipes/open','pipes/ack','pipes/status','pipes/cancel'])for(const x of bad){const r=await post(p,null,{},x);if(r.s>worst&&r.s!=429)worst=r.s}
eq('odd inputs only give 4xx',worst<500&&worst>=400,true);eq('server still healthy',(await fetch(B+'/healthz')).status,200);
// 3. live-pipe limit is released when a pipe is cancelled
ck='';const made=[];
async function mkp(){const x=mk();let r=await post('pipes',x);if(r.s==428)r=await post('pipes',x,{'x-pow':await ctx.solve(r.j.challenge)});return{r,x}}
for(let i=0;i<5;i++){const m=await mkp();made.push(m);if(m.r.s!=201)eq('pipe '+(i+1)+' created (puzzle solved by the real client code)',m.r.s,201)}
eq('5 live pipes allowed (client puzzle solver accepted)',made.every(m=>m.r.s==201),true);
eq('6th live pipe refused',(await post('pipes',mk())).s,429);
eq('cancel one',(await post('pipes/cancel',{lookupId:made[0].x.lookupId,senderToken:made[0].r.j.senderToken})).s,204);
eq('slot is free again',(await mkp()).r.s,201);
// 4. file names cannot escape a zip folder
const names=['../../evil.txt','a/b\\c.txt','..hidden','con:fig?.txt',''];
eq('names are safe',names.map(ctx.safeName).every(n=>!/[\\/:*?"<>|]/.test(n)&&!n.startsWith('.')&&n.length>0),true);
const z=ctx.zip([{name:ctx.safeName('../../evil.txt'),bytes:new TextEncoder().encode('x')}]);fs.writeFileSync('/tmp/slip.zip',z);
// 5. a hostile bundle is rejected, not trusted
const man=new TextEncoder().encode(JSON.stringify({items:[{kind:'file',name:'x',type:'t',size:999}]})),buf=new Uint8Array(4+man.length+2);new DataView(buf.buffer).setUint32(0,man.length);buf.set(man,4);
let threw=false;try{await ctx.unpack(buf.buffer)}catch{threw=true}eq('bundle with a lying size is rejected',threw,true);
