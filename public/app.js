
const I={flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
eyeoff:'<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
inbox:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
warn:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
userx:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" x2="22" y1="8" y2="13"/><line x1="22" x2="17" y1="8" y2="13"/>',
arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
chevl:'<path d="m15 18-6-6 6-6"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',chevr:'<path d="m9 18 6-6-6-6"/>',
shieldok:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'};
const ic=(n,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789',store=new Map(),te=new TextEncoder(),td=new TextDecoder(),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=c=>c.slice(0,4)+(c.length>4?' · '+c.slice(4):'');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,MB=1048576,TOTAL=10*MB,ITEM=TOTAL,MAXN=10,IMG=['image/png','image/jpeg','image/webp'];
const safeName=n=>String(n).replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_').replace(/^\.+/,'_').slice(0,200)||'file';
const fsz=n=>n>=MB?(+(n/MB).toFixed(1))+' MB':Math.max(1,Math.round(n/1024))+' KB';
const EM=`<span class="embers">${[0,1,2,3,4,5].map(i=>`<i style="left:${i*12-30}px;animation-delay:${i*.17}s"></i>`).join('')}</span>`;
const toUrl=(b,t)=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([b],{type:t}))});
const crcT=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc=b=>{let c=-1;for(let i=0;i<b.length;i++)c=crcT[(c^b[i])&255]^(c>>>8);return(c^-1)>>>0};
function zip(fs){const out=[],cd=[],u16=n=>[n&255,n>>8&255],u32=n=>[n&255,n>>8&255,n>>16&255,n>>>24&255];let off=0;
 for(const f of fs){const nm=te.encode(f.name),c=crc(f.bytes),z=f.bytes.length;
  out.push(new Uint8Array([0x50,0x4b,3,4,20,0,0,8,0,0,0,0,0x21,0,...u32(c),...u32(z),...u32(z),...u16(nm.length),0,0]),nm,f.bytes);
  cd.push(new Uint8Array([0x50,0x4b,1,2,20,0,20,0,0,8,0,0,0,0,0x21,0,...u32(c),...u32(z),...u32(z),...u16(nm.length),0,0,0,0,0,0,0,0,0,0,0,0,...u32(off)]),nm);off+=30+nm.length+z}
 const cs=cd.reduce((n,x)=>n+x.length,0),all=[...out,...cd,new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(fs.length),...u16(fs.length),...u32(cs),...u32(off),0,0])],o=new Uint8Array(all.reduce((n,x)=>n+x.length,0));let p=0;for(const x of all){o.set(x,p);p+=x.length}return o}
async function pack(a){const m=[],parts=[];
 if(a.draft.trim()){const b=te.encode(a.draft);m.push({kind:'text',size:b.length});parts.push(b)}
 for(const it of a.items){m.push({kind:it.kind,name:it.file.name,type:it.file.type||'application/octet-stream',size:it.file.size});parts.push(new Uint8Array(await it.file.arrayBuffer()))}
 const h=te.encode(JSON.stringify({items:m})),o=new Uint8Array(4+h.length+parts.reduce((n,x)=>n+x.length,0));new DataView(o.buffer).setUint32(0,h.length);o.set(h,4);let at=4+h.length;for(const x of parts){o.set(x,at);at+=x.length}return o}
async function unpack(buf){const u=new Uint8Array(buf),n=new DataView(u.buffer,u.byteOffset).getUint32(0),{items}=JSON.parse(td.decode(u.subarray(4,4+n)));if(!Array.isArray(items)||items.length>25)throw 0;let at=4+n;return items.map(m=>{const z=m.size;if(!Number.isInteger(z)||z<0||at+z>u.length)throw 0;const bytes=u.subarray(at,at+z);at+=z;const kind=m.kind=='text'?'text':m.kind=='image'&&IMG.includes(m.type)?'image':'file';return{kind,name:String(m.name||''),type:String(m.type||'application/octet-stream'),size:z,bytes}})}
const b64=b=>{const u=new Uint8Array(b);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),dur=s=>s>=60?Math.ceil(s/60)+' min':s+' s';
async function derive(code){const o=await hashwasm.argon2id({password:te.encode(code),salt:te.encode('burnpipe/v2'),parallelism:1,iterations:3,memorySize:65536,hashLength:64,outputType:'binary'});
 return{lookup:b64(o.slice(0,32)),key:await crypto.subtle.importKey('raw',o.slice(32),'AES-GCM',false,['encrypt','decrypt'])}}
