// Drives the real client in a simulated browser (jsdom) against a running server.
import {JSDOM,VirtualConsole}from 'jsdom';import {webcrypto}from 'node:crypto';
const B=process.env.BASE||'http://localhost:3000',sleep=ms=>new Promise(r=>setTimeout(r,ms));
const until=async(f,ms=40000)=>{const t=Date.now();for(;;){try{const v=f();if(v)return v}catch{}if(Date.now()-t>ms)throw new Error('timeout waiting for: '+f);await sleep(100)}};
const t=(n,ok)=>{console.log(ok?'ok  ':'FAIL',n);if(!ok)process.exitCode=1};
async function page(){const vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/navigation/i.test(e.message))console.error('PAGE ERROR:',e.message)});
 const d=await JSDOM.fromURL(B+'/',{runScripts:'dangerously',resources:'usable',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){Object.defineProperty(w,'crypto',{value:webcrypto,configurable:true});Object.assign(w,{TextEncoder,TextDecoder,fetch:(u,o)=>fetch(new URL(u,B),o),matchMedia:()=>({matches:true})});w.URL.createObjectURL=()=>'blob:test';w.URL.revokeObjectURL=()=>{}}});
 const w=d.window;await until(()=>w.eval('typeof app')=='object'&&w.document.querySelector('.cta'));return w}
const q=(w,s)=>w.document.querySelector(s),click=(w,s)=>q(w,s).click(),type=(w,s,v)=>{const e=q(w,s);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}))};
const codeOf=async w=>until(()=>{const c=q(w,'.codecard');return c&&c.textContent.replace(/[^A-Z0-9]/g,'')});
// 1. text pipe with a context note
const S=await page();click(S,'.cta [data-v=send]');await until(()=>q(S,'#tx'));type(S,'#tx','api key 123');click(S,'[data-a=nto]');type(S,'#nt','Dev keys');click(S,'[data-a=create]');
const code=await codeOf(S);t('sender sees an 8-character code',code.length==8);
const R=await page();click(R,'.cta [data-v=recv]');await until(()=>q(R,'#gc'));type(R,'#gc',code);await until(()=>q(R,'.payload'));
t('receiver sees masked text',/^\u2022+$/.test(q(R,'.payload').textContent));t('context note shown',R.document.body.textContent.includes('Dev keys'));
click(R,'[data-a=rev]');t('reveal shows the text',q(R,'.payload').textContent=='api key 123');
await until(()=>/Burned/.test(q(S,'.take h2')?.textContent||''));t('sender screen switches to Pipe Burned',true);
// 2. bundle: image + file + text
const S2=await page();click(S2,'.cta [data-v=send]');await until(()=>q(S2,'#tx'));
click(S2,'[data-a=setKind][data-v=image]');await until(()=>q(S2,'#fi'));
await S2.eval("app.choose([new File([new Uint8Array([137,80,78,71,13,10,26,10])],'shot.png',{type:'image/png'})])");t('image card added',S2.document.body.textContent.includes('shot.png'));
click(S2,'[data-a=setKind][data-v=file]');await S2.eval("app.choose([new File(['hello'],'notes.txt',{type:'text/plain'})])");
click(S2,'[data-a=setKind][data-v=text]');type(S2,'#tx','bundle text');t('meter counts 3 items',/3 items/.test(q(S2,'.meter')?.textContent||''));
click(S2,'[data-a=create]');const code2=await codeOf(S2);
const R2=await page();click(R2,'.cta [data-v=recv]');await until(()=>q(R2,'#gc'));type(R2,'#gc',code2);await until(()=>q(R2,'.rrow'));
t('two attachment rows',R2.document.querySelectorAll('.rrow').length==2);t('Download all offered',!!q(R2,'[data-a=dlAll]'));
click(R2,'[data-a=dlAll]');await until(()=>q(R2,'.sh'));t('trust prompt appears',/trust/.test(q(R2,'.sh').textContent));click(R2,'[data-a=okDl]');await until(()=>!q(R2,'.sh'));t('prompt closes after Download anyway',true);
click(R2,'.rmain[data-a=view]');await until(()=>q(R2,'.mod img'));t('image viewer opens',true);
// 3. wrong code
const R3=await page();click(R3,'.cta [data-v=recv]');await until(()=>q(R3,'#gc'));type(R3,'#gc','AAAAAAAA');await until(()=>q(R3,'#er')?.textContent);t('wrong code message',/Invalid code/.test(q(R3,'#er').textContent));
process.exit(process.exitCode||0);
