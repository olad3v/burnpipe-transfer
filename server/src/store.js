import Redis from 'ioredis';
const L={
create:`if redis.call('EXISTS',KEYS[1])==1 then return 0 end
redis.call('HSET',KEYS[1],'state','active','iv',ARGV[1],'ct',ARGV[2],'note',ARGV[3],'senderTokenHash',ARGV[4],'expiresAt',ARGV[5])
redis.call('EXPIRE',KEYS[1],ARGV[6]) return 1`,
open:`local s=redis.call('HGET',KEYS[1],'state')
if s~='active' and s~='pending_burn' then return nil end
redis.call('HSET',KEYS[1],'state','pending_burn','ackTokenHash',ARGV[1])
local v=redis.call('HMGET',KEYS[1],'iv','ct','note','expiresAt')
return {s,v[1],v[2],v[3],v[4]}`,
ack:`local s=redis.call('HGET',KEYS[1],'state')
if not s then return 'none' end
if redis.call('HGET',KEYS[1],'ackTokenHash')~=ARGV[1] then return 'bad' end
if s=='burned' then return 'ok' end
if s~='pending_burn' then return 'bad' end
redis.call('HDEL',KEYS[1],'iv','ct','note')
redis.call('HSET',KEYS[1],'state','burned')
redis.call('EXPIRE',KEYS[1],ARGV[2]) return 'ok'`,
cancel:`local s=redis.call('HGET',KEYS[1],'state')
if not s then return 'none' end
if redis.call('HGET',KEYS[1],'senderTokenHash')~=ARGV[1] then return 'bad' end
if s=='pending_burn' then return 'busy' end
if s~='active' then return 'bad' end
redis.call('HDEL',KEYS[1],'iv','ct','note')
redis.call('HSET',KEYS[1],'state','cancelled')
redis.call('EXPIRE',KEYS[1],ARGV[2]) return 'ok'`};
const K=id=>'pipe:'+id;
function redisStore(url){const r=new Redis(url,{maxRetriesPerRequest:2});
return{kind:'redis',ping:()=>r.ping(),
create:async(id,d,ttl)=>(await r.eval(L.create,1,K(id),d.iv,d.ct,d.note,d.senderTokenHash,String(d.expiresAt),String(ttl)))==1,
open:async(id,ah)=>{const v=await r.eval(L.open,1,K(id),ah);return v?{state:v[0],iv:v[1],ct:v[2],note:v[3]||'',expiresAt:+v[4]}:null},
ack:(id,h,tomb)=>r.eval(L.ack,1,K(id),h,String(tomb)),
cancel:(id,h,tomb)=>r.eval(L.cancel,1,K(id),h,String(tomb)),
status:async id=>{const[state,senderTokenHash,expiresAt]=await r.hmget(K(id),'state','senderTokenHash','expiresAt');return state?{state,senderTokenHash,expiresAt:+expiresAt}:null},
hit:async(k,sec)=>{const n=await r.incr(k);await r.expire(k,sec,'NX');return n},
count:async k=>({n:+(await r.get(k))||0,ttl:await r.ttl(k)}),
touch:(k,sec)=>r.expire(k,sec),del:k=>r.del(k),get:k=>r.get(k),take:k=>r.getdel(k),set:(k,v,sec)=>r.set(k,v,'EX',sec),incrBy:async(k,n,sec)=>{const v=await r.incrby(k,n);await r.expire(k,sec,'NX');return v},setnx:async(k,sec)=>(await r.set(k,'1','EX',sec,'NX'))=='OK',mem:async()=>{const i=await r.info('memory'),u=+(i.match(/used_memory:(\d+)/)||[])[1],m=+(i.match(/maxmemory:(\d+)/)||[])[1];return m?u/m:0}}}
// Dev-only fallback so `npm start` works without Redis. Same behavior, single process, not for production.
function memStore(){const m=new Map(),g=k=>{const e=m.get(k);if(e&&e.at<Date.now()){m.delete(k);return null}return e||null},put=(k,v,s)=>m.set(k,{v,at:Date.now()+s*1000});
setInterval(()=>{for(const k of [...m.keys()])g(k)},30000).unref();
return{kind:'memory',ping:async()=>'PONG',
create:async(id,d,ttl)=>{if(g(K(id)))return false;put(K(id),{state:'active',...d},ttl);return true},
open:async(id,ah)=>{const e=g(K(id));if(!e||!['active','pending_burn'].includes(e.v.state))return null;Object.assign(e.v,{state:'pending_burn',ackTokenHash:ah});return{...e.v}},
ack:async(id,h,tomb)=>{const e=g(K(id));if(!e)return'none';if(e.v.ackTokenHash!==h)return'bad';if(e.v.state=='burned')return'ok';if(e.v.state!='pending_burn')return'bad';Object.assign(e.v,{state:'burned',iv:null,ct:null,note:null});e.at=Date.now()+tomb*1000;return'ok'},
cancel:async(id,h,tomb)=>{const e=g(K(id));if(!e)return'none';if(e.v.senderTokenHash!==h)return'bad';if(e.v.state=='pending_burn')return'busy';if(e.v.state!='active')return'bad';Object.assign(e.v,{state:'cancelled',iv:null,ct:null,note:null});e.at=Date.now()+tomb*1000;return'ok'},
status:async id=>{const e=g(K(id));return e?{state:e.v.state,senderTokenHash:e.v.senderTokenHash,expiresAt:e.v.expiresAt}:null},
hit:async(k,s)=>{const e=g(k);if(!e){put(k,1,s);return 1}return++e.v},
count:async k=>{const e=g(k);return e?{n:e.v,ttl:Math.ceil((e.at-Date.now())/1000)}:{n:0,ttl:-2}},
touch:async(k,s)=>{const e=g(k);if(e)e.at=Date.now()+s*1000},del:async k=>{m.delete(k)},get:async k=>{const e=g(k);return e?String(e.v):null},take:async k=>{const e=g(k);if(!e)return null;m.delete(k);return String(e.v)},set:async(k,v,s)=>{put(k,v,s)},incrBy:async(k,n,s)=>{const e=g(k);if(!e){put(k,n,s);return n}e.v=(+e.v)+n;return e.v},setnx:async(k,s)=>{if(g(k))return false;put(k,1,s);return true},mem:async()=>{let n=0;for(const k of[...m.keys()]){const e=g(k);if(e&&e.v&&e.v.ct)n+=e.v.ct.length}return n/(+process.env.MEM_LIMIT_BYTES||200*1048576)}}}
export const createStore=url=>url?redisStore(url):memStore();