async function api(path,body,pow){const r=await fetch('/api/v1/'+path,{method:'POST',headers:{'content-type':'application/json',...(pow?{'x-pow':pow}:{})},body:JSON.stringify(body)});const j=r.status==204?{}:await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'error'),{status:r.status,...j});return j}
async function solve(c){for(let n=0;;n++){const h=new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(c.id+'|'+n)));let z=0;for(const b of h){if(b==0){z+=8;continue}z+=Math.clz32(b)-24;break}if(z>=c.difficulty)return`${c.id}.${c.difficulty}.${c.expiresAt}.${c.sig}.${n}`}}
async function copy(t){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch{}a.remove()}}
class App{
 constructor(el){Object.assign(this,{el,mode:'home',kind:'text',items:[],items2:[],vw:-1,fx:0,sp:'compose',rp:'gate',hide:0,noteOpen:0,draft:'',note:'',err:'',tries:0,copied:'',arm:0,shown:0,touched:0,perm:(window.Notification&&Notification.permission)||'default'});
  el.onclick=e=>{const a=e.target.closest('[data-a]');if(a)this[a.dataset.a](a.dataset.v)};
  el.oninput=e=>{const t=e.target;if(t.id=='tx'){this.draft=t.value;el.querySelector('[data-a=create]').disabled=!this.ready();this.live()}
   else if(t.id=='nt'){this.note=t.value;el.querySelector('#nc').textContent=t.value.length+'/60'}
   else if(t.id=='gc'){const c=t.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);t.value=fmt(c);this.err='';this.eh();if(c.length==8)this.open(c)}};
  el.onchange=e=>{if(e.target.id=='fi'&&e.target.files.length)this.choose([...e.target.files])};el.onkeydown=e=>{if(e.target.id=='tx'&&e.key=='Enter'&&(e.ctrlKey||e.metaKey))this.create()};this.render()}
 eh(){const x=this.el.querySelector('#er');if(x)x.textContent=this.err}
 locked(){return this.mode=='send'?['waiting','opened'].includes(this.sp):this.mode=='recv'&&this.rp=='view'}
 setMode(m){if(this.locked())return;this.mode=m;this.err='';this.render()}
 home(){if(!this.locked()){this.mode='home';this.render()}}
 render(){const h0=this.mode=='home',v=this.mode=='recv'&&this.rp=='view',burned=this.mode=='send'&&this.sp=='burned',lk=this.locked();
  let h=`<header><button class="brand ${lk?'nl':''}" data-a="home" ${lk?'tabindex="-1"':''}>${ic('flame',22)}BurnPipe Transfer</button>${v?`<span class="badge"><span class="dot"></span>Connected</span>`:''}</header>`;
  if(!lk&&!burned&&!h0)h+=`<div class="seg"><button data-a="setMode" data-v="send" class="${this.mode=='send'?'on':''}">${ic('send',18)}Send</button><button data-a="setMode" data-v="recv" class="${this.mode=='recv'?'on':''}">${ic('inbox',18)}Receive</button></div>`;
  h+=h0?this.vh():this.mode=='send'?this.vs():this.vr();this.el.dataset.mode=h0?'home':'tool';const i=h.indexOf('</header>')+9,hd=h.slice(0,i),rest=h.slice(i),ft=`<footer class="sf"><span class="sl2">${ic('lock',16)}<span>Encrypted in your browser. Deleted after delivery or 5 minutes.</span></span><nav><a href="/terms" target="_blank" rel="noopener">Terms</a><a href="/privacy" target="_blank" rel="noopener">Privacy</a><a href="/contact" target="_blank" rel="noopener">Contact</a></nav></footer>`;this.el.innerHTML=`<div class="app">${hd}${h0?rest+ft:`<div class="cols"><div class="stack"><div class="main">${rest}</div>${ft}</div></div>`}</div>`;
  if(this.mode=='send'&&this.sp=='compose')this.el.querySelector('#tx')?.focus();if(this.mode=='recv'&&this.rp=='gate')this.el.querySelector('#gc').focus();this.el.scrollTop=0;this.upd();this.tick()}
 vh(){return`<div class="body hero"><div class="hl"><div class="logo">${ic('flame',30)}</div><h1>Send secure data. It burns after one read.</h1>
  <p>Move text, images and files to another device in seconds. No account, no trace.</p>
  <div class="cta"><button class="b" data-a="setMode" data-v="send">${ic('send')}Send data</button><button class="s" data-a="setMode" data-v="recv">${ic('inbox')}Receive data</button></div></div>
  <ul class="feat"><li><span class="fi">${ic('lock')}</span><div><b>Encrypted in your browser</b><span>The server only ever sees scrambled data, never your data.</span></div></li>
  <li><span class="fi">${ic('flame')}</span><div><b>Opens once, then erased</b><span>The moment it's delivered, it's permanently deleted.</span></div></li>
  <li><span class="fi">${ic('clock')}</span><div><b>Gone in 5 minutes</b><span>If nobody opens it, it expires on its own.</span></div></li>
  <li><span class="fi">${ic('userx')}</span><div><b>No account needed</b><span>Nothing to sign up for. Nothing to remember.</span></div></li></ul>
  <div class="how"><div class="hh"><b>How it works</b></div><div class="vp"><div class="track" style="transform:translateX(-${(this.si||0)*100}%)">${[['lock','1. Add your data',"Type text, or choose an image or file. It's encrypted on your device before it goes anywhere."],['send','2. Share the code',"You get an 8-character code. Send it to your receiver any way you like."],['flame','3. It burns',"They enter the code and copy the data. The pipe is erased for good."]].map(s=>`<div class="sl"><div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join('')}</div></div><div class="dots"><button class="ar" data-a="sl" data-v="-1" aria-label="Previous step">${ic('chevl',18)}</button><span class="dd">${[0,1,2].map(i=>`<i class="${i==(this.si||0)?'on':''}"></i>`).join('')}</span><button class="ar" data-a="sl" data-v="1" aria-label="Next step">${ic('chevr',18)}</button></div></div></div>`}
 vs(){const p=this.sp;
  if(p=='compose'||p=='creating'){const c=p=='creating';return`<div class="body">${this.tabs()}${this.kind!='text'?this.pick():`<div><textarea id="tx" class="${this.hide?'mask':''}" placeholder="Type or paste text, links, passwords, notes..." ${c?'disabled':''}>${esc(this.draft)}</textarea><div class="row"><span class="e2e">${ic('shieldok',18)}End-to-end encrypted</span><button class="g" data-a="tgl" aria-pressed="${!!this.hide}">${ic(this.hide?'eye':'eyeoff',18)}${this.hide?'Show':'Hide'}</button></div></div>`}
  ${this.noteOpen?`<div><input id="nt" maxlength="60" placeholder="Context note, e.g. API Keys for Dev Team" value="${esc(this.note)}"><div class="help">Visible to the receiver and <b>not encrypted</b>. Don't put secrets here. <span id="nc">${this.note.length}/60</span></div></div>`:`<button class="link" data-a="nto">${ic('plus',18)}Add a context note</button>`}
  ${this.meter()}<div class="err" id="er">${esc(this.err)}</div><button class="b" data-a="create" ${c||!this.ready()?'disabled':''}>${c?'<span class="spin"></span>Encrypting…':ic('flame')+'Create Pipe'}</button></div>`}
  if(p=='waiting'||p=='opened'){const o=p=='opened';return`<div class="body"><div><b>Share this code with your receiver</b><div class="help">It will expire in 5 minutes.</div></div><div class="codecard" aria-label="Pipe code">${fmt(this.code)}</div>
  <button class="s" data-a="cpc">${this.copied=='c'?ic('check')+'Copied':ic('copy')+'Copy code'}</button>
  ${o?'':`<div class="cd" id="cdw">${ic('clock',18)}<span id="cdt">5:00</span><div class="bar"><i id="cdb"></i></div></div><div class="help" id="low"></div>`}
  <div class="st" role="status">${o?ic('eye',18)+'Receiver opened it. Confirming delivery…':'<span class="dot pulse"></span>Waiting for receiver…'}</div>
  ${!o&&this.perm=='default'?`<button class="link" data-a="alerts">${ic('bell',18)}Get notified when it's delivered</button>`:''}
  ${o?'':`<button class="g" data-a="cancel">${ic('x',18)}${this.arm?'Tap again to cancel':'Cancel pipe'}</button>`}</div>`}
  if(p=='burned')return`<div class="body take"><div class="ring">${ic('flame',52)}</div><h2>Pipe Burned!</h2><p>Data successfully delivered and completely erased from the database.</p><button class="b" data-a="again">${ic('send')}Send another</button></div>`;
  return`<div class="body take"><div class="ring">${ic('hourglass',48)}</div><h2>Pipe expired</h2><p>Nobody opened it in time, and it's been erased.</p><button class="b" data-a="again" data-v="keep">${ic('flame')}Create new pipe</button></div>`}
 vr(){if(this.rp=='gate'||this.rp=='opening'){const o=this.rp=='opening';return`<div class="body"><label for="gc"><b>Enter Pipe Code</b></label><input id="gc" class="gate" inputmode="text" autocomplete="off" spellcheck="false" placeholder="e.g., K7M4 · QXPD" ${o?'disabled':''}><div class="err" id="er" aria-live="assertive">${esc(this.err)}</div><button class="b" data-a="submit" ${o?'disabled':''}>${o?'<span class="spin"></span>Opening…':'Open Pipe'+ic('arrow')}</button></div>`}
  const T=this.items2.find(i=>i.kind=='text'),A=this.items2.filter(i=>i.kind!='text');
  return`<div class="body">${this.note2?`<div class="help">Incoming Payload Context: <b>${esc(this.note2)}</b></div>`:''}
  ${T?`<div class="payload" id="pl">${this.shown?esc(this.plain):'••••••••••••••••'}</div><button class="b" data-a="cpd">${this.copied=='d'?ic('check')+'Copied':ic('copy')+'Copy text'}</button><button class="s" data-a="rev">${ic(this.shown?'eyeoff':'eye',18)}${this.shown?'Hide Text':'Reveal Text'}</button>`:''}
  ${A.length?`<div class="stk">${A.map(it=>{const i=this.items2.indexOf(it);return`<div class="rrow"><button class="rmain" data-a="${it.kind=='image'?'view':'dl'}" data-v="${i}">${ic(it.kind=='image'?'image':'file',22)}<span class="fm"><b>${esc(it.name)}</b><span>${fsz(it.size)}</span></span></button><button class="rdl" data-a="dl" data-v="${i}" aria-label="Download ${esc(it.name)}">${ic('inbox',20)}</button></div>`}).join('')}</div>`:''}
  ${this.items2.length>1?`<button class="b" data-a="dlAll">${ic('inbox')}Download all</button>`:''}<button class="s" data-a="wipe">${ic('trash',18)}${this.arm?'Tap again to wipe':'Wipe Screen'}</button>
  <div class="err">${this.dlErr||(this.arm&&!this.touched?"You haven't saved this yet.":'')}</div></div>${this.vw>=0?this.viewer():''}${this.cf?this.confirm():''}<div class="foot">${ic('warn',20)}<span>WARNING: This data now exists ONLY on this screen. If you refresh, navigate away, or close this tab, it is gone forever.</span></div>`}
 sl(v){this.si=((this.si||0)+(+v)+3)%3;this.lt=Date.now();const t=this.el.querySelector('.track');if(t){t.style.transform=`translateX(-${this.si*100}%)`;this.el.querySelectorAll('.dots i').forEach((d,i)=>d.classList.toggle('on',i==this.si))}}
 auto(){if(this.mode!='home'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!this.lt)this.lt=Date.now();if(Date.now()-this.lt>4500)this.sl(1)}
 tabs(){const n=k=>this.items.filter(i=>i.kind==k).length;return`<div class="tabs" role="tablist">${[['text','Text','type'],['image','Image','image'],['file','File','file']].map(t=>{const c=t[0]=='text'?(this.draft.trim()?1:0):n(t[0]);return`<button role="tab" aria-selected="${this.kind==t[0]}" class="${this.kind==t[0]?'on':''}" data-a="setKind" data-v="${t[0]}">${ic(t[2],18)}${t[1]}${c?(t[0]=='text'?'<i class="pip"></i>':`<i class="cnt">${c}</i>`):''}</button>`}).join('')}</div>`}
 setKind(k){if(this.sp=='creating')return;this.kind=k;this.err='';this.render()}
 ready(){return!!this.draft.trim()||this.items.length>0}
 used(){return this.items.reduce((n,i)=>n+i.file.size,0)+te.encode(this.draft).length}
 pick(){const k=this.kind,L=this.items.map((it,i)=>[it,i]).filter(x=>x[0].kind==k),full=this.items.length>=MAXN||this.used()>=TOTAL;
  return`<div class="stk">${L.map(([it,i])=>`<div class="fcard">${it.prev?`<img src="${it.prev}" alt="">`:`<span class="fi">${ic('file')}</span>`}<div class="fm"><b>${esc(it.file.name)}</b><span>${fsz(it.file.size)}</span></div><button class="g" data-a="removeItem" data-v="${i}" aria-label="Remove ${esc(it.file.name)}">${ic('x',18)}</button></div>`).join('')}
  ${full?`<div class="help">${this.items.length>=MAXN?'Maximum of '+MAXN+' items.':fsz(TOTAL)+' limit reached.'}</div>`:`<label class="drop ${L.length?'sm':''}"><input id="fi" type="file" multiple ${k=='image'?'accept="image/png,image/jpeg,image/webp"':''} hidden>${ic('upload',L.length?22:28)}<b>${L.length?'Add another':'Choose'} ${k=='image'?'image':'file'}${L.length?'':'s'}</b><span>${k=='image'?'PNG, JPG or WebP':'Any file type'}</span></label>`}
  <div class="row"><span class="e2e">${ic('shieldok',18)}End-to-end encrypted</span></div></div>`}
 async choose(list){this.err='';const k=this.kind,skip=new Set(),mx=`Maximum of ${MAXN} items.`;try{let used=this.used();
  for(const f of list){
   if(this.items.length>=MAXN){skip.add(mx);break}
   if(k=='image'&&!IMG.includes(f.type)){skip.add('Unsupported image format.');continue}
   if(f.size>ITEM){skip.add(`${k=='image'?'Image':'File'} is larger than ${fsz(ITEM)}.`);continue}
   if(used+f.size>TOTAL){skip.add(`Total size is over ${fsz(TOTAL)}.`);continue}
   this.items.push({kind:k,file:f,prev:k=='image'?await toUrl(f,f.type):''});used+=f.size}
  this.err=skip.size?[...skip].join(' ')+(skip.size==1&&skip.has(mx)?'':` Try another ${k}.`):''}catch{this.err='Could not read this file. Try again.'}this.render()}
 removeItem(i){this.items.splice(+i,1);this.err='';this.render()}
 dl(i){this.cf={k:'one',i:+i};this.render()}
 async okDl(){const c=this.cf;this.cf=null;if(c.k=='one')await this.doDl(c.i);else await this.doDlAll()}
 noDl(){this.cf=null;this.render()}
 dlAll(){this.cf={k:'all'};this.render()}
 confirm(){const c=this.cf,one=c.k=='one',it=one?this.items2[c.i]:null;return`<div class="mod" role="alertdialog" aria-modal="true" aria-label="Confirm download"><div class="sh"><span class="wi">${ic('warn',28)}</span><b class="ct">${one?'Do you trust this file?':'Do you trust these files?'}</b><span class="help">${one?esc(it.name)+' · '+fsz(it.size)+'. ':''}Only download files from someone you trust.</span><button class="b" data-a="noDl">Cancel</button><button class="s" data-a="okDl">Download anyway</button></div></div>`}
 async doDl(i){const it=this.items2[+i];this.dlErr='';this.touched=1;try{this.saveBlob(safeName(it.name),new Blob([it.bytes],{type:it.type}))}catch{this.dlErr='Could not save this file.'}this.render()}
 saveBlob(n,b){const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
 async doDlAll(){this.dlErr='';this.touched=1;const c={},fs=this.items2.map(it=>{const n=it.kind=='text'?'text.txt':safeName(it.name),k=c[n]=(c[n]||0)+1,m=n.match(/^(.*?)(\.[^.]*)?$/);return{name:k>1?m[1]+' ('+k+')'+(m[2]||''):n,bytes:it.bytes}});
  try{this.saveBlob('burnpipe.zip',new Blob([zip(fs)],{type:'application/zip'}))}catch{this.dlErr='Could not save the zip.'}this.render()}
 async view(i){const it=this.items2[+i];this.touched=1;this.vsrc=await toUrl(it.bytes,it.type);this.vw=+i;this.render()}
 closeView(){this.vw=-1;this.vsrc='';this.render()}
 viewer(){const it=this.items2[this.vw];return`<div class="mod" role="dialog" aria-modal="true" aria-label="Image viewer"><img src="${this.vsrc}" alt="${esc(it.name)}"><div class="two"><button class="s" data-a="dl" data-v="${this.vw}">${ic('inbox',18)}Download</button><button class="s" data-a="closeView">${ic('x',18)}Close</button></div></div>`}
 meter(){const u=this.used(),n=this.items.length+(this.draft.trim()?1:0);if(!n)return'';const pct=u/TOTAL*100,w=pct>=80;return`<div class="meter ${w?'warn':''}"><div class="mt"><span>${n} item${n>1?'s':''} in this pipe</span><span>${fsz(u)} of ${fsz(TOTAL)}</span></div><div class="bar"><i id="mb"></i></div>${w?`<div class="help">${pct>=100?'This pipe is full.':'This pipe is almost full.'}</div>`:''}</div>`}
 live(){const m=this.el.querySelector('.meter'),h=this.meter();if(m)m.outerHTML=h||'';else if(h){const e=this.el.querySelector('#er');e&&e.insertAdjacentHTML('beforebegin',h)}
  const tb=this.el.querySelector('[data-a=setKind][data-v=text]');if(tb){const pip=tb.querySelector('.pip');if(this.draft.trim()&&!pip)tb.insertAdjacentHTML('beforeend','<i class="pip"></i>');else if(!this.draft.trim()&&pip)pip.remove()}this.upd()}
 upd(){const m=this.el.querySelector('#mb');if(m)m.style.width=Math.min(100,this.used()/TOTAL*100)+'%'}
 tgl(){this.hide=!this.hide;this.render()}
 nto(){this.noteOpen=1;this.render();this.el.querySelector('#nt').focus()}
 async create(){if(!this.ready())return;if(this.used()>TOTAL){this.err=`Total size is over ${fsz(TOTAL)}. Try another file.`;this.render();return}this.sp='creating';this.err='';this.render();
  try{const body=await pack(this);let done=0;
   for(let t=0;t<3&&!done;t++){let code='';while(code.length<8){const x=crypto.getRandomValues(new Uint8Array(1))[0];if(x<248)code+=AL[x%31]}
    const{lookup,key}=await derive(code),iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode('burnpipe/v2:'+lookup)},key,body),req={lookupId:lookup,iv:b64(iv),ciphertext:b64(ct),note:this.note.trim()};let pow='';
    for(let k=0;k<4&&!done;k++){try{const j=await api('pipes',req,pow);Object.assign(this,{code,lookup,token:j.senderToken,exp:j.expiresAt,sp:'waiting'});done=1}catch(e){if(e.error=='pow_required')pow=await solve(e.challenge);else if(e.error=='lookup_collision')break;else throw e}}}
   if(!done)throw 0;this.render();this.subscribe()}
  catch(e){this.sp='compose';this.err=e&&e.error=='quota_exceeded'?'Daily limit reached. Try again later.':e&&e.error=='payload_too_large'?'Total size is over 10 MB. Try another file.':e&&e.error=='server_busy'?'Busy. Try again.':'Something went wrong. Try again.';this.render()}}
 async cpc(){await copy(this.code);this.flash('c')}
 flash(k){this.copied=k;this.render();setTimeout(()=>{this.copied='';this.render()},2000)}
 async alerts(){try{this.perm=await Notification.requestPermission()}catch{this.perm='denied'}this.render()}
 async cancel(){if(!this.arm){this.arm=1;this.render();setTimeout(()=>{this.arm=0;if(this.sp=='waiting')this.render()},3000);return}this.arm=0;try{await api('pipes/cancel',{lookupId:this.lookup,senderToken:this.token})}catch(e){if(e.error=='pipe_in_use'){this.sync();return}}this.sock&&this.sock.close();this.sp='compose';this.render()}
 again(v){if(v!='keep'){this.draft='';this.note='';this.noteOpen=0;this.items=[]}this.sp='compose';this.rec=null;this.sock&&this.sock.close();this.err='';this.render()}
 submit(){const c=this.el.querySelector('#gc').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length==8)this.open(c);else{this.err='Enter all 8 characters.';this.eh()}}
 async open(code){this.rp='opening';this.err='';this.render();
  try{const{lookup,key}=await derive(code),j=await api('pipes/open',{lookupId:lookup});
   const u=await unpack(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(j.iv),additionalData:te.encode('burnpipe/v2:'+lookup)},key,unb64(j.ciphertext)));
   this.note2=j.note||'';this.shown=0;this.touched=0;this.arm=0;this.items2=u;this.vw=-1;this.dlErr='';const tx=u.find(i=>i.kind=='text');this.plain=tx?td.decode(tx.bytes):'';this.rp='view';this.render();this.ack(lookup,j.ackToken)}
  catch(e){this.rp='gate';const l=e&&e.attemptsLeft;this.err=e&&e.status==429?'Too many attempts. Try again in '+dur(e.retryAfter||120)+'.':e&&e.status==404?(l<=0?'Too many attempts. Try again in 2 min.':'Invalid code. Try again.'+(l==1?' 1 attempt left.':'')):e&&e.name=='OperationError'?'Invalid code. Try again.':'Something went wrong. Try again.';this.render();const g=this.el.querySelector('#gc');if(g)g.value=fmt(code);this.eh()}}
 async ack(lookup,token){for(let i=0;i<5;i++){try{await api('pipes/ack',{lookupId:lookup,ackToken:token});return}catch(e){if(e.status&&e.status<500)return;await sleep(1000*(i+1))}}}
 rev(){this.shown=!this.shown;this.touched=1;this.render()}
 async cpd(){await copy(this.plain);this.touched=1;this.flash('d')}
 wipe(){if(!this.arm){this.arm=1;this.render();setTimeout(()=>{if(this.arm){this.arm=0;this.render()}},3000);return}this.plain='';this.items2=[];this.vsrc='';this.vw=-1;this.rp='gate';this.arm=0;this.err='';this.render()}
 subscribe(){this.sock&&this.sock.close();if(typeof io!='function')return;const s=this.sock=io();s.on('connect',()=>s.emit('sender:subscribe',{lookupId:this.lookup,senderToken:this.token},r=>{if(r&&r.state)this.apply(r.state)}));
  s.on('pipe:opened',()=>this.apply('pending_burn'));s.on('pipe:burned',()=>this.apply('burned'));s.on('pipe:cancelled',()=>this.apply('cancelled'))}
 apply(st){if(!['waiting','opened'].includes(this.sp))return;
  if(st=='burned'){this.sp='burned';this.sock&&this.sock.close();this.render();(async()=>{try{if((document.hidden||!document.hasFocus())&&Notification.permission=='granted'){const r=await navigator.serviceWorker.ready;r.showNotification('Pipe Burned!',{body:'Your data was delivered and erased from the server.',tag:'burnpipe'})}}catch{}})()}
  else if(st=='pending_burn'&&this.sp=='waiting'){this.sp='opened';this.render()}
  else if(st=='cancelled'){this.sock&&this.sock.close();this.sp='compose';this.render()}}
 async sync(){if(!['waiting','opened'].includes(this.sp))return;try{const j=await api('pipes/status',{lookupId:this.lookup,senderToken:this.token});this.apply(j.state)}catch(e){if(e.status==404&&Date.now()>=this.exp-1000){this.sock&&this.sock.close();this.sp='expired';this.render()}}}
 tick(){if(this.mode!='send'||!['waiting','opened'].includes(this.sp))return;const left=this.exp-Date.now();
  if((left<=0&&Date.now()-(this.ls||0)>1500)||(!(this.sock&&this.sock.connected)&&Date.now()-(this.ls||0)>4000)){this.ls=Date.now();this.sync()}
  const t=this.el.querySelector('#cdt');if(t){const s=Math.max(0,Math.ceil(left/1000));t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');this.el.querySelector('#cdb').style.width=Math.max(0,left/3e3)+'%';
   this.el.querySelector('#cdw').classList.toggle('low',s<60);this.el.querySelector('#low').textContent=s<60?'Expiring soon':''}}}
const app=new App(document.getElementById('app'));
setInterval(()=>{app.tick();app.auto()},250);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)app.sync()});addEventListener('online',()=>app.sync());
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
addEventListener('beforeunload',e=>{if(app.mode=='recv'&&app.rp=='view'){e.preventDefault();e.returnValue=''}});
