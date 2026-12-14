(()=>{
const $=(s)=>document.querySelector(s),KEY='seerah.v1';
const L={en:{
tag:'Your story, beautifully built. Offline.',tb:'Build',tp:'Preview',tt:'Tools',ts:'Settings',
name:'Full name',title:'Job title',email:'Email',phone:'Phone',loc:'Location',sum:'Summary',pi:'Personal info',ex:'Experience',ed:'Education',sk:'Skills',skh:'Comma separated',
role:'Role',co:'Company',from:'From',to:'To',desc:'Achievements',deg:'Degree',org:'Institution',yr:'Year',add:'+ Add',del:'Remove',score:'Seerah Score',streak:'day streak',
tp1:'Add your name and job title',tp2:'Add email and phone',tp3:'Write a summary of 60+ characters',tp4:'Add at least one role',tp5:'Add measurable results (numbers) to your achievements',tp6:'Add your education',tp7:'List 5 or more skills',great:'Excellent. Your CV is ready.',
tpl:'Template',redact:'Hide phone, email and location',hidden:'Contact details available on request',exa:'Export as',pdf:'PDF',word:'Word',html:'HTML',txt:'Text',print:'Print',
jd:'Paste the job post here',match:'Analyze',found:'Found',missing:'Missing',mt:'Job Match Lens',mh:'Works offline. Nothing leaves your device.',addk:'Add missing to skills',
lang:'Language',mode:'Mode',style:'Style',size:'Text size',imm:'Immersive mode',hap:'Haptics',backup:'Backup',save:'Download backup',restore:'Restore',about:'About',dev:'Developed by',devn:'Habib AlMawali',site:'Developer site',priv:'Your data never leaves your device.',log:'What’s new',
back:'Press back again to exit Seerah',dark:'Dark',light:'Light',cosmic:'Cosmic',candy:'Candy',ver:'Version 1.0.0',offl:'Connect once to enable this export',ok:'Done',
logs:['Build professional CVs without an internet connection','English and Arabic, with full right-to-left support','Export to PDF, Word, HTML and plain text','Cosmic and Candy themes, in dark and light','Seerah Score and Job Match to strengthen every application','Private by design: no account, no ads, no tracking']},
ar:{
tag:'قصتك، مصوغة بجمال. بدون إنترنت.',tb:'البناء',tp:'المعاينة',tt:'الأدوات',ts:'الإعدادات',
name:'الاسم الكامل',title:'المسمى الوظيفي',email:'البريد الإلكتروني',phone:'الهاتف',loc:'الموقع',sum:'الملخص',pi:'البيانات الشخصية',ex:'الخبرات',ed:'التعليم',sk:'المهارات',skh:'افصل بينها بفاصلة',
role:'المسمى',co:'الجهة',from:'من',to:'إلى',desc:'الإنجازات',deg:'الدرجة العلمية',org:'المؤسسة',yr:'السنة',add:'+ إضافة',del:'حذف',score:'درجة سيرة',streak:'أيام متتالية',
tp1:'أضف اسمك ومسماك الوظيفي',tp2:'أضف البريد الإلكتروني والهاتف',tp3:'اكتب ملخصاً لا يقل عن 60 حرفاً',tp4:'أضف خبرة واحدة على الأقل',tp5:'أضف نتائج قابلة للقياس (أرقام) في إنجازاتك',tp6:'أضف مؤهلك الدراسي',tp7:'اذكر 5 مهارات أو أكثر',great:'ممتاز! سيرتك جاهزة.',
tpl:'القالب',redact:'إخفاء الهاتف والبريد والموقع',hidden:'بيانات التواصل متاحة عند الطلب',exa:'تصدير بصيغة',pdf:'PDF',word:'Word',html:'HTML',txt:'نص',print:'طباعة',
jd:'الصق إعلان الوظيفة هنا',match:'تحليل',found:'موجودة',missing:'ناقصة',mt:'عدسة مطابقة الوظيفة',mh:'يعمل دون إنترنت. لا تغادر بياناتك جهازك.',addk:'أضف الناقص إلى المهارات',
lang:'اللغة',mode:'النمط',style:'الطابع',size:'حجم الخط',imm:'وضع الانغماس',hap:'الاهتزاز اللمسي',backup:'النسخ الاحتياطي',save:'تنزيل نسخة',restore:'استعادة',about:'حول التطبيق',dev:'تطوير',devn:'حبيب المعولي',site:'موقع المطوّر',priv:'بياناتك لا تغادر جهازك أبداً.',log:'الجديد',
back:'اضغط رجوع مرة أخرى للخروج من سيرة',dark:'داكن',light:'فاتح',cosmic:'كوني',candy:'حلوى',ver:'الإصدار 1.0.0',offl:'اتصل بالإنترنت مرة واحدة لتفعيل هذا التصدير',ok:'تم',
logs:['أنشئ سيرتك الذاتية باحترافية دون اتصال بالإنترنت','العربية والإنجليزية مع دعم كامل للكتابة من اليمين إلى اليسار','تصدير إلى PDF وWord وHTML ونص عادي','طابعان كوني وحلوى، بنمطين داكن وفاتح','درجة سيرة ومطابقة الوظيفة لتعزيز كل طلب توظيف','خصوصية تامة: بلا حساب ولا إعلانات ولا تتبع']}};
const D={cv:{name:'',title:'',email:'',phone:'',loc:'',summary:'',exp:[{role:'',co:'',from:'',to:'',desc:''}],edu:[{deg:'',org:'',yr:''}],skills:''},set:{lang:'en',mode:'dark',style:'cosmic',size:100,imm:true,hap:true,tpl:'aurora',redact:false},streak:{last:'',n:0}};
let S;try{S=JSON.parse(localStorage[KEY])}catch(e){}
S=S&&S.cv?S:structuredClone(D);S.set={...D.set,...S.set};S.streak={...D.streak,...S.streak};
const BL={exp:D.cv.exp[0],edu:D.cv.edu[0]};
const save=()=>localStorage[KEY]=JSON.stringify(S),t=k=>L[S.set.lang][k]??L.en[k]??k;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=(o,p)=>p.split('.').reduce((a,k)=>a?.[k],o),put=(o,p,v)=>{const a=p.split('.'),l=a.pop();a.reduce((x,k)=>x[k],o)[l]=v};
const hap=(n=10)=>S.set.hap&&navigator.vibrate&&navigator.vibrate(n);
function toast(m){const e=$('#toast');e.textContent=m;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',2200)}
// streak
{const d=new Date(),f=x=>x.toISOString().slice(0,10),y=new Date(d-864e5);if(S.streak.last!==f(d)){S.streak.n=S.streak.last===f(y)?S.streak.n+1:1;S.streak.last=f(d);save()}}
let tab='build',jd='',res=null;
const F=(l,p,o={})=>`<label class=fl><small>${t(l)}</small>${o.a?`<textarea class=in data-k="${p}">${esc(get(S,p))}</textarea>`:`<input class=in data-k="${p}" value="${esc(get(S,p))}" ${o.ty?`type=${o.ty}`:''} ${o.ty=='email'||o.ty=='tel'?'dir=ltr':''}>`}</label>`;
const ch=(k,v,l)=>`<button class="ch${S.set[k]==v?' on':''}" data-set=${k} data-v=${v}>${l}</button>`;
const tg=(k,l)=>`<div class="r sp"><span>${t(l)}</span><button class="tg${S.set[k]?'':' off'}" data-set=${k} role=switch aria-checked=${!!S.set[k]} aria-label="${t(l)}"></button></div>`;
const list=(a,fs)=>S.cv[a].map((_,i)=>`<div class=sub>${fs.map(([l,k,o])=>F(l,`cv.${a}.${i}.${k}`,o)).join('')}${S.cv[a].length>1?`<button class=ch data-act=del data-v="${a}.${i}">${t('del')}</button>`:''}</div>`).join('')+`<button class="ch" style="margin-top:10px" data-act=add data-v=${a}>${t('add')}</button>`;
function score(){const c=S.cv,tp=[];let s=0;const ok=(b,p,k)=>b?s+=p:tp.push(t(k));
ok(c.name&&c.title,15,'tp1');ok(c.email&&c.phone,15,'tp2');ok(c.summary.length>=60,15,'tp3');ok(c.exp.some(e=>e.role&&e.co),20,'tp4');ok(c.exp.some(e=>/\d/.test(e.desc)),15,'tp5');ok(c.edu.some(e=>e.deg),10,'tp6');ok(c.skills.split(/[,،]/).filter(x=>x.trim()).length>=5,10,'tp7');return{s,tp}}
function docInner(){const c=S.cv,ct=S.set.redact?t('hidden'):[c.email,c.phone,c.loc].filter(Boolean).join(' · ');
const ex=c.exp.filter(e=>e.role||e.co),ed=c.edu.filter(e=>e.deg||e.org),sk=c.skills.split(/[,،]/).map(x=>x.trim()).filter(Boolean);
return `<h1>${esc(c.name||t('name'))}</h1><div class=jt>${esc(c.title)}</div><div class=ct>${esc(ct)}</div>`+(c.summary?`<h2>${t('sum')}</h2><p>${esc(c.summary)}</p>`:'')
+(ex.length?`<h2>${t('ex')}</h2>`+ex.map(e=>`<div><b>${esc(e.role)}</b>${e.co?' · '+esc(e.co):''}<span class=dt>${esc(e.from)}${e.to?' – '+esc(e.to):''}</span><p>${esc(e.desc).replace(/\n/g,'<br>')}</p></div>`).join(''):'')
+(ed.length?`<h2>${t('ed')}</h2>`+ed.map(e=>`<div><b>${esc(e.deg)}</b>${e.org?' · '+esc(e.org):''}<span class=dt>${esc(e.yr)}</span></div>`).join(''):'')
+(sk.length?`<h2>${t('sk')}</h2><p>${sk.map(esc).join(' · ')}</p>`:'')}
const V={
build:()=>`<div><h1>Seerah · سيرة</h1><p class=m>${t('tag')}</p></div>
<section class=c><div class=r><div class=rg id=ring><b></b></div><div class=f><b>${t('score')}</b><div id=tips class=m></div></div></div><span class=ch id=st style="display:inline-block;margin-top:10px"></span></section>
<section class=c><h2>${t('pi')}</h2><div class=sub style="border:0;margin:0;padding:0">${F('name','cv.name')}${F('title','cv.title')}<div class=g2>${F('email','cv.email',{ty:'email'})}${F('phone','cv.phone',{ty:'tel'})}</div>${F('loc','cv.loc')}${F('sum','cv.summary',{a:1})}</div></section>
<section class=c><h2>${t('ex')}</h2>${list('exp',[['role','role'],['co','co'],['from','from'],['to','to'],['desc','desc',{a:1}]])}</section>
<section class=c><h2>${t('ed')}</h2>${list('edu',[['deg','deg'],['org','org'],['yr','yr']])}</section>
<section class=c><h2>${t('sk')}</h2>${F('skh','cv.skills',{a:1})}</section>`,
prev:()=>`<h1>${t('tp')}</h1><section class=c><div class="r w">${['aurora','sorbet','classic'].map(x=>ch('tpl',x,x[0].toUpperCase()+x.slice(1))).join('')}</div><div style="margin-top:12px">${tg('redact','redact')}</div></section>
<div id=doc class="doc tpl-${S.set.tpl}" dir=${S.set.lang=='ar'?'rtl':'ltr'}></div>
<section class=c><h2>${t('exa')}</h2><div class="r w">${[['pdf','pdf'],['word','word'],['html','html'],['txt','txt'],['print','print']].map(([a,k])=>`<button class="ch on fx" data-act=${a}>${t(k)}</button>`).join('')}</div></section>`,
tools:()=>`<h1>${t('mt')}</h1><p class=m>${t('mh')}</p><section class=c><textarea class=in id=jd style="min-height:150px" placeholder="${t('jd')}">${esc(jd)}</textarea><button class="bt g" style="width:100%;margin-top:10px" data-act=match>${t('match')}</button></section><div id=mres>${res?mres():''}</div>`,
set:()=>`<h1>${t('ts')}</h1><section class="c sub" style="border:0;margin:0"><div><small class=m>${t('lang')}</small><div class="r w">${ch('lang','en','English')}${ch('lang','ar','العربية')}</div></div>
<div><small class=m>${t('style')}</small><div class="r w">${ch('style','cosmic',t('cosmic'))}${ch('style','candy',t('candy'))}</div></div>
<div><small class=m>${t('mode')}</small><div class="r w">${ch('mode','dark',t('dark'))}${ch('mode','light',t('light'))}</div></div>
<div><small class=m>${t('size')}</small><input type=range min=85 max=130 step=5 value=${S.set.size} data-set=size aria-label="${t('size')}"></div>${tg('imm','imm')}${tg('hap','hap')}</section>
<section class=c><h2>${t('backup')}</h2><div class="r w"><button class="ch on" data-act=json>${t('save')}</button><label class=ch>${t('restore')}<input type=file accept=.json id=rf hidden></label></div></section>
<section class=c><h2>${t('about')}</h2><b>Seerah · سيرة</b><p class=m>${t('ver')}</p><p style="margin:8px 0 0"><span class=m>${t('dev')}</span><br><b>${t('devn')}</b></p><p><a href="https://habib.al-mawali.com" target=_blank rel=noopener style="color:var(--ac)">${t('site')}: habib.al-mawali.com</a></p><p class=m>${t('priv')}</p></section>
<section class=c><h2>${t('log')}</h2><b>${t('ver')}</b><ul style="margin:6px 0 0;padding-inline-start:20px">${t('logs').map(x=>`<li>${x}</li>`).join('')}</ul></section>`};
function mres(){const p=res.k.length?Math.round(res.f.length/res.k.length*100):0,chs=(a,o)=>a.map(w=>`<span class="ch${o?' on':''} fx">${esc(w)}</span>`).join('');
return `<section class=c><div class=r><div class=rg style="--v:${p}"><b>${p}%</b></div><div class=f><b>${t('found')}: ${res.f.length}/${res.k.length}</b></div></div><h2 style="margin-top:12px">${t('found')}</h2>${chs(res.f,1)}<h2 style="margin-top:12px">${t('missing')}</h2>${chs(res.miss)}${res.miss.length?`<button class="bt g" style="width:100%;margin-top:12px" data-act=addk>${t('addk')}</button>`:''}</section>`}
const STOP=new Set('the and for with you your are will our have from that this their they who has been able such into more can all any not but how also work team role years year experience ability strong skills including must should within across using use job about what when where which than then them these those over per etc'.split(' '));
function match(){const cv=JSON.stringify(S.cv).toLowerCase(),m={};(jd.toLowerCase().match(/[\p{L}][\p{L}\d+#.\-]{2,}/gu)||[]).forEach(w=>{if(!STOP.has(w))m[w]=(m[w]||0)+1});
const k=Object.keys(m).sort((a,b)=>m[b]-m[a]).slice(0,16),f=k.filter(w=>cv.includes(w));res={k,f,miss:k.filter(w=>!f.includes(w))}}
const NAV=[['build','tb'],['prev','tp'],['tools','tt'],['set','ts']];
function apply(){const h=document.documentElement,s=S.set;h.lang=s.lang;h.dir=s.lang=='ar'?'rtl':'ltr';h.dataset.mode=s.mode;h.dataset.style=s.style;h.style.fontSize=s.size+'%';document.querySelector('meta[name=theme-color]').content=s.mode=='dark'?'#0B0A1F':'#F4F1FF'}
function render(){apply();$('#app').innerHTML=V[tab]()+`<nav class=nv>${NAV.map(([k,l])=>`<button data-tab=${k} class="${tab==k?'a':''}">${t(l)}</button>`).join('')}</nav>`;refresh();save()}
function refresh(){const r=$('#ring');if(r){const{s,tp}=score();r.style.setProperty('--v',s);r.firstChild.textContent=s;$('#tips').textContent=tp[0]||t('great');$('#st').textContent=`★ ${S.streak.n} ${t('streak')}`}const d=$('#doc');if(d)d.innerHTML=docInner()}
// export
const SRC={pdf:'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js',docx:'https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js'},P={};
const need=k=>P[k]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=SRC[k];s.crossOrigin='anonymous';s.onload=ok;s.onerror=()=>{delete P[k];no()};document.head.append(s)});
const dl=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)};
const txt=()=>{const c=S.cv,h=S.set.redact?t('hidden'):[c.email,c.phone,c.loc].join(' | ');return [c.name,c.title,h,'',c.summary,'',...c.exp.map(e=>`${e.role} - ${e.co} (${e.from}-${e.to})\n${e.desc}`),'',...c.edu.map(e=>`${e.deg} - ${e.org} (${e.yr})`),'',c.skills].join('\n')};
const X={
async pdf(){await need('pdf');const w=document.createElement('div');w.style.cssText='position:fixed;left:-10000px;top:0;width:794px';const d=$('#doc').cloneNode(true);d.style.cssText='border-radius:0;font-size:13px;padding:40px';w.append(d);document.body.append(w);try{await html2pdf().set({margin:0,filename:'seerah-cv.pdf',image:{type:'jpeg',quality:.98},html2canvas:{scale:2,useCORS:true},jsPDF:{unit:'mm',format:'a4'}}).from(d).save()}finally{w.remove()}},
async word(){await need('docx');const{Document,Packer,Paragraph,TextRun,HeadingLevel}=docx,rtl=S.set.lang=='ar',c=S.cv;
const P_=(x,o={},r={})=>new Paragraph({bidirectional:rtl,...o,children:[new TextRun({text:String(x||''),rightToLeft:rtl,font:'Arial',...r})]}),H=x=>P_(x,{heading:HeadingLevel.HEADING_2,spacing:{before:240}},{bold:true,color:'5B3FD1'});
const k=[P_(c.name,{},{bold:true,size:40}),P_(c.title,{},{size:26}),P_(S.set.redact?t('hidden'):[c.email,c.phone,c.loc].filter(Boolean).join(' | ')),H(t('sum')),P_(c.summary),H(t('ex'))];
c.exp.forEach(e=>{k.push(P_(`${e.role} — ${e.co} (${e.from}–${e.to})`,{},{bold:true}));e.desc.split('\n').forEach(x=>k.push(P_(x)))});k.push(H(t('ed')));c.edu.forEach(e=>k.push(P_(`${e.deg} — ${e.org} (${e.yr})`)));k.push(H(t('sk')),P_(c.skills));
dl(await Packer.toBlob(new Document({sections:[{children:k}]})),'seerah-cv.docx')},
html(){dl(new Blob([`<!doctype html><meta charset=utf-8><title>${esc(S.cv.name)}</title><body dir=${S.set.lang=='ar'?'rtl':'ltr'} style="font-family:sans-serif;max-width:800px;margin:auto;padding:24px"><style>h2{border-bottom:2px solid #5B3FD1}</style>${docInner()}`],{type:'text/html'}),'seerah-cv.html')},
txt(){dl(new Blob([txt()],{type:'text/plain;charset=utf-8'}),'seerah-cv.txt')},print(){window.print()},
json(){dl(new Blob([JSON.stringify(S)],{type:'application/json'}),'seerah-backup.json')},
match(){jd=$('#jd').value;match();render()},addk(){S.cv.skills=[S.cv.skills,...res.miss].filter(Boolean).join(', ');res.f=res.k;res.miss=[];render();toast(t('ok'))},
add(v){S.cv[v[0]=='e'&&v[1]=='x'?'exp':'edu'].push({...BL[v]});render()},del(v){const[a,i]=v.split('.');S.cv[a].splice(+i,1);render()}};
document.addEventListener('click',async e=>{const el=e.target.closest('[data-tab],[data-set],[data-act]');if(!el||el.type=='range')return;hap();const d=el.dataset;
if(d.tab){tab=d.tab;scrollTo(0,0);render()}
else if(d.set){const k=d.set;S.set[k]=d.v===undefined?!S.set[k]:isNaN(d.v)?d.v:+d.v;if(k=='imm')S.set.imm?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen();render()}
else if(d.act){try{await X[d.act](d.v)}catch(x){toast(t('offl'))}}});
document.addEventListener('input',e=>{const el=e.target,d=el.dataset;if(d.k){put(S,d.k,el.value);save();refresh()}else if(d.set=='size'){S.set.size=+el.value;apply();save()}});
document.addEventListener('change',e=>{if(e.target.id=='rf'){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(o.cv){S=o;S.set={...D.set,...S.set};render();toast(t('ok'))}}catch(x){}};r.readAsText(e.target.files[0])}});
// immersive on first gesture
addEventListener('pointerdown',()=>{if(S.set.imm&&!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{})},{once:true});
// double back to exit
let lb=0;history.pushState({s:1},'');addEventListener('popstate',()=>{if(Date.now()-lb<2500){history.back()}else{lb=Date.now();toast(t('back'));hap(20);history.pushState({s:1},'')}});
render();setTimeout(()=>$('#splash').classList.add('x'),900);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
if(navigator.onLine)setTimeout(()=>{need('pdf').catch(()=>0);need('docx').catch(()=>0)},5000);
})();
