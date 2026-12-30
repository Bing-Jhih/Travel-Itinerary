/* 開源翻譯：Mozilla Firefox 翻譯模型 + Bergamot 引擎，全部在這台裝置上執行，文字不會送出去。
   中文和泰文之間沒有直接的模型，所以分兩段：先翻成英文，再翻成目標語言。
   一次只載入一個模型，用完就釋放，記憶體大約 700 MB；兩個同時載入會到 1.2 GB，手機容易被關掉。 */
import createBergamot from "./bergamot.js";
const CACHE="bkk-tr-v1";
const M={"zh_hant-en":{model:33653648,lexicalShortlist:3268812,srcVocab:423691,trgVocab:408143},"en-th":{model:22976729,lexicalShortlist:1601933,vocab:450379},
 "th-en":{model:22974117,lexicalShortlist:2239323,vocab:451231},"en-zh_hant":{model:33291007,lexicalShortlist:2290215,srcVocab:404976,trgVocab:416659}};
const DIR={zh:["zh_hant-en","en-th"],th:["th-en","en-zh_hant"]};
const CFG=`beam-size: 1
normalize: 1.0
word-penalty: 0
cpu-threads: 0
gemm-precision: int8shiftAlphaAll
skip-cost: true
alignment: soft
quiet: true
quiet-translation: true
max-length-break: 128
mini-batch-words: 256
workspace: 128
max-length-factor: 2.0
`;
const url=(k,f)=>new URL(`models/${k}.${f}.gz`,import.meta.url).href;
const files=ks=>ks.flatMap(k=>Object.entries(M[k]).map(([f,n])=>({k,f,n,u:url(k,f)})));
const openCache=async()=>{try{return await caches.open(CACHE)}catch(e){return null}};
const mem={};            /* 這個方向正在用的檔案（已解壓縮） */
const err=c=>Object.assign(new Error(c),{code:c});
/* 讀檔：先看快取，沒有才下載；大小不對就丟掉，不會存半個檔 */
const fetchAll=async(ks,tell,keep=true)=>{const c=await openCache(),list=files(ks),total=list.reduce((a,x)=>a+x.n,0);let done=0;const got={};
 for(const x of list){let b=null;const hit=c&&await c.match(x.u);if(hit){b=new Uint8Array(await hit.arrayBuffer());if(b.length!==x.n){b=null;await c.delete(x.u)}}
  if(!b){let r;try{r=await fetch(x.u)}catch(e){throw err("offline")}if(!r.ok||!r.body)throw err("offline");
   const rd=r.body.getReader();b=new Uint8Array(x.n);let at=0;
   for(;;){let s;try{s=await rd.read()}catch(e){throw err("offline")}if(s.done)break;if(at+s.value.length>x.n)throw err("badfile");b.set(s.value,at);at+=s.value.length;tell(done+at,total)}
   if(at!==x.n)throw err("offline");
   if(c)try{await c.put(x.u,new Response(b,{headers:{"content-type":"application/gzip"}}))}catch(e){/* 空間不夠就不存，照樣能翻 */}}
  done+=x.n;tell(done,total);if(keep)got[x.k+"."+x.f]=b}
 return got};
const gunzip=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
const ready=async(ks,tell)=>{for(const n in mem)if(!ks.some(k=>n.startsWith(k+".")))delete mem[n];
 if(files(ks).every(x=>mem[x.k+"."+x.f]))return;
 const got=await fetchAll(ks,tell);for(const n in got){mem[n]=await gunzip(got[n]);delete got[n]}};
let B=null;
const engine=async()=>{if(B)return B;const r=await fetch(new URL("bergamot.wasm",import.meta.url)).catch(()=>null);if(!r||!r.ok)throw err("offline");B=await createBergamot({wasmBinary:await r.arrayBuffer(),print(){},printErr(){}});return B};
const run=(k,lines)=>{const put=(f,a)=>{const b=mem[k+"."+f],m=new B.AlignedMemory(b.length,a);m.getByteArrayView().set(b);return m};
 const v=new B.AlignedMemoryList();(M[k].vocab?["vocab"]:["srcVocab","trgVocab"]).forEach(f=>v.push_back(put(f,64)));
 const m=new B.TranslationModel(CFG,put("model",256),put("lexicalShortlist",64),v,null),s=new B.BlockingService({cacheSize:0});
 const i=new B.VectorString(),o=new B.VectorResponseOptions();lines.forEach(t=>{i.push_back(t);o.push_back({alignment:false,html:false,qualityScores:false})});
 const r=s.translate(m,i,o),out=lines.map((_,n)=>r.get(n).getTranslatedText());
 [r,i,o,s,m].forEach(x=>x.delete());return out};
/* 模型常錯的字，用原文把英文這一段修正 */
const fixEn=(en,src)=>{if(/辣/.test(src))en=en.replace(/\bhot\b/g,"spicy").replace(/\bHot\b/g,"Spicy");if(/計價器/.test(src))en=en.replace(/\b(a|the) meter\b/gi,"the taxi meter");return en.replace(/\byuan\b/gi,"baht")};
const steps={
 zh:async lines=>{const en=run("zh_hant-en",lines).map((t,i)=>fixEn(t,lines[i]));return {en,out:run("en-th",en).map(t=>t.replace(/\u0e4d\u0e32/g,"\u0e33").trim())}},
 th:async lines=>{/* 沒有泰文字的行（英文菜單）直接當英文 */const T=/[\u0e00-\u0e7f]/,th=lines.filter(t=>T.test(t)),e=th.length?run("th-en",th):[];let n=0;const en=lines.map(t=>{if(!T.test(t))return t;const x=e[n++];return /ห้าม/.test(t)?x.replace(/^No (.+?)\.?$/,"$1 prohibited"):x});return {en,out:run("en-zh_hant",en).map(t=>t.replace(/\?/g,"？").replace(/!/g,"！").trim())}}};
let q=Promise.resolve();
onmessage=({data:{id,type,dir,lines}})=>{q=q.then(async()=>{let last=0;
 const tell=(a,t)=>{const n=Date.now();if(n-last>150||a===t){last=n;postMessage({id,p:a,t})}};
 try{if(type==="get"){await fetchAll([...DIR.zh,...DIR.th],tell,false);postMessage({id,ok:true});return}
  if(type==="has"){const c=await openCache();const n=c?(await Promise.all(files([...DIR.zh,...DIR.th]).map(x=>c.match(x.u)))).filter(Boolean).length:0;postMessage({id,ok:true,all:n===files([...DIR.zh,...DIR.th]).length});return}
  await engine();await ready(DIR[dir],tell);postMessage({id,busy:true});const r=await steps[dir](lines);postMessage({id,ok:true,...r})}
 catch(e){postMessage({id,error:e&&e.code||"engine"})}})};
