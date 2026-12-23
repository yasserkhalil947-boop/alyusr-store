/* مكتبة اليسر 3M — app.js (المحرك المشترك لكل الصفحات: Firebase، السلة، لوحة التحكم، البحث، المسابقات، الطباعة) */
/* Admin access gate: opens the existing admin modal only via ?admin=1 or 5 consecutive clicks on the logo. */
(function(){var n=0,t=null;
function openAdm(k){k=k||0;if(typeof openM==='function'){try{openM('adm')}catch(e){}}else if(k<40){setTimeout(function(){openAdm(k+1)},250)}}
if(/[?&]admin=1(&|$)/.test(location.search)){if(document.readyState==='complete')openAdm();else window.addEventListener('load',function(){openAdm()})}
var l=document.querySelector('header img.logo');if(!l)return;
l.addEventListener('click',function(){n++;clearTimeout(t);t=setTimeout(function(){n=0},2500);if(n>=5){n=0;openAdm()}});})();
;
const el=id=>document.getElementById(id),WA='201119239452';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#eef1fb"/><path d="M50 60h45q5 0 5 5 0-5 5-5h45v90h-45q-5 0-5 5 0-5-5-5H50z" fill="#fff" stroke="#001B94" stroke-width="6"/></svg>');
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const ord=['الأول','الثاني','الثالث','الرابع','الخامس','السادس'],gr=(n,s='')=>ord.slice(0,n).map(x=>'الصف '+x+s);
const DC=[{id:'books',name:'الكتب الخارجية',sub:['مرحلة التأسيس','المرحلة الابتدائية','المرحلة الإعدادية','المرحلة الثانوية'],grades:{'مرحلة التأسيس':['كي جي 1','كي جي 2'],'المرحلة الابتدائية':gr(6),'المرحلة الإعدادية':gr(3,' الإعدادي'),'المرحلة الثانوية':gr(3,' الثانوي')}},
{id:'languages',name:'اللغات والتجريبي',sub:['مرحلة التأسيس لغات','المرحلة الابتدائية لغات','المرحلة الإعدادية لغات','المرحلة الثانوية لغات'],grades:{'مرحلة التأسيس لغات':['KG1 لغات','KG2 لغات'],'المرحلة الابتدائية لغات':gr(6,' لغات'),'المرحلة الإعدادية لغات':gr(3,' الإعدادي لغات'),'المرحلة الثانوية لغات':gr(3,' الثانوي لغات')}},
{id:'azhar',name:'الأزهر الشريف',sub:['الإعدادية الأزهرية','الثانوية الأزهرية'],grades:{'الإعدادية الأزهرية':gr(3,' الإعدادي'),'الثانوية الأزهرية':gr(3,' الثانوي')}},
{id:'notebooks',name:'الكشكول',sub:['الكشكول السلك','الكشكول الإيطالي','قسم الهارد كفر','الكشكول الديزني','الكراس والكشكول','كراس الرسم'],grades:{'الكشكول السلك':['العطار','بركة','الأقصى'],'الكشكول الإيطالي':['العطار','بركة','الأقصى'],'قسم الهارد كفر':['العطار','بركة','الأقصى'],'الكشكول الديزني':['العطار','بركة','الأقصى'],'الكراس والكشكول':['العطار','بركة','الأقصى'],'كراس الرسم':['العطار','بركة','الأقصى']}},
{id:'school-tools',name:'الأدوات المدرسية',sub:['الكشكول','قسم الأقلام','الأدوات الهندسية','الشنط والمقالم'],grades:{'قسم الأقلام':['قسم روتو','قسم بريما','ماركات أخرى']}},
{id:'stationery',name:'الأدوات المكتبية',sub:['ورق تصوير','ملفات وأرشيف','أحبار طباعة','تنظيم مكتب']},
{id:'toys',name:'الألعاب',sub:['ألعاب تعليمية','ألعاب تسلية','ألعاب على كارت','ألعاب كهربائية']},
{id:'presents',name:'الهدايا',sub:['قسم الدباديب','قسم الساعات','قسم البرفانات','قسم الإكسسوارات','قسم الذهب الصيني']},
{id:'hardware',name:'الخردوات',sub:['أدوات خياطة وكلف','تغليف هدايا','إكسسوارات']},
{id:'printing',name:'التصوير والطباعة',sub:['طباعة أبيض وأسود وألوان','تصوير مذكرات','تغليف سلك وحراري']}].map((c,i)=>({grades:{},...c,order:i+1}));
const art=(e,t,a,b)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" rx="28" fill="url(#g)"/><circle cx="200" cy="165" r="105" fill="#fff" opacity=".93"/><text x="200" y="205" font-size="120" text-anchor="middle">${e}</text><text x="200" y="345" font-size="36" font-weight="700" text-anchor="middle" fill="#fff" font-family="Cairo,Tahoma,sans-serif">${t}</text></svg>`);

const bdg=(n,a,b)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="200" r="150" fill="#fff" opacity=".95"/><circle cx="200" cy="200" r="150" fill="none" stroke="${a}" stroke-width="10"/><text x="200" y="218" font-size="${Math.min(70,Math.floor(450/n.length))}" font-weight="900" text-anchor="middle" fill="${a}" font-family="Cairo,Tahoma,sans-serif">${n}</text></svg>`);
const DB=[['b_abrar','الأبرار','publisher-abrar.webp'],['b_best','ذا بست ستار','publisher-best-star.webp'],['b_top','القمة','publisher-qemma.webp'],['b_moaser','المعاصر','publisher-moaser.webp'],['b_exam','الامتحان','azhar-secondary.webp'],['b_selah','سلاح التلميذ','publisher-selah.webp'],['b_adwaa','الأضواء','publisher-adwaa.webp'],['b_morshed','المرشد','publisher-morshed.webp']].map(b=>({id:b[0],name:b[1],img:b[2]?'assets/covers/'+b[2]:bdg(b[1],'#334155','#94a3b8')}));
const SD={};let cats=[],bundles=[],prods=[],orders=[],brands=[],banners=[],cart=LS('ay_cart',[]),wish=LS('ay_wish',[]),dsc=0,db=null,F=null,functions=null,auth=null,isAdmin=false,ordSub=false,sl=false;
let S={ticker:'أهلاً بكم في مكتبة اليسر 3M - توصيل سريع للعمار الكبرى والقرى المجاورة - الطباعة أونلاين متاحة الآن',promoCode:'YUSR10',promoDiscount:10,adminHash:'',wm:true,shipLocal:10,shipVillages:20,freeShipLimit:1000,vodafoneCash:'',otherWallet:'',instaPay:''};
let V={cat:(window.PAGE&&PAGE.cat)||'all',sub:'',q:'',wish:false,av:false,dc:false,so:'d',n:12,brand:'',grade:'',all:false,pmin:0,pmax:0,fb:''};
const setL=(a,b)=>{a.length=0;a.push(...b)};
const toast=(m,ms=2800)=>{const t=el('ts'),[a,...r]=String(m).split('\n');t.innerHTML='<b>'+esc(a)+'</b>'+(r.length?'<br><small>'+esc(r.join(' '))+'</small>':'');t.style.background=a.startsWith('✅')?'#0b7a3b':'';t.style.display='none';void t.offsetWidth;t.style.display='block';clearTimeout(t.h);t.h=setTimeout(()=>t.style.display='none',ms)};
const waOpen=m=>window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank');
const openM=id=>{el(id).classList.add('on');if(id==='prt')setTimeout(printCost,0)},closeM=id=>{el(id).classList.remove('on');if(id==='qv'){const b=el('qvc');if(b)b.innerHTML=''}};/* إغلاق المعاينة يوقف تشغيل الفيديو */

/* ---------- Data layer (Firebase with local fallback) ---------- */
const cfg={apiKey:"AIzaSyD4pSdqUo0vUxP_a42WD2F2Pw99P6UkaC4",authDomain:"alyusr-store.firebaseapp.com",projectId:"alyusr-store",storageBucket:"alyusr-store.firebasestorage.app",messagingSenderId:"837434538705",appId:"1:837434538705:web:921aed7749c5980c8c23f0"};
const APP_CHECK_SITE_KEY='REPLACE_WITH_RECAPTCHA_ENTERPRISE_SITE_KEY';const FUNCTIONS_REGION='us-central1';function local(){if(db)return;setL(cats,LS('ay_cats',DC));setL(brands,LS('ay_brands',DB));setL(banners,LS('ay_banners',DBN));setL(bundles,LS('ay_bundles',[]));setL(prods,[]);setL(orders,LS('ay_orders',[]));S={...S,...LS('ay_set',{})};delete S.adminHash;boot()}
window.addEventListener('firebase-loaded',()=>{try{F=window.firebaseModules;const app=F.initializeApp(cfg);if(APP_CHECK_SITE_KEY&&!APP_CHECK_SITE_KEY.startsWith('REPLACE_')){try{F.initializeAppCheck(app,{provider:new F.ReCaptchaEnterpriseProvider(APP_CHECK_SITE_KEY),isTokenAutoRefreshEnabled:true})}catch(e){console.warn('App Check init failed',e)}}else console.warn('App Check غير مفعّل: لم يُضبط مفتاح reCAPTCHA');auth=F.getAuth(app);db=F.getFirestore(app);functions=F.getFunctions(app,FUNCTIONS_REGION);F.onAuthStateChanged(auth,u=>{if(!u)return;if(isOwner(u))enterAdmin(u,true);else F.signOut(auth).catch(()=>{})});sync()}catch(e){console.warn('Secure Firebase initialization unavailable',e);db=null;functions=null;auth=null;local()}});
setTimeout(()=>{if(!db&&!cats.length)local()},2500);
function sync(){
 const watch=(name,list,seed,after)=>F.onSnapshot(F.collection(db,name),async s=>{
  if(s.empty&&seed){await Promise.race([settingsReady,new Promise(r=>setTimeout(r,3000))]);if((name==='products'&&S.noSeed)||(name==='banners'&&S.noBn)){setL(list,[]);SD[name]=false}else{setL(list,seed.map(x=>({...x})));SD[name]=true}}
  else{SD[name]=false;setL(list,s.docs.map(d=>({id:d.id,...d.data()})))}
  after()},e=>{console.warn(name,e);if(!cats.length)local()});
 watch('categories',cats,DC,boot);watch('products',prods,null,()=>{sv('ay_prods',prods);boot()});watch('brands',brands,DB,boot);watch('banners',banners,DBN,boot);watch('bundles',bundles,null,boot);setTimeout(initStats,0);
 F.httpsCallable(functions,'getPublicStoreConfig')({}).then(({data})=>{S={...S,...data};delete S.adminHash;sl=true;sr();boot()}).catch(e=>{console.warn('Public store settings unavailable',e);sl=true;sr();boot()});
}
const gimgs=v=>[].concat(v||[]).filter(Boolean);
const ADMIN_EMAIL='yasserkhalil947@gmail.com';
const isOwner=u=>!!u&&String(u.email||'').toLowerCase()===ADMIN_EMAIL&&u.emailVerified!==false;
const canEdit=()=>!!(isAdmin&&auth&&isOwner(auth.currentUser));
const needEdit=()=>{if(!canEdit())throw new Error('unauthorized')};
async function rawPut(col,items){for(let i=0;i<items.length;i+=400){const b=F.writeBatch(db);items.slice(i,i+400).forEach(o=>b.set(F.doc(db,col,o.id),o));await b.commit()}}
async function mat(col,list){if(!db||!SD[col]||!['categories','brands'].includes(col))return;await rawPut(col,list.map(x=>({...x})));SD[col]=false}
async function upsert(col,list,o){if(db){needEdit();await mat(col,list);await F.setDoc(F.doc(db,col,o.id),o,col==='products'?{merge:true}:{})}else{const i=list.findIndex(x=>x.id===o.id);i<0?list.push(o):list[i]=o;saveLocal()}boot()}
async function remove(col,list,id){if(db){needEdit();
 if(SD[col]&&!['categories','brands'].includes(col)){/* الأصناف المعروضة افتراضية وغير محفوظة بعد في Firestore: نثبّت الباقي ثم نحذف */
  const rest=list.filter(x=>x.id!==id).map(x=>({...x}));if(!rest.length&&col==='products'){S.noSeed=true;await F.setDoc(F.doc(db,'settings','store_config'),S)}
  await rawPut(col,rest);SD[col]=false}
 else{await mat(col,list);await F.deleteDoc(F.doc(db,col,id))}
 const i=list.findIndex(x=>x.id===id);if(i>=0)list.splice(i,1)}
 else{const i=list.findIndex(x=>x.id===id);if(i>=0)list.splice(i,1);saveLocal()}if(col==='products')sv('ay_prods',prods);boot()}
function saveLocal(){sv('ay_cats',cats);sv('ay_brands',brands);sv('ay_banners',banners);sv('ay_bundles',bundles);sv('ay_prods',prods);sv('ay_orders',orders);delete S.adminHash;sv('ay_set',S)}
const guard=async f=>{if(!canEdit())return toast('⛔ لا تملك صلاحية التعديل. سجّل الدخول بحساب المسؤول المعتمد.');try{await f()}catch(e){console.error(e);toast(e&&e.code==='permission-denied'?'⛔ رفضت قواعد Firestore العملية — اضبط Rules للسماح للبريد المسؤول':'تعذر الحفظ — '+((e&&e.message)||''))}};

/* ---------- UI ---------- */
function boot(){cats.sort((a,b)=>(a.order||99)-(b.order||99));if(location.hash.startsWith('#item=')){const sid=decodeURIComponent(location.hash.slice(6));if(sid!==window.__openedSharedItem&&prods.some(p=>p.id===sid)){window.__openedSharedItem=sid;quick(sid)}}el('tick').textContent=S.ticker;document.body.classList.toggle('nowm',S.wm===false);
 el('dz').innerHTML=`<option value="local">توصيل داخل العمار الكبرى (${S.shipLocal} ج.م)</option><option value="villages">توصيل للقرى المجاورة (${S.shipVillages} ج.م)</option><option value="pickup">استلام من الفرع (مجاناً)</option>`;
 el('wc').textContent=wish.length;renderNav();render();cartUI();renderRV();ld();fl();renderHero();if(isAdmin)adminRender()}
function renderNav(){el('nav').innerHTML=`<button class="cl ${V.cat==='all'&&!V.wish?'on':''}" onclick="go('all')">الكل</button>`+(bundles.some(b=>bdLines(b).length)?'<button class="cl" onclick="showBundles()">🎒 حزم المدارس</button>':'')+vcats().filter(c=>!c.nested).map(c=>`<div class="cd"><button class="cl ${V.cat===c.id?'on':''}" onclick="go('${esc(c.id)}')">${esc(c.name)}${(c.sub||[]).length?' ▾':''}</button>${(c.sub||[]).length?`<div class="dm">${c.sub.map(s=>`<a class="sg" href="#" onclick="go('${esc(c.id)}','${esc(s)}');return false">${esc(s)}</a>`+((c.grades||{})[s]||[]).map(g=>`<a class="gr" href="#" onclick="go('${esc(c.id)}','${esc(s)}','${esc(g)}');return false">${esc(g)}</a>`).join('')).join('')}</div>`:''}</div>`).join('')}
function go(c,s='',g='',b=''){if(c==='school-tools'&&s==='الكشكول'&&cats.some(x=>x.id==='notebooks')){c='notebooks';s=''}if(window.PAGE&&PAGE.cats&&c!=='all'&&!PAGE.cats.includes(c)&&!cats.some(x=>x.id===c&&pageCatOk(x))){c='all';s='';g='';b=''}V.n=12;V.all=false;V.brand=b;V.grade=g;V.cat=c;V.sub=s;V.wish=false;V.q='';el('q').value='';render();renderNav();el('tiles').scrollIntoView({behavior:'smooth',block:'start'})}
function readF(){V.n=12;V.pmin=+el('pmin').value||0;V.pmax=+el('pmax').value||0;V.fb=el('fbr').value;V.av=el('fa').checked;V.dc=el('fd').checked;V.so=el('so').value;render()}
function visible(){let l=prods.filter(p=>pageHas(p)&&categoryMatch(p,V.cat)&&(!V.sub||p.sub===V.sub)&&(!V.grade||p.grade===V.grade)&&(!V.brand||p.brand===V.brand)&&(!V.fb||p.brand===V.fb)&&(!V.pmin||+p.price>=V.pmin)&&(!V.pmax||+p.price<=V.pmax)&&(!V.q||sMatch(p,V.q))&&(!V.wish||wish.includes(p.id))&&(!V.av||+p.stock>0)&&(!V.dc||p.discount||+p.oldPrice>+p.price));
 if(V.so==='a')l.sort((a,b)=>a.price-b.price);if(V.so==='z')l.sort((a,b)=>b.price-a.price);if(V.so==='x')l.sort((a,b)=>pct(b)-pct(a));return l}
function render(){renderCatGrid();renderShelves();fbrOpts();const c=cats.find(x=>x.id===V.cat);el('ttl').textContent=V.q?`نتائج البحث: ${V.q}`:V.wish?'❤️ المفضلة':V.grade?V.grade:V.sub?V.sub:c?c.name:'كل الأصناف';
 const all=visible(),l=all.slice(0,V.n),only=nav();el('more').style.display=!only&&all.length>V.n?'block':'none';el('grid').style.display=only?'none':'';document.querySelector('.fb').style.display=only?'none':'';el('grid').innerHTML=(l.length?l.map(cardFn).join(''):'<p style="grid-column:1/-1;text-align:center;padding:40px;color:var(--m);font-weight:700">لا توجد أصناف مطابقة. جرّب قسماً آخر أو كلمة بحث مختلفة.</p>')+(isAdmin&&!only?addCard('إضافة صنف','admNewP()'):'')}
const ICON={books:'📚',languages:'🌍',azhar:'🕌','school-tools':'🎒',stationery:'🖇️',gifts:'🎁',hardware:'🧵',printing:'🖨️',notebooks:'📓',pens:'🖊️',toys:'🧩',presents:'🎀'};
const pct=p=>+p.oldPrice>+p.price?Math.round((1-p.price/p.oldPrice)*100):0;
const badge=p=>{const t=[];if(pct(p))t.push(`<span class="tag">وفر ${pct(p)}%</span>`);else if(p.discount)t.push(`<span class="tag">${esc(p.discount)}</span>`);if(+p.stock<=0)t.push('<span class="tag tg0">نفد</span>');else if(+p.stock<=3)t.push(`<span class="tag tg1">آخر ${p.stock} قطع</span>`);else if(p.best||+p.sold>=10)t.push('<span class="tag tg2">🔥 الأكثر مبيعاً</span>');else t.push('<span class="tag tg3">متوفر</span>');return`<div class="tags">${t.join('')}</div>`};
const cartBtn=p=>{const i=cart.find(x=>x.id===p.id);return i?`<div class="q" style="flex:1;justify-content:space-between;background:#eef1fb;border-radius:10px;padding:4px 8px"><button onclick="qty('${p.id}',-1)" aria-label="إنقاص">−</button><b>${i.qty}</b><button onclick="qty('${p.id}',1)" aria-label="زيادة">+</button></div>`:`<button class="btn red" onclick="addCart('${p.id}')">🛒 أضف للسلة</button>`};
const more=()=>{V.n+=12;render()};
/* صورة الصنف: صورته الخاصة، وإلا صورة دار النشر، وإلا صورة القسم، وإلا الصورة الافتراضية */
const prodImg=p=>{if(p.image)return p.image;const b=brands.find(x=>x.id===p.brand);if(b&&b.img)return b.img;
 const c=cats.find(x=>x.id===p.category)||cats.find(x=>catKey(x.name)===catKey(p.category));return(c&&((c.imgs&&c.imgs[0])||c.img))||PH};
/* حقل رابط الفيديو يُنشأ تلقائياً داخل نافذة الصنف (#pf) إن لم يكن موجوداً في ملف HTML، ويُدرَج مباشرة بعد حقل رابط الصورة #pi1 */
function vidField(){let v=el('pv1');if(!v){v=document.createElement('input');v.id='pv1';v.className='fi';v.type='url';v.placeholder='🎬 رابط فيديو / ريل فيسبوك للكتاب (اختياري)';v.style.marginTop='6px';const a=el('pi1');if(a)a.insertAdjacentElement('afterend',v);else{const f=el('pf');if(f)f.appendChild(v)}}return v}
(function(){if(document.getElementById('vidCss'))return;const s=document.createElement('style');s.id='vidCss';s.textContent='.card .im{position:relative}.vid{position:absolute;bottom:8px;left:8px;z-index:3;background:rgba(15,23,42,.9);color:#fff;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800;line-height:1.3;text-decoration:none;box-shadow:0 4px 10px rgba(0,0,0,.25)}.vid:hover{background:#1e3a8a}';document.head.appendChild(s)})();
/* تشغيل الريل/الفيديو داخل نافذة المعاينة: فيسبوك (مشغّل plugins/video.php) أو يوتيوب (embed) داخل iframe، مع زر احتياطي لفتح الرابط الأصلي */
function videoEmbedHTML(url){url=String(url||'').trim();let u;try{u=new URL(url)}catch(e){return ''}if(!/^https?:$/.test(u.protocol))return '';
 const h=u.hostname.toLowerCase(),isFb=/(^|\.)facebook\.com$/.test(h)||h==='fb.watch',isYt=/(^|\.)youtube\.com$/.test(h)||h==='youtu.be'||/(^|\.)youtube-nocookie\.com$/.test(h);
 const sb='allow-scripts allow-same-origin allow-popups allow-presentation allow-popups-to-escape-sandbox',allow='autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share',
  box=(src,title,vertical,label,mark)=>`<div class="vbox" style="margin:10px auto"><div style="position:relative;${vertical?'aspect-ratio:9/16;width:100%;max-width:236px;max-height:420px':'aspect-ratio:16/9;width:100%;max-width:420px'};margin:0 auto;border-radius:12px;overflow:hidden;background:#000"><iframe src="${esc(src)}" title="${esc(title)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" loading="lazy" allow="${allow}" allowfullscreen sandbox="${sb}" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div style="text-align:center;margin-top:6px"><a class="btn gray sm" href="${esc(url)}" target="_blank" rel="noopener">${label} ↗</a></div></div>`;
 if(isFb)return box('https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(url)+'&show_text=false&width=320','فيديو الصنف على فيسبوك',true,'فتح الفيديو على فيسبوك');
 if(isYt){let id='';const parts=u.pathname.split('/').filter(Boolean);
  if(h==='youtu.be')id=parts[0]||'';else if(['shorts','embed','live','v'].includes(parts[0]))id=parts[1]||'';else id=u.searchParams.get('v')||'';
  id=id.replace(/[^\w-]/g,'');if(!id)return '';
  return box('https://www.youtube.com/embed/'+id+'?rel=0&playsinline=1','فيديو الصنف على يوتيوب',parts[0]==='shorts','فتح الفيديو على يوتيوب')}
 return ''}
const vidUrl=p=>/^https?:\/\//i.test((p&&p.video)||'')?p.video.trim():'';
const mini=p=>`<div class="mini" onclick="quick('${p.id}')"><img loading="lazy" src="${esc(prodImg(p))}" onerror="this.src='${PH}'" alt=""><span>${esc(p.name)}</span><b>${p.price} ج.م</b></div>`;
const relHTML=p=>{const sc=x=>(x.sub===p.sub?2:0)+(x.grade&&x.grade===p.grade?1:0),r=prods.filter(x=>x.id!==p.id&&x.category===p.category&&pageHas(x)).sort((a,b)=>sc(b)-sc(a)).slice(0,4);return r.length?`<h3 class="sh" style="margin-top:18px">✨ أصناف قد تعجبك أيضاً</h3><div class="rel" style="margin:0">${r.map(mini).join('')}</div>`:''};
function rv(id){sv('ay_rv',[id,...LS('ay_rv',[]).filter(x=>x!==id)].slice(0,8));renderRV()}
function renderRV(){const l=LS('ay_rv',[]).map(id=>prods.find(p=>p.id===id)).filter(Boolean);el('rvs').innerHTML=l.length?`<h2 class="sh">شاهدته مؤخراً</h2><div class="rel">${l.map(mini).join('')}</div>`:''}
function ld(){const num=v=>Number(v)||0,url=location.href.split('#')[0],logo=new URL('assets/logo.png',location.href).href,reg=(n,v)=>({"@type":"OfferShippingDetails",shippingRate:{"@type":"MonetaryAmount",value:num(v),currency:"EGP"},shippingDestination:{"@type":"DefinedRegion",addressCountry:"EG",name:n}}),ship=[reg('العمار الكبرى',S.shipLocal),reg('القرى المجاورة',S.shipVillages)],ret={"@type":"MerchantReturnPolicy",applicableCountry:"EG",returnPolicyCategory:"https://schema.org/MerchantReturnFiniteReturnWindow",merchantReturnDays:7};
 el('ld').textContent=JSON.stringify({"@context":"https://schema.org","@type":"ItemList",itemListElement:prods.slice(0,50).map((p,i)=>{const b=brands.find(x=>x.id===p.brand);return{"@type":"ListItem",position:i+1,item:{"@type":"Product",name:p.name,image:[/^https?:\/\//i.test(p.image||'')?p.image:logo],description:p.desc||`${p.name}${b?' من '+b.name:''} — متوفر لدى مكتبة اليسر 3M بالعمار الكبرى.`,sku:p.id,...(b?{brand:{"@type":"Brand",name:b.name}}:{}),offers:{"@type":"Offer",url,price:num(p.price),priceCurrency:"EGP",availability:+p.stock>0?"https://schema.org/InStock":"https://schema.org/OutOfStock",itemCondition:"https://schema.org/NewCondition",seller:{"@type":"Organization",name:"مكتبة اليسر 3M"},shippingDetails:ship,hasMerchantReturnPolicy:ret}}}})}).replace(/</g,'\\u003c')}
function inv(id){const o=orders.find(x=>x.orderId===id);if(!o)return;const w=window.open('','_blank');w.document.write(`<html dir="rtl"><head><meta charset="utf-8"><title>${esc(o.orderId)}</title><style>body{font-family:Cairo,Tahoma;padding:24px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ccc;padding:6px}</style></head><body><h2 style="color:#001B94">مكتبة اليسر 3M</h2><p>العمار الكبرى - شارع المدرسة الثانوي | 01201286516</p><p><b>${esc(o.orderId)}</b> - ${esc(o.date)}<br>${esc(o.name)} - ${esc(o.phone)}<br>${esc(o.address)}</p><table><tr><th>الصنف</th><th>الكمية</th><th>السعر</th></tr>${(o.items||[]).map(i=>`<tr><td>${esc(i.name)}</td><td>${i.qty}</td><td>${i.price*i.qty}</td></tr>`).join('')}</table><h3>الإجمالي: ${o.total} ج.م (${esc(o.payment)})</h3></body></html>`);w.document.close();w.print()}
const showAll=()=>{V.all=true;render()};
function nav(){
 const c=vcats().find(x=>x.id===V.cat),T=el('tiles'),B=el('subs'),br=brands.find(b=>b.id===V.brand),q=V.q||V.wish||V.av||V.dc||V.fb||V.pmin||V.pmax,bk=!!c&&BOOKS.includes(c.id);
 const uniq=a=>[...new Set(a.filter(Boolean))],inCat=p=>c&&categoryMatch(p,c.id),inScope=p=>inCat(p)&&(!V.sub||p.sub===V.sub)&&(!V.grade||p.grade===V.grade);
 const gradesOf=s=>c?uniq([...((c.grades||{})[s]||[]),...prods.filter(p=>inCat(p)&&p.sub===s).map(p=>p.grade)]):[];
 const stages=c?uniq([...(c.sub||[]),...prods.filter(inCat).map(p=>p.sub)]):[],grs=V.sub?gradesOf(V.sub):[];
 const fold=n=>n===1?'مجلد واحد':n===2?'مجلدان':n+' مجلدات',bkw=n=>n===1?'كتاب واحد':n===2?'كتابان':n+' كتب',L=n=>bk?bkw(n):n;
 const cr=['<a href="#" onclick="go(\'all\');return false">المتجر</a>'];
 if(c&&c.nested)cr.push('<a href="#" onclick="go(\'school-tools\');return false">الأدوات المدرسية</a>');if(c)cr.push(`<a href="#" onclick="go('${esc(c.id)}');return false">${esc(c.name)}</a>`);
 if(c&&V.sub)cr.push(`<a href="#" onclick="go('${esc(c.id)}','${esc(V.sub)}');return false">${esc(V.sub)}</a>`);
 if(c&&V.grade)cr.push(`<a href="#" onclick="go('${esc(c.id)}','${esc(V.sub)}','${esc(V.grade)}');return false">${esc(V.grade)}</a>`);
 if(br)cr.push(`<span>${esc(br.name)}</span>`);else if(V.all&&c)cr.push(`<span>${bk?(V.grade?'كل كتب الصف':V.sub?'كل كتب المرحلة':'كل كتب القسم'):'كل الأصناف'}</span>`);
 B.innerHTML=c?`<div class="bc">${cr.join(' › ')}</div>`:'';
 const mkImg=(img,ic)=>{const l=gimgs(img).slice(0,3);return!l.length?`<i>${ic}</i>`:l.length===1?`<img src="${esc(l[0])}" onerror="this.onerror=null;this.outerHTML='<i>${ic}</i>'" alt="">`:`<div class="cs"><i>${ic}</i>${l.map((x,k)=>`<img class="${k?'':'on'}" loading="lazy" src="${esc(x)}" onerror="this.onerror=null;this.remove()" alt="">`).join('')}</div>`};
  const mk=(img,ic,name,cnt,fn,ad='')=>`<div class="nw"><button class="nc" onclick="${fn}">${mkImg(img,ic)}<b>${esc(name)}</b> <small>${typeof cnt==='number'?cnt+' صنف':cnt}</small></button>${isAdmin?ad:''}</div>`;
 let h='',only=false;
 if(!q&&c&&!V.all){
  if(!V.sub&&stages.length){only=true;h=`<h2 class="sh">${bk?'اختر المرحلة الدراسية':'اختر النوع أو الماركة'} — ${esc(c.name)}</h2><div class="nl">${stages.map(s=>{const g=gradesOf(s).length,n=(s==='الكشكول'&&c.id==='school-tools')?prods.filter(p=>categoryMatch(p,'notebooks')).length:prods.filter(p=>inCat(p)&&p.sub===s).length;return mk((c.subImgs||{})[s]||((DEFAULT_SUB_COVERS[c.id]||{})[s]||(DEFAULT_CATEGORY_COVERS[c.id]||[])[0]),'📁',s,bk&&g?fold(g)+' • '+bkw(n):L(n),`go('${esc(c.id)}','${esc(s)}')`,adS(c.id,s))}).join('')}${mk(null,'📚',bk?'عرض كل كتب القسم':'عرض كل أصناف القسم',L(prods.filter(inCat).length),'showAll()')}${isAdmin?addCard('إضافة قسم فرعي','admNewSub()'):''}</div>`}
  else if(V.sub&&grs.length&&!V.grade){only=true;h=`<h2 class="sh">${esc(V.sub)} — ${bk?'اختر الصف الدراسي':'اختر النوع أو الماركة'}</h2><div class="nl">${grs.map(g=>mk((c.subImgs||{})[V.sub+'›'+g],'📁',g,L(prods.filter(p=>inCat(p)&&p.sub===V.sub&&p.grade===g).length),`go('${esc(c.id)}','${esc(V.sub)}','${esc(g)}')`,adG(c.id,V.sub,g))).join('')}${mk(null,'📚',bk?'عرض كل كتب المرحلة':'عرض كل أصناف القسم الفرعي',L(prods.filter(inScope).length),'showAll()')}</div>`}
  else if(!V.brand){const bl=uniq(prods.filter(p=>inScope(p)&&p.brand).map(p=>p.brand)).map(i=>brands.find(b=>b.id===i)).filter(Boolean),n=prods.filter(inScope).length;
   if(bk){only=true;h=`<h2 class="sh">${esc(V.grade||V.sub||c.name)} — اختر دار النشر</h2><div class="nl">${bl.map(b=>mk(b.img,'🏷️',b.name,L(prods.filter(p=>inScope(p)&&p.brand===b.id).length),`go('${esc(c.id)}','${esc(V.sub)}','${esc(V.grade)}','${esc(b.id)}')`,adB(b.id))).join('')}${mk(null,'📚',bk?'عرض كل كتب الصف':'عرض كل الأصناف',L(n),'showAll()')}${isAdmin?addCard('إضافة دار / علامة','admNewB()'):''}</div>${n?'':'<p style="color:var(--m);font-weight:700;margin:6px 0 16px">لا توجد كتب مضافة لهذا الصف بعد.</p>'}`}}}
 el('fab').innerHTML=bar();T.innerHTML=h;return only}
const meta=(p,out)=>{const b=brands.find(x=>x.id===p.brand);return`<div class="mt">${b?`<span class="pb">🏷️ ${esc(b.name)}</span> `:'<span></span>'}${out?'<span class="av no">● نفدت الكمية</span>':+p.stock<=3?`<span class="av lw">● آخر ${p.stock} قطع</span>`:'<span class="av">● متوفر في المكتبة</span>'}</div>`};
const addCard=(t,f)=>`<div class="nw"><button class="nc" style="border:2px dashed var(--o);justify-content:center;min-height:200px" onclick="${f}"><i>➕</i><b>${t}</b></button></div>`;
const enc=s=>encodeURIComponent(s).replace(/'/g,'%27');
const adBox=(e,d)=>`<div class="ad2"><button onclick="${e}" aria-label="تعديل" title="✏️ تعديل القسم والصور">✏️</button><button class="dl" onclick="${d}" aria-label="حذف">🗑️</button></div>`;
const adP=id=>isAdmin?adBox(`admEdit('p','${id}')`,`delP('${id}')`).replace('class="ad2"','class="ad2" style="top:46px;flex-direction:column"'):'';
const adC=id=>adBox(`admEdit('c','${esc(id)}')`,`delC('${esc(id)}')`);
const adB=id=>adBox(`admEdit('b','${esc(id)}')`,`delB('${esc(id)}')`);
const adS=(c,s)=>adBox(`editSub('${esc(c)}',decodeURIComponent('${enc(s)}'))`,`delSub('${esc(c)}',decodeURIComponent('${enc(s)}'))`);
const bar=()=>isAdmin?`<div class="ab"><b style="color:var(--r)">⚙️ وضع الإدارة:</b><button class="btn blue sm" onclick="admNewC()">➕ قسم رئيسي</button>${V.cat!=='all'?'<button class="btn blue sm" onclick="admNewSub()">➕ قسم فرعي</button>':''}<button class="btn blue sm" onclick="admNewB()">➕ دار/علامة</button><button class="btn blue sm" onclick="admNewP()">➕ صنف</button><button class="btn gray sm" onclick="openM('adm')">📊 اللوحة</button><button class="btn gray sm" onclick="exitAdm()">خروج</button></div>`:'';
const goTab=i=>tab(document.querySelectorAll('.tabs button')[i],['t1','t2','t3','t4','t5'][i]);
function leaveAdmin(){isAdmin=false;el('lg').style.display='';el('ad').style.display='none';boot()}
function exitAdm(){leaveAdmin();if(auth)F.signOut(auth).catch(()=>{})}
function admEdit(k,id){openM('adm');if(k==='p'){goTab(1);editP(id)}else if(k==='c'){goTab(2);editFolder(id)}else{goTab(4);editB(id)}}
function admNewP(){openM('adm');goTab(1);editP('');if(V.cat!=='all'){el('pc1').value=V.cat;subOpts(V.sub,V.grade);el('pb1').value=V.brand}}
function admNewC(){openM('adm');goTab(2);resetC();el('gn').focus()}
function admNewB(){openM('adm');goTab(4);['bid','bn','bi'].forEach(i=>el(i).value='');bI='';brPv();el('bn').focus()}
const parseSub=r=>{const[a,...u]=r.split('|');return[a.trim(),u.join('|').trim()]};
const catSave=(c,sub,imgs)=>upsert('categories',cats,{...c,sub,subImgs:imgs});
const admNewSub=()=>guard(async()=>{const c=cats.find(x=>x.id===V.cat);if(!c)return;const r=prompt('اسم القسم الفرعي (ولإضافة صورة: الاسم|رابط الصورة)');if(!r||!r.trim())return;const[n,u]=parseSub(r);await catSave(c,[...(c.sub||[]),n],{...(c.subImgs||{}),...(u?{[n]:u}:{})});toast('تمت الإضافة')});
const editSub=(cid,s)=>editFolder(cid,s),editGrade=(cid,s,g)=>editFolder(cid,s,g);
const delSub=(cid,s)=>confirm('حذف القسم الفرعي "'+s+'" وصفوفه؟ (أصنافه تبقى بدون قسم فرعي)')&&guard(async()=>{const c=cats.find(x=>x.id===cid)||vcats().find(x=>x.id===cid),imgs={...(c.subImgs||{})},gr={...(c.grades||{})};Object.keys(imgs).forEach(k=>{if(k===s||k.startsWith(s+'›'))delete imgs[k]});delete gr[s];await upsert('categories',cats,{...c,sub:(c.sub||[]).filter(x=>x!==s),grades:gr,subImgs:imgs});for(const p of prods.filter(p=>p.category===cid&&p.sub===s))await upsert('products',prods,{...p,sub:'',grade:''})});
const adG=(c,s,g)=>adBox(`editGrade('${esc(c)}',decodeURIComponent('${enc(s)}'),decodeURIComponent('${enc(g)}'))`,`delGrade('${esc(c)}',decodeURIComponent('${enc(s)}'),decodeURIComponent('${enc(g)}'))`);
const delGrade=(cid,s,g)=>confirm('حذف الصف "'+g+'"؟ (أصنافه تبقى بدون صف)')&&guard(async()=>{const c=cats.find(x=>x.id===cid)||vcats().find(x=>x.id===cid),gr={...(c.grades||{})},im={...(c.subImgs||{})};gr[s]=(gr[s]||[]).filter(x=>x!==g);delete im[s+'›'+g];await upsert('categories',cats,{...c,grades:gr,subImgs:im});for(const p of prods.filter(p=>p.category===cid&&p.sub===s&&p.grade===g))await upsert('products',prods,{...p,grade:''})});
/* ---------- Excel / CSV ---------- */
const CSVH=['الاسم','القسم الرئيسي','القسم الفرعي','دار النشر','السعر','السعر قبل الخصم','الكمية','الدور/العلامة','فيديو (اختياري)'],BOOKS=['books','languages','azhar'];
const cell=v=>{let s=String(v??'');if(/^[=+\-@]/.test(s)&&isNaN(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'};
function csvDown(name,rows){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=name;a.click()}
const csvTemplate=()=>{const SEP=' › ',cl=s=>String(s==null?'':s).replace(/\s+/g,' ').trim(),rows=[CSVH];let n=0;(cats||[]).forEach(c=>{const bk=BOOKS.includes(c.id),subs=(c.sub&&c.sub.length)?c.sub:[''];subs.forEach(s0=>{const s=cl(s0),gs=(s0&&c.grades&&c.grades[s0]&&c.grades[s0].length)?c.grades[s0]:[''];gs.forEach(g0=>{const g=cl(g0);n++;rows.push(['(مثال - احذف هذا الصف) صنف في '+cl(c.name)+(s?' - '+s:'')+(g?' - '+g:''),cl(c.name),s+(g?SEP+g:''),bk?'اسم دار النشر':'',100,120,10,bk?'':'اسم الماركة',''])})})});csvDown('نموذج_اصناف_مكتبة_اليسر.csv',rows);toast('✅ تم تنزيل القالب بأسماء الأقسام الحالية ('+(cats||[]).length+' قسم رئيسي)\n'+n+' صف مثال - احذفها قبل رفع الملف')};
const csvExport=()=>csvDown('اصناف_مكتبة_اليسر.csv',[CSVH,...prods.map(p=>{const bn=(brands.find(b=>b.id===p.brand)||{}).name||'',bk=BOOKS.includes(p.category);return[p.name,(cats.find(c=>c.id===p.category)||{}).name||p.category,(p.sub||'')+(p.sub&&p.grade?' › '+p.grade:''),bk?bn:'',p.price,p.oldPrice||'',p.stock,bk?'':bn,p.video||'']})]);
function parseCSV(t){t=t.replace(/^\uFEFF/,'');const f=t.split(/\r?\n/)[0],d=[',',';','\t'].sort((a,b)=>f.split(b).length-f.split(a).length)[0],rows=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===d){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';if(r.some(x=>x.trim()))rows.push(r);r=[]}else c+=ch}
 r.push(c);if(r.some(x=>x.trim()))rows.push(r);return rows}
const num=v=>{let t=String(v??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').trim();if(/^\d+,\d{1,2}$/.test(t))t=t.replace(',','.');return+t.replace(/[^\d.]/g,'')||0};
async function bulkPut(col,list,items){if(!items.length)return;if(db){needEdit();await mat(col,list);await rawPut(col,items)}else{items.forEach(o=>{const i=list.findIndex(x=>x.id===o.id);i<0?list.push(o):list[i]=o});saveLocal();boot()}}
const nz=t=>String(t||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().toLowerCase();
/* مفتاح مطابقة الأقسام الفرعية والصفوف والماركات: يتجاهل «قسم» و«ال» التعريف في كل كلمة والهمزات والتشكيل (أدوات هندسية = الأدوات الهندسية) */
const subKey=t=>nz(String(t||'').replace(/^\s*قسم\s+/,'')).replace(/(^|\s)ال(?=\S)/g,'$1').trim();
const sMatch=(p,q)=>{const b=brands.find(x=>x.id===p.brand);return nz([p.name,b&&b.name].join(' ')).includes(nz(q))};const ORD=['الاول','الثاني','الثالث','الرابع','الخامس','السادس'];
const stKey=t=>{t=nz(t);return/ابتدا/.test(t)?'p':/اعداد/.test(t)?'m':/ثانو/.test(t)?'s':/kg|كي جي|تاسيس/.test(t)?'k':''};
const ordOf=t=>{t=nz(t);const k=t.match(/(?:kg|كي جي)\s*(\d)/);if(k)return'k'+k[1];const i=ORD.findIndex(o=>t.includes(o));return i<0?'':''+(i+1)};
function mapPath(c,raw){const bk=BOOKS.includes(c.id),p=String(raw||'').split(/\s*[›>]\s*/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);let sb=p[0]||'',gd=p[1]||'';if(!sb)return['',''];
 const subs=c.sub||[];let st=subs.find(x=>subKey(x)===subKey(sb));
 if(!st&&bk&&stKey(sb)&&!ordOf(sb))st=subs.find(x=>stKey(x)===stKey(sb));

 if(!st&&bk&&ordOf(sb)){const k=stKey(sb),o=ordOf(sb);for(const x of subs){if(k&&stKey(x)!==k)continue;const g=((c.grades||{})[x]||[]).find(y=>ordOf(y)===o);if(g)return[x,g]}}
 if(!st)return[sb,gd];if(gd){const gs=(c.grades||{})[st]||[];gd=gs.find(g=>subKey(g)===subKey(gd))||(ordOf(gd)&&gs.find(g=>ordOf(g)===ordOf(gd)))||gd}return[st,gd]}
 let pendingImport=[];
 const nestNb=l=>{const st=l.find(c=>c.id==='school-tools'),nb=l.find(c=>c.id==='notebooks');if(!st||!nb)return l;nb.nested=true;nb.sub=[...(nb.sub||[])];nb.grades={...(nb.grades||{})};
 if(!nb.sub.includes('الكشكول الديزني')){nb.sub.push('الكشكول الديزني');nb.grades['الكشكول الديزني']=['العطار','بركة','الأقصى']}
 if(!(st.sub||[]).includes('الكشكول'))st.sub=['الكشكول',...(st.sub||[])];st.subImgs={...(st.subImgs||{})};
 if(!st.subImgs['الكشكول']&&((nb.imgs&&nb.imgs.length)||nb.img))st.subImgs['الكشكول']=(nb.imgs&&nb.imgs.length)?nb.imgs:nb.img;return l};
const vcats=()=>{const g=window.PAGE&&PAGE.cats;if(isAdmin&&!g)return cats;const m=new Map(),src=cats.slice();
 if(g)['books','languages','azhar'].forEach(id=>{if(!g.includes(id)||src.some(c=>c.id===id||idKeys(id).has(catKey(c.name))))return;const d=DC.find(x=>x.id===id);if(d)src.push({...d,sub:[...d.sub],grades:JSON.parse(JSON.stringify(d.grades||{})),order:100+src.length})});
 src.filter(pageCatOk).forEach(c=>{const k=catKey(c.name),o=m.get(k);if(!o){m.set(k,{...c,sub:[...(c.sub||[])],grades:{...(c.grades||{})},subImgs:{...(c.subImgs||{})}});return}(c.sub||[]).forEach(x=>{if(!o.sub.includes(x))o.sub.push(x)});Object.entries(c.grades||{}).forEach(([x,g])=>{o.grades[x]=[...new Set([...(o.grades[x]||[]),...g])]});if(!(o.imgs&&o.imgs.length)&&!o.img){o.imgs=c.imgs;o.img=c.img}Object.entries(c.subImgs||{}).forEach(([k2,v])=>{if(!o.subImgs[k2])o.subImgs[k2]=v})});return nestNb([...m.values()])};const catKey=t=>nz(String(t||'').replace(/^\s*قسم\s+/,'').trim());/* فلترة الصفحة بالمعرّف أو بالاسم العربي: قسم مضاف يدوياً باسم مطابق (مثل «لغات» أو «اللغات والتجريبي») يظهر في صفحته فوراً */
const PAGE_ALIASES={books:['الكتب الخارجية','الكتب','كتب خارجية'],languages:['اللغات والتجريبي','اللغات','لغات','لغات وتجريبي','التجريبي'],azhar:['الأزهر الشريف','الأزهر','ازهر'],notebooks:['الكشكول','الكشاكيل'],stationery:['الأدوات المكتبية'],'school-tools':['الأدوات المدرسية'],pens:['الأقلام'],toys:['الألعاب'],presents:['الهدايا'],hardware:['الخردوات'],printing:['التصوير والطباعة']};
const idKeys=id=>{const d=DC.find(x=>x.id===id),ex=cats.find(x=>x.id===id),s=new Set();[d&&d.name,ex&&ex.name,...(PAGE_ALIASES[id]||[])].forEach(n=>{if(n)s.add(catKey(n))});return s};
const pageKeys=()=>{const g=window.PAGE&&PAGE.cats,s=new Set();if(g)g.forEach(id=>idKeys(id).forEach(k=>s.add(k)));return s};
const pageCatOk=c=>{const g=window.PAGE&&PAGE.cats;return !g||g.includes(c.id)||pageKeys().has(catKey(c.name))};
const pageHas=p=>{const g=window.PAGE&&PAGE.cats;if(!g)return true;const ids=new Set(g);cats.forEach(c=>{if(pageCatOk(c))ids.add(c.id)});if([...ids].some(id=>categoryMatch(p,id)))return true;return typeof p.category==='string'&&pageKeys().has(catKey(p.category))};const categoryMatch=(p,cid)=>{if(cid==='all')return pageHas(p);const target=cats.find(c=>c.id===cid);if(p.category===cid)return true;const actual=cats.find(c=>c.id===p.category);return !!target&&catKey(actual?.name||p.category)===catKey(target.name)};
 function csvImport(e){const file=e.target.files[0];if(!file)return;const rd=new FileReader();rd.onload=()=>guard(async()=>{
  const rows=parseCSV(String(rd.result)).slice(1);if(!rows.length)return toast('الملف فارغ أو بدون بيانات');
  const wc=cats.map(c=>({...c,sub:[...(c.sub||[])],grades:Object.fromEntries(Object.entries(c.grades||{}).map(([k,v])=>[k,[...v]]))})),wb=brands.map(b=>({...b})),chC=new Set(),newB=[],out=[],t=Date.now();let ok=0,bad=0;
  rows.forEach((r,i)=>{const name=(r[0]||'').trim(),price=num(r[4]);if(!name||!price){bad++;return}
   const cn=(r[1]||'').trim();let c=wc.find(x=>catKey(x.name)===catKey(cn)||catKey(x.id)===catKey(cn));
   if(!c){if(!cn){bad++;return}c={id:'cat_'+t+'_'+i,name:cn,order:Math.max(0,...wc.map(x=>+x.order||0))+1,sub:[],grades:{}};wc.push(c);chC.add(c.id)}
   const[sub,grade]=mapPath(c,r[2]);if(sub&&!c.sub.some(x=>subKey(x)===subKey(sub))){c.sub.push(sub);chC.add(c.id)}if(sub&&grade){const g=c.grades[sub]=c.grades[sub]||[];if(!g.some(x=>subKey(x)===subKey(grade))){g.push(grade);chC.add(c.id)}}
   const bn=(r[3]||'').trim()||(r[7]||'').trim();let br=bn&&wb.find(x=>subKey(x.name)===subKey(bn));if(bn&&!br){br={id:'b_'+t+'_'+i,name:bn,img:''};wb.push(br);newB.push(br)}
   const key=nz(name),noQty=String(r[6]??'').trim()==='',ex=out.find(p=>nz(p.name)===key)||prods.find(p=>nz(p.name)===key);let item;const vd=(r[8]||'').trim();if(ex)item={...ex,price,stock:noQty?(+ex.stock||0):num(r[6]),...(/^https?:\/\//i.test(vd)?{video:vd}:{})};else item={id:'imp_'+t+'_'+i,name,category:c.id,sub,grade:sub?grade:'',brand:br?br.id:'',price,oldPrice:num(r[5]),stock:noQty?10:num(r[6]),discount:'',image:'',video:/^https?:\/\//i.test(vd)?vd:''};const oi=out.findIndex(p=>p.id===item.id);if(oi<0)out.push(item);else out[oi]=item;ok++});
  pendingImport={wc,newB,out,chC,bad,ok};const box=el('csvPreview');box.style.display='block';box.innerHTML=`<b>معاينة الاستيراد:</b> ${ok} صف صالح، ${bad} صف سيتم تخطيه، ${out.filter(x=>prods.some(p=>p.id===x.id)).length} صنف سيُحدّث و${out.filter(x=>!prods.some(p=>p.id===x.id)).length} جديد.<div style="max-height:180px;overflow:auto;margin:8px 0">${out.slice(0,8).map(p=>`<div>${esc(p.name)} — ${p.price} ج.م — كمية ${p.stock}</div>`).join('')}${out.length>8?`<small>و${out.length-8} أصناف أخرى…</small>`:''}</div><button class="btn blue sm" onclick="saveCSVImport()">💾 حفظ الأصناف المستوردة</button> <button class="btn gray sm" onclick="cancelCSVImport()">إلغاء</button>`;toast('تم تجهيز المعاينة؛ لم تُحفظ أي تغييرات بعد')});rd.readAsText(file,'UTF-8');e.target.value=''}
 async function saveCSVImport(){if(!pendingImport?.out?.length)return;await guard(async()=>{const x=pendingImport;await bulkPut('categories',cats,x.wc.filter(c=>x.chC.has(c.id)));await bulkPut('brands',brands,x.newB);await bulkPut('products',prods,x.out);pendingImport=[];el('csvPreview').style.display='none';toast('✅ تم حفظ '+x.ok+' صنف'+(x.bad?' وتخطي '+x.bad+' صف ناقص':''))})}
 function cancelCSVImport(){pendingImport=[];el('csvPreview').style.display='none';toast('أُلغي الاستيراد')}
let pImg='';
const kb=s=>'حجم الصورة بعد الضغط: '+Math.round(s.length*.75/1024)+' KB';
function showPv(src,info=''){const i=el('pv');i.style.display=src?'block':'none';i.src=src||'';el('pvr').style.display=src?'':'none';el('pvs').textContent=info||'اختر صورة من جهازك أو الصق رابطًا خارجيًا'}
function urlImg(){const u=el('pi1').value.trim();if(u){pImg='';showPv(u,'رابط خارجي')}else showPv(pImg,pImg?kb(pImg):'')}
function clearImg(){pImg='';el('pi1').value='';showPv('')}
function pickImg(e){const f=e.target.files[0];e.target.value='';if(!f)return;shrink(f,380,85000).then(d=>{pImg=d;el('pi1').value='';showPv(d,kb(d));toast('تم تجهيز الصورة وضغطها')}).catch(m=>toast(typeof m==='string'?m:'تعذر تجهيز الصورة'))}
let cI=[],sI='',cgSig='';
const fits=o=>JSON.stringify(o).length<900000;
/* تنظيف تلقائي للصور القديمة الكبيرة (Base64) قبل فحص حجم المستند:
   أي data URL أطول من 25000 حرف يُعاد رسمه بعرض 240px بصيغة WebP (أو JPEG) بجودة .55 ثم يُخفَّض تدريجياً حتى يصير < 20KB */
const recompressOld=dataUrl=>new Promise(res=>{
 if(typeof dataUrl!=='string'||!dataUrl.startsWith('data:image')||dataUrl.length<=25000)return res(dataUrl);
 const im=new Image();im.onerror=()=>res(dataUrl);
 im.onload=()=>{try{let W=Math.max(1,Math.round(Math.min(240,im.width))),H=Math.max(1,Math.round(im.height*W/im.width));const c=document.createElement('canvas'),x=c.getContext('2d');let type='image/webp',d='';
  const enc=()=>{c.width=W;c.height=H;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);let q=.55;d=c.toDataURL(type,q);if(type==='image/webp'&&!d.startsWith('data:image/webp')){type='image/jpeg';d=c.toDataURL(type,q)}while(d.length>20000&&q>.3){q-=.05;d=c.toDataURL(type,q)}};
  enc();for(let k=0;d.length>20000&&W>80&&k<10;k++){W=Math.round(W*.85);H=Math.max(1,Math.round(H*.85));enc()}
  res(d.length<dataUrl.length?d:dataUrl)}catch(e){res(dataUrl)}};
 im.src=dataUrl});
const slimDoc=async doc=>{const memo=new Map(),one=async s=>{if(typeof s!=='string'||!s.startsWith('data:'))return s;if(!memo.has(s))memo.set(s,recompressOld(s));return memo.get(s)},many=async v=>Array.isArray(v)?Promise.all(v.map(one)):one(v),o={...doc};
 if(o.img!==undefined)o.img=await one(o.img);if(Array.isArray(o.imgs))o.imgs=await many(o.imgs);
 if(o.subImgs&&typeof o.subImgs==='object'){const si={};for(const k of Object.keys(o.subImgs))si[k]=await many(o.subImgs[k]);o.subImgs=si}return o};
/* ضغط الصور داخل المتصفح. fmt='image/webp' يفعّل ضغطاً صارماً: يبدأ بجودة .7 وينزل تدريجياً، وإن لزم يصغّر الأبعاد حتى يصير الناتج <= lim.
   (lim = أقصى طول لنص الصورة data URL؛ 20000 يعني أن 40 صورة ≈ 800KB فقط داخل مستند Firestore) */
const shrinkRaw=(f,mw=400,lim=80000,fmt)=>new Promise((ok,no)=>{if(!/^image\//.test(f.type))return no('اختر ملف صورة');if(f.size>25e6)return no('الصورة كبيرة جدًا (الحد 25 ميجا)');const u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{URL.revokeObjectURL(u);const s=Math.min(1,mw/im.width);let W=Math.max(1,Math.round(im.width*s)),H=Math.max(1,Math.round(im.height*s));const c=document.createElement('canvas'),x=c.getContext('2d');
  let type=fmt||'image/jpeg',q0=fmt?.7:.8,qs=fmt?.05:.1,qm=fmt?.3:.35,d='';
  const enc=()=>{c.width=W;c.height=H;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);let q=q0;d=c.toDataURL(type,q);if(fmt&&type===fmt&&!d.startsWith('data:'+fmt)){type='image/jpeg';d=c.toDataURL(type,q)}while(d.length>lim&&q>qm){q-=qs;d=c.toDataURL(type,q)}};
  enc();for(let k=0;d.length>lim&&W>80&&k<10;k++){W=Math.round(W*.85);H=Math.max(1,Math.round(H*.85));enc()}ok(d)};
 im.onerror=()=>{URL.revokeObjectURL(u);no('تعذر قراءة الصورة، جرّب JPG أو PNG')};im.src=u});
const shrink=(f,mw,lim,fmt)=>shrinkRaw(f,mw,lim,fmt);
function thumbs(){const b=el('cthumbs');if(b)b.innerHTML=cI.map((s,i)=>`<span class="th"><img src="${esc(s)}" alt=""><button onclick="cI.splice(${i},1);thumbs()" aria-label="حذف الصورة">✕</button></span>`).join('')||'<small style="color:var(--m)">لا توجد صور بعد</small>'}
async function catImgPick(e){const fs=[...e.target.files];e.target.value='';for(const f of fs){if(cI.length>=3){toast('الحد الأقصى 3 صور للقسم');break}try{cI.push(await shrink(f,260,22000,'image/webp'))}catch(m){toast(m)}}thumbs()}
function catImgUrl(){const u=el('gi').value.trim();if(!u)return;if(cI.length>=3)return toast('الحد الأقصى 3 صور للقسم');cI.push(u);el('gi').value='';thumbs()}
function subPv(){const s=el('si').value.trim()||sI,i=el('spv');i.style.display=s?'block':'none';i.src=s||''}
async function subImgPick(e){const f=e.target.files[0];e.target.value='';if(!f)return;try{sI=await shrink(f,260,22000,'image/webp');el('si').value='';subPv();toast('تم تجهيز الصورة')}catch(m){toast(m)}}
const DEFAULT_CATEGORY_COVERS={'books':['assets/covers/azhar-books.webp'],'stationery':['assets/covers/printing-photocopy.webp'],'toys':['assets/covers/gift-teddies-alt.webp'],'hardware':['assets/covers/gift-accessories-alt.webp'],'languages':['assets/covers/languages-main.webp'],'azhar':['assets/covers/azhar-main.webp'],'notebooks':['assets/covers/notebook-spiral.webp','assets/covers/notebook-italian.webp','assets/covers/notebook-hardcover.webp'],'school-tools':['assets/covers/school-pens.webp','assets/covers/school-geometry.webp','assets/covers/school-bags-pencilcases.webp'],'presents':['assets/covers/gift-teddies.webp','assets/covers/gift-watches.webp','assets/covers/gift-accessories.webp'],'printing':['assets/covers/printing-bw.webp','assets/covers/printing-color.webp','assets/covers/printing-photocopy.webp']};
const DEFAULT_SUB_COVERS={'notebooks':{'الكشكول السلك':'assets/covers/notebook-spiral.webp','الكشكول الإيطالي':'assets/covers/notebook-italian.webp','قسم الهارد كفر':'assets/covers/notebook-hardcover.webp','الكراس والكشكول':'assets/covers/notebook-general.webp','كراس الرسم':'assets/covers/drawing-notebooks.webp'},'school-tools':{'قسم الأقلام':'assets/covers/school-pens.webp','الأدوات الهندسية':'assets/covers/school-geometry.webp','الشنط والمقالم':'assets/covers/school-bags-pencilcases.webp'},'presents':{'قسم الدباديب':'assets/covers/gift-teddies.webp','قسم الساعات':'assets/covers/gift-watches.webp','قسم البرفانات':'assets/covers/gift-perfumes.webp','قسم الإكسسوارات':'assets/covers/gift-accessories.webp','قسم الذهب الصيني':'assets/covers/gift-chinese-gold.webp'},'printing':{'طباعة أبيض وأسود وألوان':'assets/covers/printing-bw.webp','تصوير مذكرات':'assets/covers/printing-photocopy.webp','تغليف سلك وحراري':'assets/covers/printing-binding.webp'}};
function renderCatGrid(){const sig=JSON.stringify([cats.map(c=>[c.id,c.name,c.order,c.imgs||c.img]),V.cat,isAdmin,prods.length]);if(sig===cgSig)return;cgSig=sig;
 el('catgrid').innerHTML=cats.length?`<h2 class="sh">تسوّق حسب القسم</h2><div class="nl">${vcats().filter(x=>!x.nested).map(x=>{const im=(x.imgs&&x.imgs.length?x.imgs:x.img?[x.img]:(DEFAULT_CATEGORY_COVERS[x.id]||[])).slice(0,3);return`<div class="nw"><button class="nc ${V.cat===x.id?'sel':''}" onclick="go('${esc(x.id)}')"><div class="cs"><i>${ICON[x.id]||'📦'}</i>${im.map((s,i)=>`<img class="${i?'':'on'}" loading="lazy" src="${esc(s)}" onerror="this.remove()" alt="">`).join('')}</div><b>${esc(x.name)}</b> <small>${prods.filter(p=>categoryMatch(p,x.id)).length} صنف</small></button>${isAdmin?adC(x.id):''}</div>`}).join('')}${isAdmin?addCard('إضافة قسم رئيسي','admNewC()'):''}</div>`:''}
setInterval(()=>document.querySelectorAll('.cs').forEach(s=>{const im=s.querySelectorAll('img');if(im.length<2)return;const i=[...im].findIndex(x=>x.classList.contains('on'));if(i>=0)im[i].classList.remove('on');im[(i+1)%im.length].classList.add('on')}),4000);
let sr;const settingsReady=new Promise(r=>sr=r);

const cardFn=p=>{const out=+p.stock<=0,w=wish.includes(p.id),c=cats.find(x=>x.id===p.category)||cats.find(x=>catKey(x.name)===catKey(p.category));return`<article class="card">${badge(p)}${adP(p.id)}<button class="fav" onclick="toggleW('${p.id}')" aria-label="المفضلة">${w?'❤️':'🤍'}</button><div class="im" onclick="quick('${p.id}')"><img loading="lazy" src="${esc(prodImg(p))}" onerror="this.src='${PH}'" alt="${esc(p.name)}">${vidUrl(p)?`<a class="vid" href="${esc(vidUrl(p))}" target="_blank" rel="noopener" onclick="event.stopPropagation()" aria-label="شاهد فيديو الصنف" title="شاهد فيديو / ريل">🎬 فيديو</a>`:''}</div><div class="cb"><div class="cc">${esc(c?c.name:'')}</div><h3 class="cn" onclick="quick('${p.id}')">${esc(p.name)}</h3>${meta(p,out)}<div class="pr"><b>${p.price} ج.م</b>${+p.oldPrice>+p.price?`<s>${p.oldPrice} ج.م</s>`:''}</div><div class="ca">${out?`<button class="btn gray" onclick="notify('${p.id}')">🔔 بلّغني عند التوفر</button><button class="btn gray" style="flex:0 0 42px" onclick="share('${p.id}')" aria-label="مشاركة">🔗</button>`:`${cartBtn(p)}<button class="btn gray" style="flex:0 0 42px" onclick="share('${p.id}')" aria-label="مشاركة">🔗</button>`}</div></div></article>`};
const bdLines=b=>(b.items||[]).map(i=>({q:+i.qty||1,p:prods.find(x=>x.id===i.id)})).filter(i=>i.p);
const bdTotal=b=>bdLines(b).reduce((s,i)=>s+i.p.price*i.q,0);
const bundleCard=b=>{const L=bdLines(b);return`<article class="card bd"><div class="cb"><div class="cc">🎒 حزمة جاهزة • ${L.length} أصناف</div><h3 class="cn">${esc(b.name)}</h3>${b.desc?`<small style="color:var(--m)">${esc(b.desc)}</small>`:''}<ul class="bl">${L.map(i=>`<li class="${+i.p.stock>0?'':'no'}"><span>${esc(i.p.name)} ×${i.q}</span><b>${i.p.price*i.q}</b></li>`).join('')}</ul><div class="pr"><b>${bdTotal(b)} ج.م</b><small style="color:var(--m)">إجمالي الحزمة</small></div><div class="ca"><button class="btn red" onclick="addBundle('${esc(b.id)}')">🛒 أضف الحزمة للسلة</button></div></div></article>`};
function addBundle(id){const b=bundles.find(x=>x.id===id);if(!b)return;let add=0;const miss=[];bdLines(b).forEach(({q,p})=>{const have=(cart.find(x=>x.id===p.id)||{}).qty||0,room=Math.max(0,+p.stock-have),n=Math.min(q,room);if(n<q)miss.push(p.name);if(n>0){const c=cart.find(x=>x.id===p.id);c?c.qty+=n:cart.push({id:p.id,qty:n});add++}});cartUI();toast(add?'✅ تمت إضافة الحزمة إلى السلة'+(miss.length?'\nنقص في المخزون: '+miss.join('، '):''):'⚠️ أصناف الحزمة غير متوفرة حالياً',3500);if(add)openCart()}
const showBundles=()=>{go('all');setTimeout(()=>{const e=el('bdsec');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},60)};
function renderShelves(){const E2=el('shelves'),home=V.cat==='all'&&!V.q&&!V.wish&&!V.av&&!V.dc&&!V.fb&&!V.pmin&&!V.pmax;if(!home||!prods.length){E2.innerHTML='';return}
 const sc=[...E2.querySelectorAll('.shelf')].map(x=>x.scrollLeft),row=(t,l,g)=>l.length?`<div class="shh"><h2 class="sh">${t}</h2><a href="#" class="sa2" onclick="${g};return false">عرض الكل ›</a></div><div class="shelf">${l.slice(0,10).map(cardFn).join('')}</div>`:'';
 const ok=p=>+p.stock>0,bdl=bundles.filter(b=>bdLines(b).length);E2.innerHTML=(bdl.length?`<div id="bdsec"><div class="shh"><h2 class="sh">🎒 حزم المدارس الجاهزة — اشترِ قائمة الصف كاملة بضغطة</h2></div><div class="shelf">${bdl.map(bundleCard).join('')}</div></div>`:'')+row('🔥 أقوى العروض',prods.filter(p=>pct(p)>0&&ok(p)).sort((a,b)=>pct(b)-pct(a)),'showDeals()')+row('📚 الكتب الخارجية',prods.filter(p=>categoryMatch(p,'books')&&ok(p)),"go('books')")+row('🎒 الأدوات المدرسية والمكتبية',prods.filter(p=>(categoryMatch(p,'school-tools')||categoryMatch(p,'stationery'))&&ok(p)),"go('school-tools')");
 E2.querySelectorAll('.shelf').forEach((x,i)=>x.scrollLeft=sc[i]||0)}
let fbrSig='';function fbrOpts(){const ids=[...new Set(prods.map(p=>p.brand).filter(Boolean))],sig=ids.join()+brands.length;if(sig===fbrSig)return;fbrSig=sig;const v=el('fbr').value;el('fbr').innerHTML='<option value="">كل الدور</option>'+ids.map(i=>brands.find(b=>b.id===i)).filter(Boolean).map(b=>`<option value="${esc(b.id)}">${esc(b.name)}</option>`).join('');el('fbr').value=v}
function showDeals(){go('all');V.dc=true;el('fd').checked=true;render()}
function fl(){el('fship').textContent='🚚 الشحن: '+S.shipLocal+' ج.م داخل العمار الكبرى و'+S.shipVillages+' ج.م للقرى المجاورة.';el('fl').innerHTML=vcats().filter(c=>!c.nested).map(c=>`<a href="#" onclick="go('${esc(c.id)}');window.scrollTo({top:0,behavior:'smooth'});return false">${esc(c.name)}</a>`).join('')}
let hi=0,hp=false;
function hsGo(d){const s=document.querySelectorAll('#hs .sl');if(!s.length)return;s[hi].classList.remove('on');hi=(hi+d+s.length)%s.length;s[hi].classList.add('on');el('hs').className='hero hs '+(s[hi].dataset.t||'t1');document.querySelectorAll('#hd i').forEach((x,i)=>x.classList.toggle('on',i===hi))}
setInterval(()=>{if(!hp&&!document.hidden)hsGo(1)},6000);
const DBN=[{id:'bn1',img:'assets/bn1.webp',link:'cat:school-tools',alt:'الدراسة شغالة والتجهيزات مكملة — مكتبة اليسر 3M',order:1,active:true},{id:'bn2',img:'assets/bn2.webp',link:'cat:stationery',alt:'الأدوات المكتبية كلها في مكان واحد — مكتبة اليسر 3M',order:2,active:true},{id:'bn3',img:'assets/bn3.webp',link:'print',alt:'طباعة وتصوير عند اليسر — كل خدمات الطباعة في مكان واحد',order:3,active:true},{id:'bn4',img:'assets/bn4.webp',link:'cat:presents',alt:'هدايا وإكسسوارات مميزة — مكتبة اليسر 3M',order:4,active:true}];
const bnList=()=>banners.length||S.noBn?banners:DBN;
function bannerGo(l){if(!l)return;const[t,...r]=l.split(':'),v=r.join(':');if(t==='cat')go(v);else if(t==='print')openM('prt');else if(t==='deals')showDeals();else if(t==='url'&&/^https?:\/\//i.test(v))window.open(v,'_blank','noopener')}
let hbSig='';
function renderHero(){const hs=el('hs');if(!hs)return;const list=bnList().filter(b=>b.active!==false&&b.img).sort((a,b)=>(+a.order||0)-(+b.order||0)),sig=JSON.stringify(list.map(b=>[b.id,b.order,b.link,b.alt,b.img.length]));if(sig===hbSig)return;hbSig=sig;
 hs.querySelectorAll('.sl.im').forEach(x=>x.remove());const first=hs.querySelector('.sl');
 list.forEach((b,bi)=>{const d=document.createElement('div');d.className='sl im';d.dataset.t='ti';d.setAttribute('aria-label',b.alt||'عرض');if(b.link){d.setAttribute('role','link');d.tabIndex=0;d.onclick=()=>bannerGo(b.link);d.onkeydown=e=>{if(e.key==='Enter')d.click()}}else{d.style.cursor='default'}
  const im=document.createElement('img');im.decoding='async';if(bi)im.loading='lazy';else im.fetchPriority='high';im.alt=b.alt||'';im.src=b.img;d.appendChild(im);d.style.setProperty('--bg','url("'+b.img+'")');hs.insertBefore(d,first)});
 const sl=[...hs.querySelectorAll('.sl')];sl.forEach(s=>s.classList.remove('on'));hi=0;sl[0].classList.add('on');hs.className='hero hs '+(sl[0].dataset.t||'t2');
 el('hd').innerHTML=sl.map((_,i)=>`<i class="${i?'':'on'}" onclick="hsGo(${i}-hi)"></i>`).join('')}
let bnImg='';
function bnType(){const t=el('bnt').value;el('bnc').style.display=t==='cat'?'':'none';el('bnl').style.display=t==='url'?'':'none'}
function bnPv(){const s=el('bnu').value.trim()||bnImg,i=el('bnpv');i.style.display=s?'block':'none';i.src=s||''}
async function bnPick(e){const f=e.target.files[0];e.target.value='';if(!f)return;try{bnImg=await shrink(f,600,55000);el('bnu').value='';bnPv();toast('تم تجهيز صورة البانر')}catch(m){toast(m)}}
function bnReset(){['bnid','bnu','bna','bnl','bno'].forEach(i=>el(i).value='');el('bnt').value='none';el('bnx').checked=true;bnImg='';bnType();bnPv();el('bnsave').textContent='➕ إضافة بانر'}
const bnSave=()=>guard(async()=>{const img=el('bnu').value.trim()||bnImg;if(!img)return toast('ارفع صورة البانر أو الصق رابطها');const t=el('bnt').value;let link='';
 if(t==='cat'){if(!el('bnc').value)return toast('اختر القسم الذي يفتحه البانر');link='cat:'+el('bnc').value}else if(t==='print')link='print';else if(t==='deals')link='deals';else if(t==='url'){const u=el('bnl').value.trim();if(!/^https?:\/\//i.test(u))return toast('اكتب رابطًا يبدأ بـ https://');link='url:'+u}
 const doc={id:el('bnid').value||'bn_'+Date.now(),img,link,alt:el('bna').value.trim(),order:+el('bno').value||bnList().length+1,active:el('bnx').checked};if(!fits(doc))return toast('حجم صورة البانر كبير جدًا، استخدم رابطًا خارجيًا');
 await upsert('banners',banners,doc);if(S.noBn){S.noBn=false;if(db)await F.setDoc(F.doc(db,'settings','store_config'),S);saveLocal()}bnReset();toast('تم حفظ البانر')});
function bnEdit(id){const b=bnList().find(x=>x.id===id);if(!b)return;el('bnid').value=b.id;bnImg=b.img.startsWith('data:')?b.img:'';el('bnu').value=bnImg?'':b.img;el('bna').value=b.alt||'';el('bno').value=b.order||'';el('bnx').checked=b.active!==false;const l=b.link||'';el('bnt').value=l.startsWith('cat:')?'cat':l.startsWith('url:')?'url':l||'none';bnType();if(l.startsWith('cat:'))el('bnc').value=l.slice(4);if(l.startsWith('url:'))el('bnl').value=l.slice(4);bnPv();el('bnsave').textContent='💾 حفظ التعديل'}
const bnDel=id=>confirm('حذف هذا البانر؟')&&guard(async()=>{const left=bnList().filter(x=>x.id!==id).length;await remove('banners',banners,id);if(!left){S.noBn=true;if(db)await F.setDoc(F.doc(db,'settings','store_config'),S);saveLocal();boot()}});
function bnUI(){const v=el('bnc').value;el('bnc').innerHTML='<option value="">— اختر القسم —</option>'+cats.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');el('bnc').value=v;
 const ds=l=>!l?'بدون رابط':l.startsWith('cat:')?'قسم: '+((cats.find(c=>c.id===l.slice(4))||{}).name||l.slice(4)):l==='print'?'نافذة الطباعة':l==='deals'?'العروض':l.startsWith('url:')?l.slice(4):l;
 el('bnb').innerHTML=[...bnList()].sort((a,b)=>(+a.order||0)-(+b.order||0)).map(b=>`<tr><td><img src="${esc(b.img)}" style="height:46px;border-radius:6px" alt=""></td><td>${b.order||''}</td><td>${esc(ds(b.link))}</td><td>${b.active===false?'مخفي':'ظاهر'}</td><td><button class="btn blue sm" onclick="bnEdit('${esc(b.id)}')">تعديل</button> <button class="btn red sm" onclick="bnDel('${esc(b.id)}')">حذف</button></td></tr>`).join('')||'<tr><td colspan="5">لا توجد بانرات</td></tr>'}
const swap=(a,i,j)=>{const b=[...a];[b[i],b[j]]=[b[j],b[i]];return b};
const moveCat=(id,d)=>guard(async()=>{const l=[...cats].sort((a,b)=>(+a.order||99)-(+b.order||99)),i=l.findIndex(c=>c.id===id),j=i+d;if(i<0||j<0||j>=l.length)return;const n=swap(l,i,j).map((c,k)=>({...c,order:k+1}));await bulkPut('categories',cats,n.filter(c=>{const o=cats.find(x=>x.id===c.id);return!o||+o.order!==c.order}));toast('تم حفظ الترتيب')});
const moveSub=(cid,s,d)=>guard(async()=>{const c=cats.find(x=>x.id===cid)||vcats().find(x=>x.id===cid),a=[...(c.sub||[])],i=a.indexOf(s);if(i<0||i+d<0||i+d>=a.length)return;await upsert('categories',cats,{...c,sub:swap(a,i,i+d)});toast('تم حفظ الترتيب')});
const moveGrade=(cid,s,g,d)=>guard(async()=>{const c=cats.find(x=>x.id===cid)||vcats().find(x=>x.id===cid),gr={...(c.grades||{})},a=[...(gr[s]||[])],i=a.indexOf(g);if(i<0||i+d<0||i+d>=a.length)return;gr[s]=swap(a,i,i+d);await upsert('categories',cats,{...c,grades:gr});toast('تم حفظ الترتيب')});
function focusMain(){el('gn').scrollIntoView({behavior:'smooth',block:'center'});el('gn').focus()}
function focusSub(){el('sc').scrollIntoView({behavior:'smooth',block:'center'});el('sc').focus()}
/* فحص الأقسام الأساسية وإضافة الناقص منها (بمراحلها sub وصفوفها grades) وحفظه في Firestore */
const NEW_CAT_IDS=['books','languages','azhar','notebooks','pens','toys','presents'];
const catDiff=()=>{const mx=Math.max(0,...cats.map(x=>+x.order||0)),put=[];let add=0,fix=0;
 NEW_CAT_IDS.forEach(id=>{const d=DC.find(x=>x.id===id);if(!d)return;const ex=cats.find(x=>x.id===id)||cats.find(x=>catKey(x.name)===catKey(d.name));
  if(!ex){add++;put.push({...d,sub:[...d.sub],grades:JSON.parse(JSON.stringify(d.grades||{})),order:mx+add});return}
  const sub=[...(ex.sub||[])],gr={...(ex.grades||{})};let ch=false;
  d.sub.forEach(s=>{if(!sub.includes(s)){sub.push(s);ch=true}if(!(gr[s]&&gr[s].length)&&(d.grades||{})[s]){gr[s]=[...d.grades[s]];ch=true}});
  if(ch){fix++;put.push({...ex,sub,grades:gr})}});
 return{put,add,fix}};
const addNewCats=()=>guard(async()=>{toast('جارٍ الفحص والحفظ في Firebase…');const{put,add,fix}=catDiff();await mat('categories',cats);if(!put.length)return toast('✅ كل الأقسام الأساسية (الكتب واللغات والأزهر والكشكول والأقلام والألعاب والهدايا) موجودة بمراحلها وصفوفها');
 await bulkPut('categories',cats,put);toast(`✅ تمت إضافة ${add} قسم وتحديث ${fix} قسم وحُفظت في Firebase`)});
let catAutoDone=false;
const autoAddCats=async()=>{try{if(catAutoDone||!db||!canEdit()||!cats.length)return;catAutoDone=true;const{put,add,fix}=catDiff();if(!put.length)return;await mat('categories',cats);await bulkPut('categories',cats,put);toast(`✅ أُضيف تلقائياً ${add} قسم وحُدّث ${fix} قسم ناقص وحُفظت في Firebase`)}catch(e){console.warn('autoAddCats',e)}};
function toggleW(id){wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];sv('ay_wish',wish);el('wc').textContent=wish.length;toast(wish.includes(id)?'❤️ تمت الإضافة إلى المفضلة':'تمت الإزالة من المفضلة',1800);render()}
function toggleWish(){V.wish=!V.wish;V.cat='all';V.sub='';render();renderNav()}
function onSearch(){V.n=12;V.q=el('q').value.trim().toLowerCase();V.wish=false;render();const m=V.q?prods.filter(p=>pageHas(p)&&sMatch(p,V.q)).slice(0,5):[];const d=el('dd');d.innerHTML=m.map(p=>`<div onclick="quick('${p.id}');el('dd').style.display='none'"><img src="${esc(prodImg(p))}" onerror="this.src='${PH}'" alt=""><span style="flex:1">${esc(p.name)}</span><b style="color:var(--r)">${p.price} ج.م</b>${+p.stock>0?`<button class="btn red sm" onclick="event.stopPropagation();addCart('${p.id}')" aria-label="إضافة للسلة">🛒 +</button>`:'<small style="color:var(--r)">نفد</small>'}</div>`).join('');d.style.display=m.length?'block':'none'}
document.addEventListener('click',e=>{if(!e.target.closest('.sa'))el('dd').style.display='none'});
function voice(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return toast('متصفحك لا يدعم البحث الصوتي');const r=new R(),b=el('vb');r.lang='ar-EG';b.classList.add('on');r.onresult=e=>{el('q').value=e.results[0][0].transcript;onSearch()};r.onend=r.onerror=()=>b.classList.remove('on');r.start()}
function quick(id){const p=prods.find(x=>x.id===id);if(!p)return;const out=+p.stock<=0,c=cats.find(x=>x.id===p.category),b=brands.find(x=>x.id===p.brand),path=[c&&c.name,p.sub,p.grade].filter(Boolean).join(' › '),vEmb=vidUrl(p)?videoEmbedHTML(vidUrl(p)):'';
 el('qvc').innerHTML=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;align-items:start"><div><div class="wmbox" style="background:#fff;border:1px solid var(--l);border-radius:14px;padding:10px"><img src="${esc(prodImg(p))}" onerror="this.src='${PH}'" style="width:100%;max-height:360px;object-fit:contain" alt="${esc(p.name)}"></div>${vEmb}</div><div><small style="color:var(--m);font-weight:700">${esc(path)}</small><h2 style="color:var(--t);margin:4px 0 8px">${esc(p.name)}</h2>${b?`<span class="pb" style="font-size:13px">🏷️ دار النشر: ${esc(b.name)}</span>`:''}<div class="pr" style="margin:8px 0"><b style="font-size:26px">${p.price} ج.م</b>${+p.oldPrice>+p.price?`<s>${p.oldPrice} ج.م</s>`:''}</div>${pct(p)?`<span class="svb" style="display:inline-block">💚 وفّر ${p.oldPrice-p.price} ج.م (${pct(p)}%)</span>`:''}<p style="font-size:13.5px;margin:12px 0">${esc(p.desc||`${p.name}${b?' من '+b.name:''} — متوفر لدى مكتبة اليسر 3M بالعمار الكبرى، للاستلام من الفرع أو التوصيل السريع.`)}</p><p style="margin:0 0 12px">${out?'<span class="av no" style="font-size:14px">● نفدت الكمية مؤقتًا</span>':'<span class="av" style="font-size:14px">● متوفر في المكتبة</span>'}</p>${out?`<button class="btn gray" onclick="notify('${p.id}')">🔔 بلّغني عند التوفر</button>`:`<button class="btn red" style="width:100%" onclick="addCart('${p.id}');closeM('qv')">🛒 أضف إلى السلة</button>`}<div class="sbar" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn sm" style="flex:1 1 45%;background:#25D366;color:#fff" onclick="socialShare('${p.id}','wa')">🟢 واتساب</button><button type="button" class="btn sm" style="flex:1 1 45%;background:#1e40af;color:#fff" onclick="socialShare('${p.id}','fbpage')">🔵 فيسبوك (بالصورة)</button><button type="button" class="btn sm" style="flex:1 1 45%;background:#229ED9;color:#fff" onclick="socialShare('${p.id}','tg')">✈️ تليجرام</button><button type="button" class="btn gray sm" style="flex:1 1 48%" onclick="copyProdImage('${p.id}')">📋 نسخ الصورة (Ctrl+V)</button><button type="button" class="btn gray sm" style="flex:1 1 48%" onclick="downloadProdImage('${p.id}')">⬇ تحميل الصورة</button>${vidUrl(p)?`<button type="button" class="btn sm" style="flex:1 1 100%;background:#7c3aed;color:#fff" onclick="socialShare('${p.id}','fbvideo')">🎬 مشاركة الفيديو على فيسبوك</button>`:''}<div class="cbgt" style="flex:1 1 100%">${cardBgToggle()}</div>${navigator.share?`<button type="button" class="btn gray sm" style="flex:1 1 45%" onclick="socialShare('${p.id}','native')">📲 مشاركة بالصورة</button>`:''}</div>${vidUrl(p)&&!vEmb?`<a class="btn blue" style="width:100%;margin-top:8px;text-align:center;display:block" href="${esc(vidUrl(p))}" target="_blank" rel="noopener">🎬 شاهد شكل الكتاب فيديو (Reel)</a>`:''}<button class="btn gray sm" style="margin-top:8px" onclick="share('${p.id}')">🔗 مشاركة رابط الصنف</button></div></div>${relHTML(p)}`;rv(p.id);openM('qv')}
let alertPid='';function notify(id){const p=prods.find(x=>x.id===id);if(!p)return;alertPid=id;el('alertProduct').textContent='الصنف: '+p.name;el('alertName').value='';el('alertPhone').value='';openM('alertm')}
 async function submitAlert(){const phone=el('alertPhone').value.trim(),name=el('alertName').value.trim(),p=prods.find(x=>x.id===alertPid);if(!p)return;if(!/^01[0-25]\d{8}$/.test(phone))return toast('أدخل رقم واتساب مصري صحيح');try{if(!db)throw Error('لا يوجد اتصال بقاعدة البيانات');await F.addDoc(F.collection(db,'stock_alerts'),{productId:p.id,productName:p.name,name,phone,createdAt:F.serverTimestamp(),status:'new'});closeM('alertm');toast('✅ تم تسجيل طلب التنبيه عند التوفر')}catch(e){console.error(e);toast('تعذر حفظ التنبيه الآن؛ تحقق من اتصال وقواعد Firebase')}}
/* ---------- مشاركة سريعة: واتساب / فيسبوك / تليجرام / مشاركة بالصورة (موبايل) ---------- */
const prodLink=p=>{const u=new URL(location.href);u.searchParams.delete('admin');u.hash='item='+encodeURIComponent(p.id);return u.href};
const copyText=async s=>{try{await navigator.clipboard.writeText(s);return true}catch(e){try{const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(_){return false}}};
const FB_PAGE='https://www.facebook.com/profile.php?id=61560793678017';
const postTextOf=p=>`📚 متوفر الآن في مكتبة اليسر 3M (العمار الكبرى):\n✨ ${p.name}\n💰 السعر: ${p.price} ج.م\n🛒 اطلبه الآن أونلاين من المتجر:\n${prodLink(p)}`+(vidUrl(p)?`\n🎬 شاهد الكتاب فيديو:\n${vidUrl(p)}`:'');
/* تحويل أي صورة (data:image أو مسار نسبي assets/... أو رابط يسمح بـ CORS) إلى Blob بصيغة PNG عبر canvas */
const imgToBlob=src=>new Promise((ok,no)=>{const im=new Image();if(/^https?:/i.test(src)&&new URL(src,location.href).origin!==location.origin)im.crossOrigin='anonymous';
 im.onload=()=>{try{const s=Math.min(1,1200/Math.max(im.naturalWidth||1,1)),w=Math.max(1,Math.round((im.naturalWidth||200)*s)),h=Math.max(1,Math.round((im.naturalHeight||200)*s)),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);c.toBlob(b=>b?ok(b):no(new Error('toBlob failed')),'image/png')}catch(e){no(e)}};
 im.onerror=()=>no(new Error('image load failed'));im.src=src});
/* بطاقة المشاركة: صورة الكتاب + اسمه + السعر (والخصم إن وجد) + هوية المكتبة، تُرسم على canvas بمقاس 1080×1350 */
const loadImg=src=>new Promise((ok,no)=>{const im=new Image();if(/^https?:/i.test(src)&&new URL(src,location.href).origin!==location.origin)im.crossOrigin='anonymous';im.onload=()=>ok(im);im.onerror=()=>no(new Error('image load failed'));im.src=src});
const shareCardBlob=async p=>{try{await document.fonts.ready}catch(e){}
 const W=1080,HB=1800,big=document.createElement('canvas');big.width=W;big.height=HB;const x=big.getContext('2d'),ff=getComputedStyle(document.body).fontFamily||'sans-serif';
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 /* خلفية البطاقة بلون غلاف الكتاب: نأخذ اللون السائد من الصورة ونُغمّقه ليبقى النص الأبيض واضحاً (وإلا الكحلي الافتراضي) */
 let im=null;const src=prodImg(p);if(src&&src!==PH){try{im=await loadImg(src)}catch(e){im=null}}
 let c1='#0f172a',c2='#1e3a8a';
 if(im&&LS('ay_cardbg','tint')!=='navy'){try{const s=document.createElement('canvas');s.width=s.height=24;const sx=s.getContext('2d');sx.drawImage(im,0,0,24,24);const d=sx.getImageData(0,0,24,24).data;let R=0,G=0,B2=0,Wt=0;
  for(let i=0;i<d.length;i+=4){const r=d[i],g2=d[i+1],b=d[i+2],mx=Math.max(r,g2,b),mn=Math.min(r,g2,b),l=(mx+mn)/510,sat=mx===mn?0:(mx-mn)/(255-Math.abs(mx+mn-255)),w=sat*(1-Math.abs(l-.5)*1.4);if(w>0.05){R+=r*w;G+=g2*w;B2+=b*w;Wt+=w}}
  if(Wt>2){R/=Wt;G/=Wt;B2/=Wt;const mx=Math.max(R,G,B2),mn=Math.min(R,G,B2),dl=mx-mn;let h=0;if(dl){if(mx===R)h=((G-B2)/dl)%6;else if(mx===G)h=(B2-R)/dl+2;else h=(R-G)/dl+4;h=Math.round(h*60);if(h<0)h+=360}
   const sat=Math.max(38,Math.min(62,Math.round(dl/Math.max(mx,1)*100*.8)));c1='hsl('+h+','+sat+'%,13%)';c2='hsl('+h+','+sat+'%,27%)'}}catch(e){}}
 const g=x.createLinearGradient(0,0,W,1500);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,W,HB);x.fillStyle='#d4a017';x.fillRect(0,0,W,12);
 x.direction='rtl';x.textAlign='center';
 /* الشعار: من هيدر الصفحة إن كان محمّلاً، وإلا من assets (logo ثم logo-512 ثم logo-192)، وإلا اسم المكتبة كنص — حتى لا تخلو البطاقة من الهوية */
 let lg=null;const same=s=>{try{return !s||s.startsWith('data:')||new URL(s,location.href).origin===location.origin}catch(e){return false}},hl=document.querySelector('header img.logo');
 if(hl&&hl.complete&&hl.naturalWidth>0&&same(hl.currentSrc||hl.src))lg=hl;
 if(!lg){for(const s of ['assets/logo.png','assets/logo-512.png','assets/logo-192.png']){try{lg=await loadImg(s);break}catch(e){}}}
 if(lg){const k=Math.min(300/lg.naturalWidth,110/lg.naturalHeight),lw=Math.round(lg.naturalWidth*k),lh=Math.round(lg.naturalHeight*k);rr((W-lw-48)/2,34,lw+48,lh+28,18);x.fillStyle='#fff';x.fill();x.drawImage(lg,(W-lw)/2,48,lw,lh)}
 else{console.warn('share card: logo not found');rr((W-520)/2,34,520,104,18);x.fillStyle='#fff';x.fill();x.fillStyle='#1e3a8a';x.font='900 54px '+ff;x.fillText('مكتبة اليسر 3M',W/2,108)}
 /* إطار الصورة يتكيّف مع مقاس الصورة (بحافة بيضاء رفيعة) فلا تبقى فراغات بيضاء حولها */
 
 const B=14,maxW=900,maxH=720,minH=480;let pw=maxW,ph=620;
 if(im){const r=im.naturalWidth/im.naturalHeight;ph=Math.round((maxW-2*B)/r)+2*B;if(ph>maxH){ph=maxH;pw=Math.round((maxH-2*B)*r)+2*B}if(ph<minH)ph=minH}
 const px=Math.round((W-pw)/2),py=170;rr(px,py,pw,ph,36);x.fillStyle='#fff';x.fill();
 if(im){const iw=pw-2*B,ih=ph-2*B,s=Math.max(iw/im.naturalWidth,ih/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;x.save();rr(px+B,py+B,iw,ih,26);x.clip();x.drawImage(im,px+B+(iw-w)/2,py+B+(ih-h)/2,w,h);x.restore()}
 else{x.font='260px '+ff;x.fillStyle='#1e3a8a';x.fillText('📚',W/2,py+ph/2+90)}
 const d=pct(p);if(d){rr(px+26,py+26,210,84,42);x.fillStyle='#E30613';x.fill();x.fillStyle='#fff';x.font='800 46px '+ff;x.fillText('وفر '+d+'%',px+131,py+84)}
 x.fillStyle='#fff';x.font='800 58px '+ff;const words=String(p.name).split(/\s+/),lines=[];let cur='';words.forEach(w=>{const tst=cur?cur+' '+w:w;if(x.measureText(tst).width>900&&cur){lines.push(cur);cur=w}else cur=tst});if(cur)lines.push(cur);
 if(lines.length>2){lines.length=2;lines[1]=lines[1].replace(/\s*\S*$/,'')+'…'}
 const ny=py+ph+84;lines.forEach((l,i)=>x.fillText(l,W/2,ny+i*72));
 let cy=ny+(lines.length-1)*72,priceTop;
 if(+p.oldPrice>+p.price){cy+=84;x.font='600 44px '+ff;x.fillStyle='#cbd5e1';const t0='بدلاً من '+p.oldPrice+' ج.م',tw=x.measureText(t0).width;x.fillText(t0,W/2,cy);x.fillRect(W/2-tw/2,cy-17,tw,3);priceTop=cy+42}else priceTop=cy+56;
 rr(W/2-300,priceTop,600,140,70);x.fillStyle='#d4a017';x.fill();x.fillStyle='#0f172a';x.font='900 96px '+ff;x.fillText(p.price+' ج.م',W/2,priceTop+100);
 const fy=priceTop+140+92;x.fillStyle='#e2e8f0';x.font='700 36px '+ff;x.fillText('اطلبه الآن أونلاين — مكتبة اليسر 3M • العمار الكبرى',W/2,fy);x.font='600 32px '+ff;x.fillStyle='#fbbf24';x.fillText('📞 01201286516  •  💬 01119239452',W/2,fy+50);
 const H=fy+50+44,out=document.createElement('canvas');out.width=W;out.height=H;out.getContext('2d').drawImage(big,0,0,W,H,0,0,W,H);
 return new Promise((ok,no)=>out.toBlob(b=>b?ok(b):no(new Error('toBlob failed')),'image/png'))};
/* مفتاح التبديل: خلفية البطاقة بلون الغلاف (افتراضي) أو كحلية ثابتة؛ يُحفظ في المتصفح */
const cardBgToggle=()=>`<label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px;font-weight:700;cursor:pointer"><input type="checkbox" ${LS('ay_cardbg','tint')==='navy'?'':'checked'} onchange="setCardBg(this.checked)"> 🎨 خلفية بطاقة الصورة بلون الغلاف <small style="color:var(--m);font-weight:600">(بدونها: كحلي ثابت)</small></label>`;
const setCardBg=on=>{sv('ay_cardbg',on?'tint':'navy');document.querySelectorAll('.cbgt input').forEach(i=>i.checked=on);toast(on?'🎨 خلفية البطاقة بلون الغلاف':'🎨 خلفية البطاقة كحلية ثابتة',2200)};
const getShareBlob=p=>shareCardBlob(p).catch(()=>imgToBlob(prodImg(p)));
/* نسخ صورة الصنف + نص المنشور إلى الحافظة ليُلصق (Ctrl+V) في فيسبوك أو واتساب */
const copyProdImage=async(id,blob0)=>{const p=prods.find(x=>x.id===id);if(!p)return false;const postText=postTextOf(p);
 try{const blob=blob0||await getShareBlob(p);if(!window.ClipboardItem||!navigator.clipboard||!navigator.clipboard.write)throw new Error('ClipboardItem unsupported');
  try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob,'text/plain':new Blob([postText],{type:'text/plain'})})])}
  catch(e){await navigator.clipboard.write([new ClipboardItem({'image/png':blob})])}
  toast('✅ تم نسخ الصورة! افتح فيسبوك أو واتساب واضغط لصق (Ctrl+V)',4000);return true}
 catch(e){console.warn('copyProdImage',e);const ok=await copyText(postText);toast(ok?'تعذّر نسخ الصورة في هذا المتصفح — تم نسخ نص المنشور فقط':'تعذّر نسخ الصورة',3500);return false}};
/* تحميل صورة الصنف كملف PNG لرفعها يدوياً في فيسبوك (زر «صورة/فيديو») */
const downloadProdImage=async id=>{const p=prods.find(x=>x.id===id);if(!p)return;try{const b=await getShareBlob(p),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='maktabat-alyusr-'+String(p.name).replace(/[^\w\u0600-\u06FF]+/g,'-').slice(0,40)+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('⬇ تم تحميل صورة الكتاب — ارفعها بزر «صورة/فيديو» في فيسبوك',4500)}catch(e){toast('تعذّر تحميل الصورة')}};
const socialShare=async(id,platform)=>{const p=prods.find(x=>x.id===id);if(!p)return;const link=prodLink(p),postText=postTextOf(p);
 if(platform==='wa'){window.open('https://wa.me/?text='+encodeURIComponent(postText),'_blank','noopener');return}
 if(platform==='tg'){window.open('https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent(postText),'_blank','noopener');return}
 if(platform==='fbvideo'){const v=vidUrl(p);if(!v)return toast('لا يوجد رابط فيديو لهذا الصنف');
  const ok=await copyText(`🎬 ${p.name} — ${p.price} ج.م\n🛒 اطلبه من مكتبة اليسر 3M أونلاين:\n${link}`);window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(v),'_blank','noopener');
  toast(ok?'✅ تم نسخ التعليق — الصقه في المنشور (فيسبوك يعرض الفيديو تلقائياً)':'افتح نافذة فيسبوك وأضف تعليقك (تعذّر النسخ التلقائي)',4500);return}
 if(platform==='fbpage'){const ok=await copyProdImage(id);window.open(FB_PAGE,'_blank','noopener');/* صفحة المكتبة: اضغط «بم تفكر؟» ثم Ctrl+V لتظهر صورة الكتاب في المنشور */
  if(ok)toast('✅ تم نسخ الصورة والمنشور! في صفحتك اضغط داخل «بم تفكر؟» ثم Ctrl+V',5000);return}
 if(platform==='fb'){/* النسخ أولاً (والصفحة ما زالت في المقدمة)، ثم فتح صفحة فيسبوك */
  const ok=await copyProdImage(id);window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link),'_blank','noopener');/* تفتح نافذة «إنشاء منشور» مباشرة */
  if(ok)toast('✅ تم نسخ الصورة والمنشور! اضغط لصق (Ctrl+V) داخل نافذة المنشور',4500);return}
 if(platform==='native'){let blob=null,file=null;try{blob=await getShareBlob(p);file=new File([blob],'product.png',{type:'image/png'})}catch(e){}
  if(file&&navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:p.name,text:postText})}catch(e){if(e&&e.name!=='AbortError')toast('تعذرت المشاركة')}return}
  if(file){await copyProdImage(id,blob);return}/* المتصفح لا يدعم إرسال الملفات: نسخ الصورة تلقائياً */
  if(navigator.share){try{await navigator.share({title:p.name,text:postText,url:link})}catch(e){if(e&&e.name!=='AbortError')toast('تعذرت المشاركة')}return}
  window.open('https://wa.me/?text='+encodeURIComponent(postText),'_blank','noopener');toast('المشاركة بالصورة متاحة على الموبايل فقط — فتحنا واتساب')}};
/* زر 🔗 على البطاقة وفي المعاينة: يفتح نافذة اختيار المنصة (واتساب/فيسبوك/تليجرام/نسخ الصورة/مشاركة بالصورة) بدل مشاركة الرابط فقط */
function share(id){const p=prods.find(x=>x.id===id);if(!p)return;
 if(!el('shm')){const d=document.createElement('div');d.className='ov';d.id='shm';d.setAttribute('onclick',"if(event.target===this)closeM('shm')");d.innerHTML='<div class="md" style="max-width:420px"><button class="x" onclick="closeM(\'shm\')" aria-label="إغلاق">✕</button><h2>🔗 مشاركة الصنف</h2><div id="shb"></div></div>';document.body.appendChild(d)}
 const B=(c,fn,txt,w)=>`<button type="button" class="btn sm ${c.startsWith('#')?'':c}" style="flex:1 1 ${w||'45%'};${c.startsWith('#')?`background:${c};color:#fff`:''}" onclick="closeM('shm');${fn}">${txt}</button>`;
 el('shb').innerHTML=`<div style="display:flex;gap:10px;align-items:center;margin:8px 0 12px"><img src="${esc(prodImg(p))}" alt="" style="width:64px;height:64px;object-fit:contain;border-radius:10px;background:#fff;border:1px solid var(--l)" onerror="this.style.display='none'"><div><b>${esc(p.name)}</b><div style="color:var(--r);font-weight:800">${p.price} ج.م</div></div></div><div style="display:flex;flex-wrap:wrap;gap:8px">`
  +B('#25D366',`socialShare('${p.id}','wa')`,'🟢 واتساب')+B('#1e40af',`socialShare('${p.id}','fbpage')`,'🔵 فيسبوك (بصورة الكتاب)')+B('#229ED9',`socialShare('${p.id}','tg')`,'✈️ تليجرام')
  +B('gray',`copyProdImage('${p.id}')`,'📋 نسخ الصورة (Ctrl+V)')+(navigator.share?B('gray',`socialShare('${p.id}','native')`,'📲 مشاركة بالصورة'):'')
  +(vidUrl(p)?B('#7c3aed',`socialShare('${p.id}','fbvideo')`,'🎬 مشاركة الفيديو على فيسبوك','100%'):'')+B('gray',`downloadProdImage('${p.id}')`,'⬇ تحميل الصورة')+B('gray',`socialShare('${p.id}','fb')`,'🔵 فيسبوك (منشور برابط فقط)')+B('gray',`copyText(prodLink(prods.find(x=>x.id==='${p.id}'))).then(o=>toast(o?'✅ تم نسخ رابط الصنف':'تعذّر النسخ'))`,'🔗 نسخ الرابط فقط')+'</div><div class="cbgt">'+cardBgToggle()+'</div><small style="display:block;margin-top:10px;color:var(--m)">فيسبوك (بصورة الكتاب): تُنسخ الصورة والنص وتُفتح صفحتنا — اضغط «بم تفكر؟» ثم Ctrl+V. أو حمّل الصورة وارفعها بزر «صورة/فيديو». خيار «منشور برابط فقط» يعرض بطاقة الموقع العامة بدون صورة الكتاب.</small>';
 openM('shm')}
/* ---------- Cart ---------- */
const openCart=()=>{el('bk').classList.add('on');el('dr').classList.add('on')},closeCart=()=>{el('bk').classList.remove('on');el('dr').classList.remove('on')};
function addCart(id){const p=prods.find(x=>x.id===id),i=cart.find(x=>x.id===id);if(!p)return;if(i){if(i.qty>=+p.stock)return toast('وصلت لأقصى كمية متوفرة');i.qty++}else cart.push({id,qty:1});cartUI();toast('✅ تمت الإضافة إلى سلة المشتريات\n'+p.name,2000)}
function qty(id,d){const i=cart.find(x=>x.id===id);if(!i)return;const p=prods.find(x=>x.id===id);if(d>0&&p&&i.qty>=+p.stock)return toast('وصلت لأقصى كمية متوفرة');i.qty+=d;if(i.qty<=0)cart=cart.filter(x=>x.id!==id);cartUI()}
function lines(){return cart.map(i=>({...i,p:prods.find(x=>x.id===i.id)})).filter(i=>i.p)}
function totals(){const L=lines(),sub=L.reduce((s,i)=>s+i.p.price*i.qty,0),free=+S.freeShipLimit||1000,zone=el('dz').value,fee=zone==='local'?+S.shipLocal:zone==='villages'?+S.shipVillages:0,ship=!L.length||sub>=free?0:fee,d=Math.round(sub*dsc/100);return{L,sub,free,ship,d,total:sub-d+ship,saved:L.reduce((s,i)=>s+Math.max(0,(+i.p.oldPrice||0)-i.p.price)*i.qty,0)+d}}
function cartUI(){const t=totals();sv('ay_cart',cart);el('bc').textContent=el('cc').textContent=t.L.reduce((s,i)=>s+i.qty,0);
 el('ci').innerHTML=t.L.length?t.L.map(i=>`<div class="ci"><div>${esc(i.p.name)}<small>${i.p.price*i.qty} ج.م</small></div><div class="q"><button onclick="qty('${i.id}',-1)" aria-label="إنقاص">−</button><b>${i.qty}</b><button onclick="qty('${i.id}',1)" aria-label="زيادة">+</button></div></div>`).join(''):'<p style="text-align:center;color:var(--m);padding:16px;font-size:13px">السلة فارغة — أضف منتجاتك للبدء</p>';
 el('fsb').style.width=Math.min(100,t.sub/t.free*100)+'%';el('fst').textContent=t.sub>=t.free?'🎉 حصلت على شحن مجاني!':`🚚 أضف ${t.free-t.sub} ج.م للحصول على شحن مجاني`;
 el('s1').textContent=t.sub+' ج.م';el('s2').textContent='-'+t.d+' ج.م';el('s3').textContent=t.ship?t.ship+' ج.م':'مجاني';el('s4').textContent=t.total+' ج.م';el('sv').innerHTML=t.saved>0?`<div class="svb">💚 وفّرت ${t.saved} ج.م${t.d?' (تشمل خصم الكوبون)':' من الخصومات'}</div>`:'';render()}
function promo(){const c=el('pc').value.trim().toUpperCase();if(c&&c===String(S.promoCode).toUpperCase()){dsc=+S.promoDiscount||0;toast(`تم تطبيق خصم ${dsc}%`)}else{dsc=0;toast('كود الخصم غير صالح')}cartUI()}
function payNote(){const m=el('pm').value,n=el('pn');const num=m==='فودافون كاش'?S.vodafoneCash:m==='إنستا باي'?S.instaPay:m.includes('نقدي')?null:S.otherWallet;if(num===null){n.style.display='none';return}n.style.display='block';n.textContent=num?`رقم التحويل (${m}): ${num}`:'سنرسل لك رقم التحويل بعد تأكيد الطلب على واتساب.'}
async function checkout(){
 const t=totals();if(!t.L.length)return toast('السلة فارغة');
 const name=el('cn').value.trim(),phone=el('cp').value.trim(),addr=el('ca').value.trim();
 if(!name||!addr)return toast('أدخل الاسم والعنوان');
 if(!/^01[0-25]\d{8}$/.test(phone))return toast('رقم الموبايل غير صحيح');
 if(!db||!functions)return toast('الطلب الآمن غير متاح الآن. حدّث الصفحة أو تواصل مع المكتبة.');
 const idempotencyKey=sessionStorage.getItem('ay_order_attempt')||crypto.randomUUID();
 sessionStorage.setItem('ay_order_attempt',idempotencyKey);
 let order;
 try{
  const call=F.httpsCallable(functions,'createOrder');
  const result=await call({idempotencyKey,customer:{name,phone,address:addr},items:cart.map(i=>({id:i.id,qty:i.qty})),deliveryZone:el('dz').value,payment:el('pm').value,promoCode:el('pc').value.trim()});
  order=result.data;
 }catch(e){console.error('secure createOrder failed',e);return toast(e?.message||'تعذر تأكيد الطلب. لم تُمسح السلة؛ حاول مجددًا.');}
 sessionStorage.removeItem('ay_order_attempt');
 const id=order.orderId,date=order.date,zone=order.zone||'',pay=order.payment||el('pm').value;
 const m=`🧾 *طلب جديد - مكتبة اليسر 3M*\n🔢 ${id}\n📅 ${date}\n\n👤 ${name}\n📞 ${phone}\n📍 ${addr}\n🚚 ${zone}\n💳 ${pay}\n\n🛒 *الأصناف:*\n`+(order.items||[]).map(i=>`• ${i.name} ×${i.qty} = ${i.price*i.qty} ج.م`).join('\n')+(order.discount?`\n\n🎟️ خصم ${order.discount} ج.م`:'')+`\n💰 *الإجمالي: ${order.total} ج.م*`;
 cart=[];dsc=0;closeCart();boot();waOpen(m)
}
async function track(){
 const orderId=el('tq').value.trim().toUpperCase(),phone=el('tp').value.trim(),box=el('tr');
 if(!orderId||!phone)return toast('أدخل رقم الطلب ورقم الهاتف المستخدم عند الطلب.');
 box.textContent='جارٍ البحث…';
 try{
  let result;
  if(db&&functions){result=(await F.httpsCallable(functions,'getOrderStatus')({orderId,phone})).data;}
  else {const localOrder=orders.find(o=>o.orderId===orderId&&o.phone===phone);result=localOrder?{found:true,orderId:localOrder.orderId,date:localOrder.date,status:localOrder.status||'جديد',total:localOrder.total}:{found:false};}
  box.innerHTML=result.found?`<div style="background:var(--bg);border-radius:10px;padding:12px;margin-bottom:8px"><div style="display:flex;justify-content:space-between"><b>${esc(result.orderId)}</b><span class="bdg" style="background:var(--b);color:#fff">${esc(result.status||'جديد')}</span></div><small style="color:var(--m)">${esc(result.date||'')} • الإجمالي ${esc(result.total)} ج.م</small></div>`:'<p style="color:var(--r);font-weight:700;font-size:13px">لم نجد طلبًا مطابقًا. تحقق من رقم الطلب والهاتف.</p>';
 }catch(e){console.error('order tracking failed',e);box.textContent='تعذر تتبع الطلب الآن. حاول مرة أخرى لاحقًا.';}
}
function printCost(){const pages=Math.max(1,+el('pPages').value||1),copies=Math.max(1,+el('p4').value||1),key=el('p1').value==='ألوان'?(el('p2').value==='وجهين'?'cl2':'cl1'):(el('p2').value==='وجهين'?'bw2':'bw1'),unit=+(S.printPrices?.[key]??({bw1:1,bw2:1.5,cl1:3,cl2:4}[key])),bind=el('p3').value==='تغليف سلك'?+(S.printPrices?.wire??15):el('p3').value==='تغليف حراري'?+(S.printPrices?.thermal??10):0,total=Math.round((pages*copies*unit+bind*copies)*100)/100;el('printTotal').textContent=`التكلفة التقديرية: ${total.toFixed(2).replace(/\.00$/,'')} ج.م`;return total}
 function sendPrint(){const g=i=>el(i).value,total=printCost();waOpen(`🖨️ *طلب طباعة - مكتبة اليسر 3M*\n• النوع: ${g('p1')}\n• الوجه: ${g('p2')}\n• التغليف: ${g('p3')}\n• الصفحات: ${g('pPages')}\n• النسخ: ${g('p4')}\n• التكلفة التقديرية: ${total} ج.م\n${g('p5')?'• ملاحظات: '+g('p5')+'\n':''}\nسأرسل الملف الآن.`);closeM('prt')}

/* ---------- Admin ---------- */
function lgMsg(t,ok){const m=el('lgm');m.textContent=t||'';m.style.display=t?'block':'none';m.style.background=ok?'#e8f7ee':'#fdecec';m.style.color=ok?'#0b7a3b':'#b3121f'}
function enterAdmin(u,silent){isAdmin=true;el('lg').style.display='none';el('ad').style.display='block';lgMsg('');
 if(!ordSub&&db){ordSub=true;F.onSnapshot(F.collection(db,'orders'),sn=>{setL(orders,sn.docs.map(d=>d.data()));adminRender()},()=>toast('تعذر تحميل الطلبات؛ تحقق من قواعد Firestore.'))}
 fillS();watchAdminInbox();initStats();boot();if(!silent){closeM('adm');toast('✅ تم تسجيل الدخول: '+u.email)}}
async function login(){
 if(!auth||!db)return lgMsg('⚠️ تعذر الاتصال بـ Firebase. حدّث الصفحة وتأكد من الإنترنت ثم أعد المحاولة.');
 const b=el('gbtn');b.disabled=true;lgMsg('');
 try{const pr=new F.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});const u=(await F.signInWithPopup(auth,pr)).user;
  if(!isOwner(u)){const em=u.email||'غير معروف';await F.signOut(auth);lgMsg('⛔ تم رفض الدخول: الحساب ('+em+') غير مصرّح له بالدخول إلى لوحة التحكم. الدخول مسموح فقط للمسؤول المعتمد.');toast('⛔ تم رفض الدخول\nهذا البريد غير مصرّح له: '+em,5000);return}
  enterAdmin(u)}
 catch(e){console.error('google sign-in failed',e);const c=e&&e.code;lgMsg(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request'?'تم إغلاق نافذة تسجيل الدخول قبل الإكمال.':c==='auth/popup-blocked'?'المتصفح منع النافذة المنبثقة. اسمح بالنوافذ المنبثقة ثم أعد المحاولة.':c==='auth/unauthorized-domain'?'هذا النطاق غير مضاف في Firebase ← Authentication ← Settings ← Authorized domains.':'تعذر تسجيل الدخول: '+((e&&e.message)||c||''))}
 finally{b.disabled=false}}
async function logout(){try{if(auth)await F.signOut(auth);location.reload()}catch(e){console.error(e);toast('تعذر تسجيل الخروج.');}}
function tab(b,id){document.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.querySelectorAll('.tp').forEach(x=>x.style.display='none');el(id).style.display='block'}
function productUI(){if(!el('pt'))return;const cat=el('prodCatFilter');if(!cat)return;const prev=cat.value;cat.innerHTML='<option value="">كل الأقسام</option>'+cats.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');cat.value=prev;const q=nz(el('prodSearch')?.value||''),cid=cat.value,low=el('prodStockFilter')?.value==='low';const list=prods.filter(p=>{const b=brands.find(x=>x.id===p.brand);return(!q||nz([p.name,b?.name,p.grade,p.sub].join(' ')).includes(q))&&(!cid||categoryMatch(p,cid))&&(!low||+p.stock<3)});el('pt').innerHTML=list.map(p=>`<tr><td>${esc(p.name)}</td><td>${esc((cats.find(c=>c.id===p.category)||{}).name||p.category||'')}</td><td><input class="fi" style="width:90px" type="number" min="0" step="0.01" value="${+p.price||0}" onchange="quickProductSave('${esc(p.id)}','price',this.value)"></td><td><input class="fi" style="width:75px" type="number" min="0" value="${+p.stock||0}" onchange="quickProductSave('${esc(p.id)}','stock',this.value)"></td><td><button class="btn blue sm" onclick="editP('${esc(p.id)}')">تعديل</button> <button class="btn red sm" onclick="delP('${esc(p.id)}')">حذف</button></td></tr>`).join('')||'<tr><td colspan="5">لا توجد أصناف مطابقة</td></tr>'}
const quickProductSave=(id,key,value)=>guard(async()=>{const p=prods.find(x=>x.id===id),n=Number(value);if(!p||!Number.isFinite(n)||n<0)return toast('أدخل قيمة صحيحة');await upsert('products',prods,{...p,[key]:n});toast('✅ تم الحفظ فورًا')});
/* 🧹 حذف المكرر: (1) نفس الاسم تماماً داخل نفس القسم والفرع والصف ودار النشر، (2) تشابه ذكي: نفس القسم + الفرع + الصف + دار النشر + السعر + الكلمات الأساسية للمادة. يُحتفظ بالنسخة التي لها صورة ثم الأحدث */
const DD_STOP=new Set('كتاب كتب كراسه ملزمه شرح مراجعه نسخه جديد طبعه للصف صف اول ثاني ثالث رابع خامس سادس ابتدايي ابتدائي اعدادي ثانوي ترم للمرحله مرحله و في من'.split(' '));
const ddTokens=n=>[...new Set(nz(n).replace(/[^\u0600-\u06FFa-z0-9\s]/g,' ').split(/\s+/).map(w=>w.replace(/^ال(?=\S)/,'')).filter(w=>w.length>1&&!DD_STOP.has(w)))].sort();
const ddTs=p=>{const v=p.updatedAt||p.createdAt;if(v&&typeof v.toMillis==='function')return v.toMillis();if(v&&v.seconds)return v.seconds*1000;if(+v)return +v;const m=String(p.id||'').match(/(\d{10,13})/);return m?+m[1]:0};
const ddBest=a=>[...a].sort((x,y)=>((y.image?1:0)-(x.image?1:0))||(ddTs(y)-ddTs(x)));
const ddFind=()=>{const del=new Set(),why={};
 const g1=new Map();prods.forEach(p=>{const k=[nz(p.name),p.category||'',subKey(p.sub),subKey(p.grade),p.brand||''].join('|');if(!g1.has(k))g1.set(k,[]);g1.get(k).push(p)});
 g1.forEach(a=>{if(a.length>1)ddBest(a).slice(1).forEach(x=>{del.add(x.id);why[x.id]='نفس الاسم في نفس القسم والصف والدار'})});
 const g2=new Map();prods.filter(p=>!del.has(p.id)).forEach(p=>{const tk=ddTokens(p.name);if(!tk.length)return;const k=[p.category||'',subKey(p.sub),subKey(p.grade),p.brand||'',+p.price||0,tk.join(' ')].join('|');if(!g2.has(k))g2.set(k,[]);g2.get(k).push(p)});
 g2.forEach(a=>{if(a.length>1)ddBest(a).slice(1).forEach(x=>{del.add(x.id);why[x.id]='تشابه (القسم + الصف + الدار + السعر + الكلمات الأساسية)'})});
 return{ids:[...del],why}};
async function dedupeProducts(){await guard(async()=>{const{ids,why}=ddFind();if(!ids.length)return toast('لا توجد أصناف مكررة');
 const sample=ids.slice(0,6).map(id=>{const p=prods.find(x=>x.id===id);return '• '+(p?p.name:id)}).join('\n');
 if(!confirm(`سيتم حذف ${ids.length} نسخة مكررة (نفس الاسم أو متشابهة جدًا) مع الإبقاء على النسخة التي لها صورة أو الأحدث.\n\n${sample}${ids.length>6?'\n…':''}\n\nالمتابعة؟`))return;
 if(db){needEdit();for(let i=0;i<ids.length;i+=400){const b=F.writeBatch(db);ids.slice(i,i+400).forEach(id=>b.delete(F.doc(db,'products',id)));await b.commit()}}else{setL(prods,prods.filter(p=>!ids.includes(p.id)));saveLocal();boot()}toast('✅ تم حذف '+ids.length+' نسخة مكررة')})}
async function submitRequest(){const item=el('reqItem').value.trim(),phone=el('reqPhone').value.trim();if(!item)return toast('اكتب اسم الكتاب أو الأداة');if(!/^01[0-25]\d{8}$/.test(phone))return toast('أدخل رقم واتساب مصري صحيح');try{if(!db)throw Error('no db');await F.addDoc(F.collection(db,'special_requests'),{item,phone,createdAt:F.serverTimestamp(),status:'new'});closeM('reqm');toast('✅ وصل طلبك الخاص، سنتواصل معك قريبًا')}catch(e){console.error(e);toast('تعذر إرسال الطلب الآن؛ تحقق من Firebase')}}
const CAIRO_H=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour:'numeric',hour12:false});
const cairoHour=(d=new Date())=>{const h=parseInt(CAIRO_H.format(d),10);return Number.isFinite(h)?h%24:0};
const isOpenNow=d=>{const h=cairoHour(d);return h>=9&&h<23};
function updateOpenStatus(){const o=isOpenNow(),x=el('openStatus');if(x){x.textContent=o?'🟢 مفتوح الآن':'🔴 مغلق الآن (نستقبل طلباتك أونلاين)';x.style.background=o?'#12a150':'#6b7280'}}updateOpenStatus();setInterval(updateOpenStatus,30000);
let statsSub=false,statsTimer=null;const statsVisitorId=()=>{let id=LS('ay_stats_visitor','');if(!id){id='v_'+(crypto.randomUUID?crypto.randomUUID():Date.now()+'_'+Math.random().toString(36).slice(2));sv('ay_stats_visitor',id)}return id};const cairoDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());function paintStats(d){if(!d||typeof d!=='object')return;const total=Math.max(0,+d.totalVisits||0),online=Math.max(0,+d.onlineNow||+d.currentVisitors||0),text=`👥 إجمالي الزيارات: ${total.toLocaleString('ar-EG')} | المتواجدون الآن: ${online.toLocaleString('ar-EG')}`;if(el('siteStats'))el('siteStats').textContent=text;if(el('statsAdmin'))el('statsAdmin').textContent=text}let statsMode='direct',statsRec=false;
async function directStats(record){const sd=F.doc(db,'site_stats','visitors'),me=F.doc(db,'site_stats','online_'+statsVisitorId());
 if(record){await F.setDoc(sd,{views:F.increment(1),updatedAt:F.serverTimestamp()},{merge:true});statsRec=true}
 if(!document.hidden)await F.setDoc(me,{kind:'presence',lastSeen:F.serverTimestamp()},{merge:true});
 const g=await F.getDoc(sd),on=await F.getDocs(F.query(F.collection(db,'site_stats'),F.where('lastSeen','>',F.Timestamp.fromMillis(Date.now()-150000))));
 paintStats({totalVisits:g.exists()?(+g.data().views||0):0,onlineNow:Math.max(1,on.size)})}
async function refreshStats(record=false){if(!db)return;statsRec=false;
 if(statsMode==='direct'){try{await directStats(record);return}catch(e){console.warn('site_stats/visitors unavailable; trying callable',e);statsMode='fn'}}
 if(functions){try{const res=await F.httpsCallable(functions,'getPublicStoreStats')(record&&!statsRec?{recordVisit:true,visitorId:statsVisitorId(),day:cairoDay()}:{recordVisit:false});paintStats(res.data);return}catch(e){console.warn('getPublicStoreStats unavailable',e)}}
 const t='👥 الإحصاءات غير متاحة مؤقتًا';if(el('siteStats'))el('siteStats').textContent=t;if(el('statsAdmin'))el('statsAdmin').textContent=t}
async function initStats(){if(!db||statsSub)return;statsSub=true;const daily='ay_stats_recorded_'+cairoDay(),record=!sessionStorage.getItem(daily);await refreshStats(record);if(record)sessionStorage.setItem(daily,'1');if(!statsTimer)statsTimer=setInterval(()=>refreshStats(false),30000);window.addEventListener('pagehide',()=>{if(statsMode==='direct'&&db)F.deleteDoc(F.doc(db,'site_stats','online_'+statsVisitorId())).catch(()=>{})})}
let inboxStarted=false,inboxData=[];function replyWA(kind,id){const x=inboxData.find(y=>y.kind===kind&&y.id===id);if(!x)return;const ph=String(x.phone||'').replace(/\D/g,'').replace(/^0/,'20'),what=x.kind==='request'?x.item:x.productName,hi=x.name?'مرحباً '+x.name+'، ':'مرحباً، ',msg=x.kind==='request'?`${hi}بخصوص طلبك الخاص: ${what} — مكتبة اليسر 3M`:`${hi}الصنف الذي طلبت التنبيه عنه (${what}) أصبح متوفراً الآن في مكتبة اليسر 3M`;window.open('https://wa.me/'+ph+'?text='+encodeURIComponent(msg),'_blank','noopener')}function watchAdminInbox(){if(!db||inboxStarted)return;inboxStarted=true;let data=[];const draw=()=>{const b=el('arTable');if(!b)return;b.innerHTML=[...data].sort((a,c)=>((c.createdAt&&c.createdAt.seconds)||0)-((a.createdAt&&a.createdAt.seconds)||0)).map(x=>`<tr><td>${x.kind==='request'?'📝 طلب خاص: '+esc(x.item):'🔔 تنبيه: '+esc(x.productName)}</td><td>${esc(x.name||'')}<br>${esc(x.phone||'')}</td><td>${x.createdAt?.toDate?x.createdAt.toDate().toLocaleString('ar-EG'):''}</td><td><button class="btn wa sm" onclick="replyWA('${esc(x.kind)}','${esc(x.id)}')">رد واتساب</button></td></tr>`).join('')||'<tr><td colspan="4">لا توجد طلبات أو تنبيهات</td></tr>'};[['stock_alerts','alert'],['special_requests','request']].forEach(([c,k])=>F.onSnapshot(F.collection(db,c),sn=>{data=data.filter(x=>x.kind!==k).concat(sn.docs.map(d=>({id:d.id,...d.data(),kind:k})));inboxData=data;draw()},e=>console.warn('inbox permission',e)))}
let BD={id:'',items:[]};
function bdUI(){if(!el('bdp'))return;const q=nz(el('bdq').value),v=el('bdp').value;el('bdp').innerHTML=prods.filter(p=>!q||nz(p.name).includes(q)).slice(0,60).map(p=>`<option value="${esc(p.id)}">${esc(p.name)} — ${p.price} ج.م</option>`).join('');if(v)el('bdp').value=v;
 el('bdi').innerHTML=BD.items.map((i,k)=>{const p=prods.find(x=>x.id===i.id);return`<div class="ci"><div>${esc(p?p.name:'(صنف محذوف)')}<small>${p?p.price*i.qty:0} ج.م</small></div><div class="q"><button onclick="bdQty(${k},-1)">−</button><b>${i.qty}</b><button onclick="bdQty(${k},1)">+</button><button onclick="bdRm(${k})" style="color:var(--r)">✕</button></div></div>`}).join('')||'<small style="color:var(--m)">لم تُضف أصناف بعد</small>';
 el('bdt').innerHTML=bundles.map(b=>`<tr><td><b>${esc(b.name)}</b></td><td>${(b.items||[]).length}</td><td>${bdTotal(b)} ج.م</td><td><button class="btn blue sm" onclick="bdEdit('${esc(b.id)}')">تعديل</button> <button class="btn red sm" onclick="bdDel('${esc(b.id)}')">حذف</button></td></tr>`).join('')||'<tr><td colspan="4">لا توجد حزم بعد</td></tr>'}
function bdAdd(){const id=el('bdp').value;if(!id)return toast('اختر صنفاً');const i=BD.items.find(x=>x.id===id);i?i.qty++:BD.items.push({id,qty:1});bdUI()}
const bdQty=(k,d)=>{BD.items[k].qty=Math.max(1,BD.items[k].qty+d);bdUI()},bdRm=k=>{BD.items.splice(k,1);bdUI()};
function bdReset(){BD={id:'',items:[]};['bdn','bdd','bdq'].forEach(i=>el(i).value='');bdUI()}
function bdEdit(id){const b=bundles.find(x=>x.id===id);if(!b)return;BD={id:b.id,items:(b.items||[]).map(i=>({...i}))};el('bdn').value=b.name||'';el('bdd').value=b.desc||'';bdUI()}
const bdSave=()=>guard(async()=>{const name=el('bdn').value.trim();if(!name)return toast('اكتب اسم الحزمة');if(!BD.items.length)return toast('أضف صنفاً واحداً على الأقل');await upsert('bundles',bundles,{id:BD.id||'bd_'+Date.now(),name,desc:el('bdd').value.trim(),items:BD.items.map(i=>({id:i.id,qty:i.qty})),order:bundles.length+1});bdReset();toast('✅ تم حفظ الحزمة')});
const bdDel=id=>confirm('حذف الحزمة؟')&&guard(()=>remove('bundles',bundles,id));
function adminRender(){bdUI();bnUI();brandsUI();catsUI();productUI();thumbs();el('sa1').textContent=orders.reduce((s,o)=>s+(+o.total||0),0)+' ج.م';el('sa2').textContent=prods.length;el('sa3').textContent=prods.filter(p=>+p.stock<3).length;
 el('ot').innerHTML=orders.map(o=>`<tr><td><b>${esc(o.orderId)}</b><br>${esc(o.date)}</td><td>${esc(o.name)}<br><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a><br>${esc(o.address)}<br>${esc(o.payment)}</td><td>${(o.items||[]).map(i=>esc(i.name)+' ×'+i.qty).join('<br>')}<br><b>${o.total} ج.م</b></td><td><select class="fi" onchange="setSt('${esc(o.orderId)}',this.value)">${['جديد','جاري التجهيز','تم التسليم','ملغي'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></td><td><button class="btn blue sm" onclick="inv('${esc(o.orderId)}')">فاتورة</button> <button class="btn red sm" onclick="delO('${esc(o.orderId)}')">حذف</button></td></tr>`).join('');
  const pv=el('pc1').value;el('pc1').innerHTML=cats.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');if(pv&&cats.some(c=>c.id===pv))el('pc1').value=pv}
function brandsUI(){const v=el('pb1').value;el('bt').innerHTML=brands.map(b=>`<tr><td>${esc(b.name)}</td><td>${prods.filter(p=>p.brand===b.id).length}</td><td><button class="btn blue sm" onclick="editB('${esc(b.id)}')">تعديل</button> <button class="btn red sm" onclick="delB('${esc(b.id)}')">حذف</button></td></tr>`).join('');el('pb1').innerHTML='<option value="">بدون دار/علامة</option>'+brands.map(b=>`<option value="${esc(b.id)}">${esc(b.name)}</option>`).join('');el('pb1').value=v}
const saveB=()=>guard(async()=>{const n=el('bn').value.trim();if(!n)return toast('أدخل الاسم');await upsert('brands',brands,{id:el('bid').value||'b_'+Date.now(),name:n,img:el('bi').value.trim()||bI});['bid','bn','bi'].forEach(i=>el(i).value='');bI='';brPv();toast('تم الحفظ')});
const editB=id=>{const b=brands.find(x=>x.id===id);el('bid').value=b.id;el('bn').value=b.name;bI=(b.img||'').startsWith('data:')?b.img:'';el('bi').value=bI?'':(b.img||'');brPv()};
const delB=id=>confirm('حذف؟')&&guard(()=>remove('brands',brands,id));
const setSt=(id,status)=>guard(async()=>{if(db&&functions){await F.httpsCallable(functions,'updateAdminOrderStatus')({orderId:id,status})}else{const o=orders.find(x=>x.orderId===id);if(o)o.status=status;saveLocal();adminRender()}});
const delO=id=>confirm('إلغاء الطلب؟ سيبقى محفوظًا لأغراض المراجعة.')&&setSt(id,'ملغي');
function subOpts(sel='',gs=''){const c=cats.find(x=>x.id===el('pc1').value);el('ps1').innerHTML='<option value="">بدون قسم فرعي</option>'+((c&&c.sub)||[]).map(s=>`<option ${s===sel?'selected':''}>${esc(s)}</option>`).join('');gradeOpts(gs)}
function gradeOpts(gs=''){const c=cats.find(x=>x.id===el('pc1').value),g=((c&&c.grades)||{})[el('ps1').value]||[];el('pg1').innerHTML='<option value="">بدون صف</option>'+g.map(x=>`<option ${x===gs?'selected':''}>${esc(x)}</option>`).join('')}
function editP(id){const p=prods.find(x=>x.id===id)||{id:'',stock:10};el('pid').value=p.id;el('pn1').value=p.name||'';if(p.category)el('pc1').value=p.category;subOpts(p.sub,p.grade);el('pb1').value=p.brand||'';el('pdsc').value=p.desc||'';el('pp1').value=p.price||'';el('po1').value=p.oldPrice||'';el('pk1').value=p.stock;el('pd1').value=p.discount||'';vidField().value=p.video||'';pImg=(p.image||'').startsWith('data:')?p.image:'';el('pi1').value=pImg?'':(p.image||'');showPv(pImg||el('pi1').value,pImg?kb(pImg):(el('pi1').value?'رابط خارجي':''));el('pf').style.display='block'}
const saveP=()=>guard(async()=>{const n=el('pn1').value.trim(),pr=+el('pp1').value,vd=(el('pv1')?.value||'').trim();if(!n||!pr)return toast('أدخل الاسم والسعر');if(vd&&!/^https?:\/\//i.test(vd))return toast('رابط الفيديو يجب أن يبدأ بـ http:// أو https://');await upsert('products',prods,{id:el('pid').value||'p_'+Date.now(),name:n,category:el('pc1').value,sub:el('ps1').value,grade:el('pg1').value,brand:el('pb1').value,desc:el('pdsc').value.trim(),price:pr,oldPrice:+el('po1').value||0,stock:+el('pk1').value||0,discount:el('pd1').value.trim(),image:el('pi1').value.trim()||pImg,video:vd});el('pf').style.display='none';toast('تم الحفظ')});
const delP=id=>{const p=prods.find(x=>x.id===id);return confirm('⚠️ حذف الصنف نهائيًا من المتجر وقاعدة البيانات؟\n\n«'+(p?p.name:id)+'»')&&guard(async()=>{await remove('products',prods,id);toast('🗑 تم حذف الصنف')})};
function editC(id){const c=cats.find(x=>x.id===id);if(!c)return;el('gid').value=c.id;el('go').value=c.order;el('gn').value=c.name;cI=(c.imgs&&c.imgs.length?c.imgs:c.img?[c.img]:[]).slice(0,3);el('gi').value='';thumbs();el('gb').textContent='💾 حفظ التعديل';el('gc').style.display='';el('gn').focus()}
function resetC(){['gid','go','gn','gi'].forEach(i=>el(i).value='');cI=[];thumbs();el('gb').textContent='➕ إضافة قائمة رئيسية';el('gc').style.display='none'}
function catsUI(){const v=el('sc').value;el('sc').innerHTML='<option value="">— اختر القسم الرئيسي —</option>'+cats.map(c=>`<option value="${esc(c.id)}">${c.order}. ${esc(c.name)}</option>`).join('');el('sc').value=v;spOpts();  const qd=x=>`decodeURIComponent('${enc(x)}')`,tb=(t,f,c)=>`<button class="btn ${c||'gray'} sm" onclick="${f}">${t}</button>`,ni=n=>`<small style="color:var(--m)">${n?'🖼️ '+n:'بدون صورة'}</small>`;
  el('gt').innerHTML=cats.map(c=>{const I=`'${esc(c.id)}'`,subs=(c.sub||[]).map(x=>{const X=qd(x),gs=(c.grades||{})[x]||[];
   return`<div style="margin:8px 0;padding:8px;background:#fff8ec;border:1px solid #ffd9a0;border-radius:10px"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><b>📁 ${esc(x)}</b>${ni(gimgs((c.subImgs||{})[x]).length)}${tb('⬆️',`moveSub(${I},${X},-1)`)}${tb('⬇️',`moveSub(${I},${X},1)`)}${tb('🖼 الصور',`editFolder(${I},${X})`,'blue')}${tb('➕ إضافة',`addChild(${I},${X})`,'grn')}${tb('✏ تعديل',`rnEdit(this)`)}${tb('💾 حفظ',`rnSave(this,${I},${X},'')`,'grn')}${tb('🗑 حذف',`delSub(${I},${X})`,'red')}</div>${gs.map(g=>{const G=qd(g);return`<div style="margin:6px 18px 0 0;padding-right:8px;border-right:3px solid #ffd9a0;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span>📂 ${esc(g)}</span>${ni(gimgs((c.subImgs||{})[x+'›'+g]).length)}${tb('⬆️',`moveGrade(${I},${X},${G},-1)`)}${tb('⬇️',`moveGrade(${I},${X},${G},1)`)}${tb('🖼 الصور',`editFolder(${I},${X},${G})`,'blue')}${tb('➕ إضافة',`addChild(${I},${X})`,'grn')}${tb('✏ تعديل',`rnEdit(this)`)}${tb('💾 حفظ',`rnSave(this,${I},${X},${G})`,'grn')}${tb('🗑 حذف',`delGrade(${I},${X},${G})`,'red')}</div>`}).join('')}</div>`}).join('');
   return`<tr><td><b>${c.order}</b></td><td><b>${esc(c.name)}</b> ${ni((c.imgs&&c.imgs.length?c.imgs:c.img?[c.img]:[]).length)}${subs||' <small style="color:var(--m)">(لا توجد أقسام فرعية بعد)</small>'}</td><td>${tb('⬆️',`moveCat(${I},-1)`)}${tb('⬇️',`moveCat(${I},1)`)}<div style="margin-top:6px">${tb('🖼 الصور',`editFolder(${I})`,'blue')}</div><div style="margin-top:6px">${tb('➕ إضافة',`addChild(${I},'')`,'grn')}${tb('✏ تعديل',`rnEdit(this)`)}</div><div style="margin-top:6px">${tb('💾 حفظ',`rnSave(this,${I},'','')`,'grn')}${tb('🗑 حذف',`delC(${I})`,'red')}</div></td></tr>`}).join('')}
const addChild=(cid,st)=>guard(async()=>{const c=cats.find(x=>x.id===cid);if(!c)return;const n=(prompt(st?`اسم الصف/الفرع الجديد داخل «${st}»`:`اسم القائمة الفرعية الجديدة داخل «${c.name}»`)||'').trim();if(!n)return;const sub=[...(c.sub||[])],gr={...(c.grades||{})};
 if(st){if((gr[st]||[]).includes(n))return toast('موجود بالفعل');gr[st]=[...(gr[st]||[]),n]}else{if(sub.includes(n))return toast('موجود بالفعل');sub.push(n)}
 await upsert('categories',cats,{...c,sub,grades:gr});toast('✅ تمت الإضافة وحُفظت في Firebase')});
const addSubQuick=()=>{const cid=el('sc').value||(V.cat!=='all'?V.cat:'');if(!cid){toast('اختر القسم الرئيسي من القائمة أولاً');return focusSub()}addChild(cid,el('sp').value)};
const addMainQuick=()=>guard(async()=>{const n=(prompt('اسم القسم الرئيسي الجديد')||'').trim();if(!n)return;if(cats.some(c=>c.name===n))return toast('يوجد قسم رئيسي بنفس الاسم');await upsert('categories',cats,{id:'cat_'+Date.now(),name:n,order:Math.max(0,...cats.map(c=>+c.order||0))+1,sub:[],grades:{},subImgs:{},imgs:[],img:''});toast('✅ تمت إضافة القسم وحُفظ في Firebase — أضف صوره بزر ✏️ تعديل القسم والصور')});
let FD={c:'',s:'',g:''},FI=[];
function fdTh(){el('fdt').innerHTML=FI.map((x,i)=>`<span class="th"><img src="${esc(x)}" alt=""><button onclick="FI.splice(${i},1);fdTh()" aria-label="حذف الصورة">✕</button></span>`).join('')||'<small style="color:var(--m)">لا توجد صور — أضف صورة أو أكثر</small>'}
function editFolder(cid,s='',g=''){const c=cats.find(x=>x.id===cid)||vcats().find(x=>x.id===cid);if(!c)return;FD={c:cid,s,g};FI=(s?gimgs((c.subImgs||{})[g?s+'›'+g:s]):(c.imgs&&c.imgs.length?c.imgs:c.img?[c.img]:[])).slice(0,3);el('fdn').value=g||s||c.name;el('fdp').textContent=[c.name,s,g].filter(Boolean).join(' › ');el('fdu').value='';fdTh();openM('fdm')}
async function fdPick(e){const fs=[...e.target.files];e.target.value='';for(const f of fs){if(FI.length>=3){toast('الحد الأقصى 3 صور');break}try{FI.push(await shrink(f,260,22000,'image/webp'))}catch(m){toast(m)}}fdTh()}
function fdUrl(){const u=el('fdu').value.trim();if(!u)return;if(FI.length>=3)return toast('الحد الأقصى 3 صور');FI.push(u);el('fdu').value='';fdTh()}
const fdSave=()=>guard(async()=>{const c=cats.find(x=>x.id===FD.c)||vcats().find(x=>x.id===FD.c);if(!c)return;const n=el('fdn').value.trim(),{s,g}=FD;if(!n)return toast('اكتب اسم القسم');const u=el('fdu').value.trim();if(u&&FI.length<3)FI.push(u);let doc,pm=null;
 if(!s){if(cats.some(x=>x.name===n&&x.id!==c.id))return toast('يوجد قسم رئيسي بنفس الاسم');doc={...c,name:n,imgs:[...FI],img:FI[0]||''}}
 else{const im={...(c.subImgs||{})},gr={...(c.grades||{})};let sub=c.sub||[];
  if(!g){if(n!==s&&sub.includes(n))return toast('يوجد قسم فرعي بنفس الاسم');const out={};Object.entries(im).forEach(([k,v])=>{if(n!==s&&(k===s||k.startsWith(s+'›')))out[n+k.slice(s.length)]=v;else out[k]=v});delete out[n];if(FI.length)out[n]=[...FI];sub=sub.map(x=>x===s?n:x);if(n!==s&&gr[s]){gr[n]=gr[s];delete gr[s]}doc={...c,sub,grades:gr,subImgs:out};pm=p=>p.sub===s?{...p,sub:n}:null}
  else{if(n!==g&&(gr[s]||[]).includes(n))return toast('يوجد صف بنفس الاسم');delete im[s+'›'+g];if(FI.length)im[s+'›'+n]=[...FI];gr[s]=(gr[s]||[]).map(x=>x===g?n:x);doc={...c,grades:gr,subImgs:im};pm=p=>p.sub===s&&p.grade===g?{...p,grade:n}:null}}
 doc=await slimDoc(doc);if(!fits(doc))return toast('حجم الصور كبير جدًا، استخدم روابط خارجية لبعضها');
 await upsert('categories',cats,doc);if(pm&&n!==(g||s)){const ch=prods.filter(p=>p.category===c.id).map(pm).filter(Boolean);if(ch.length)await bulkPut('products',prods,ch);if(!g&&V.sub===s)V.sub=n;if(g&&V.grade===g)V.grade=n}
 closeM('fdm');toast('✅ تم الحفظ في Firebase')});
function spOpts(){const c=cats.find(x=>x.id===el('sc').value),v=el('sp').value;el('sp').innerHTML='<option value="">— قائمة فرعية جديدة تحت القائمة الرئيسية —</option>'+((c&&c.sub)||[]).map(s=>`<option value="${esc(s)}">قائمة فرعية داخل: ${esc(s)}</option>`).join('');el('sp').value=v}
const addSubTab=()=>guard(async()=>{const c=cats.find(x=>x.id===el('sc').value),n=el('sn').value.trim(),st=el('sp').value;if(!c)return toast('اختر القسم الرئيسي أولاً');if(!n)return toast('اكتب اسم القسم الفرعي');const u=el('si').value.trim()||sI,sub=[...(c.sub||[])],grades={...(c.grades||{})},im={...(c.subImgs||{})};
 if(st){if((grades[st]||[]).includes(n))return toast('هذا الصف موجود بالفعل');grades[st]=[...(grades[st]||[]),n];if(u)im[st+'›'+n]=u}else{if(sub.includes(n))return toast('هذا القسم الفرعي موجود بالفعل');sub.push(n);if(u)im[n]=u}
 let doc={...c,sub,grades,subImgs:im};doc=await slimDoc(doc);if(!fits(doc))return toast('حجم صور هذا القسم كبير جدًا، استخدم رابطًا خارجيًا');await upsert('categories',cats,doc);el('sn').value='';el('si').value='';sI='';subPv();toast(st?'تمت إضافة الصف':'تمت إضافة القسم الفرعي')});
const saveC=()=>guard(async()=>{const n=el('gn').value.trim(),id=el('gid').value;if(!n)return toast('أدخل اسم القسم الرئيسي');if(cats.some(c=>c.name===n&&c.id!==id))return toast('يوجد قسم رئيسي بنفس الاسم');const old=cats.find(c=>c.id===id)||{};const u=el('gi').value.trim();if(u&&cI.length<3)cI.push(u);let doc={...old,id:id||'cat_'+Date.now(),name:n,order:+el('go').value||Math.max(0,...cats.map(c=>+c.order||0))+1,imgs:[...cI],img:cI[0]||'',sub:old.sub||[],subImgs:old.subImgs||{}};doc=await slimDoc(doc);if(!fits(doc))return toast('حجم صور هذا القسم كبير جدًا، استخدم روابط خارجية لبعضها');await upsert('categories',cats,doc);resetC();toast(id?'تم حفظ التعديل':'تمت إضافة القسم الرئيسي')});
const delC=id=>confirm(`حذف القسم الرئيسي مع كل أقسامه الفرعية؟ (${prods.filter(p=>p.category===id).length} صنف سيبقى بدون قسم)`)&&guard(async()=>{await remove('categories',cats,id);toast('🗑 تم حذف القسم')});
const MAP={s_t:'ticker',s_l:'shipLocal',s_v:'shipVillages',s_f:'freeShipLimit',s_c:'promoCode',s_d:'promoDiscount',s_o:'vodafoneCash',s_w:'otherWallet',s_i:'instaPay'};const PRINTMAP={s_bw1:'bw1',s_bw2:'bw2',s_cl1:'cl1',s_cl2:'cl2',s_wire:'wire',s_thermal:'thermal'};
const fillS=()=>{Object.entries(MAP).forEach(([i,k])=>el(i).value=S[k]??'');Object.entries(PRINTMAP).forEach(([i,k])=>el(i).value=S.printPrices?.[k]??({bw1:1,bw2:1.5,cl1:3,cl2:4,wire:15,thermal:10}[k]));el('s_wm').checked=S.wm!==false};
const saveS=()=>guard(async()=>{S.wm=el('s_wm').checked;S.printPrices={...(S.printPrices||{})};Object.entries(PRINTMAP).forEach(([i,k])=>S.printPrices[k]=Math.max(0,+el(i).value||0));Object.entries(MAP).forEach(([i,k])=>S[k]=typeof S[k]==='number'?(+el(i).value||0):el(i).value.trim());if(db)await F.setDoc(F.doc(db,'settings','store_config'),S);saveLocal();boot();toast('تم حفظ الإعدادات')});
function backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({cats,prods,S},null,1)],{type:'application/json'}));a.download='alyusr_backup.json';a.click()}
function restore(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>guard(async()=>{const d=JSON.parse(r.result);for(const c of d.cats||[])await upsert('categories',cats,c);for(const p of d.prods||[])await upsert('products',prods,p);toast('تمت الاستعادة')});r.readAsText(f)}

let bI='';
function brPv(){const s=el('bi').value.trim()||bI,i=el('bpv');i.style.display=s?'block':'none';i.src=s||''}
async function brPick(e){const f=e.target.files[0];e.target.value='';if(!f)return;try{bI=await shrink(f);el('bi').value='';brPv();toast('تم تجهيز الشعار')}catch(m){toast(m)}}

window.addEventListener('scroll',()=>{el('up').style.display=scrollY>500?'block':'none'});
/* ---------- PWA ---------- */
let dp=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
function installPWA(){dp?(dp.prompt(),dp=null):toast('من قائمة المتصفح ⋮ اختر "إضافة إلى الشاشة الرئيسية"')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));closeCart()}});
;
/* Admin: flexible "add section / brand" helper. Reuses the store's own addSubTab / upsert / guard. */
var QA_LOCK=[];
var QA_BR=['العطار','بركة','الأقصى'];
/* اللغات والتجريبي: مراحله وصفوفه تُؤخذ مباشرة من DC، ويُنشأ القسم كاملاً (id:'languages') إن لم يكن موجوداً في Firestore */
function QA_LANG_SUBS(){var d=DC.find(function(x){return x.id==='languages'})||{sub:[],grades:{}};return d.sub.map(function(s){return{name:s,kw:s,brands:(d.grades||{})[s]||[]}})}
var QA_PLAN=[{ids:['languages'],names:['اللغات والتجريبي','اللغات','لغات'],create:true,subs:QA_LANG_SUBS()},
 {ids:['school-tools'],names:['الأدوات المدرسية'],subs:[
  {name:'قسم الأقلام',kw:'قلام',brands:['قسم روتو','قسم بريما','ماركات أخرى']},
  {name:'الأدوات الهندسية',kw:'هندس'},{name:'الشنط والمقالم',kw:'شنط'}]},
 {ids:['notebooks'],names:['الكشكول'],subs:[
  {name:'الكشكول السلك',kw:'سلك',brands:QA_BR},{name:'الكشكول الإيطالي',kw:'يطالي',brands:QA_BR},
  {name:'قسم الهارد كفر',kw:'هارد',brands:QA_BR},{name:'الكراس والكشكول',kw:'الكراس والكشكول',brands:QA_BR},{name:'كراس الرسم',kw:'رسم',brands:QA_BR}]},
 {ids:['stationery'],names:['الأدوات المكتبية'],subs:[
  {name:'ورق تصوير',kw:'ورق'},{name:'ملفات وأرشيف',kw:'ملف'},{name:'أحبار طباعة',kw:'حبر'},{name:'تنظيم مكتب',kw:'تنظيم'}]},
 {ids:['toys'],names:['الألعاب'],subs:[
  {name:'ألعاب تعليمية',kw:'تعليمي'},{name:'ألعاب تسلية',kw:'تسلي'},{name:'ألعاب على كارت',kw:'كارت'},{name:'ألعاب كهربائية',kw:'كهرب'}]},
 {ids:['presents'],names:['الهدايا'],subs:[
  {name:'قسم الدباديب',kw:'دبادي'},{name:'قسم الساعات',kw:'ساعات'},{name:'قسم البرفانات',kw:'برفان'},{name:'قسم الإكسسوارات',kw:'اكسسوار'},{name:'قسم الذهب الصيني',kw:'ذهب'}]},
 {ids:['hardware'],names:['الخردوات'],subs:[
  {name:'أدوات خياطة وكلف',kw:'خياط'},{name:'تغليف هدايا',kw:'تغليف'},{name:'إكسسوارات',kw:'اكسسوار'}]}];
function qn(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim()}
function qb(s){return qn(String(s||'').split('(')[0])}
function qaOpen(){if(!canEdit()){toast('⛔ سجّل الدخول بحساب المسؤول أولًا');return}
 el('qaMain').innerHTML=cats.filter(function(c){return QA_LOCK.indexOf(c.id)<0}).map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>'}).join('');
 el('qaKind').value='sub';el('qaName').value='';el('qaUrl').value='';sI='';qaType();qaPv();el('qaPlan').innerHTML='';el('qaApply').style.display='none';openM('qaM')}
function qaType(){var br=el('qaKind').value==='brand';el('qaParentW').style.display=br?'':'none';var c=cats.find(function(x){return x.id===el('qaMain').value});
 el('qaParent').innerHTML=((c&&c.sub)||[]).map(function(s){return '<option value="'+esc(s)+'">'+esc(s)+'</option>'}).join('')}
function qaPv(){var u=el('qaUrl').value.trim()||sI,i=el('qaImg');i.style.display=u?'block':'none';i.src=u||''}
async function qaPick(e){await subImgPick(e);el('qaUrl').value='';qaPv()}
async function qaSave(){var n=el('qaName').value.trim(),br=el('qaKind').value==='brand';if(!n){toast('اكتب الاسم أولًا');return}
 var id=el('qaMain').value;if(QA_LOCK.indexOf(id)>-1)return;
 var sc=el('sc');if(![].some.call(sc.options,function(o){return o.value===id}))sc.innerHTML=cats.map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>'}).join('');
 sc.value=id;spOpts();el('sp').value=br?el('qaParent').value:'';if(br&&!el('sp').value){toast('اختر القسم الفرعي أولًا');return}
 el('sn').value=n;el('si').value=el('qaUrl').value.trim();await addSubTab();
 if(el('sn').value===''){closeM('qaM');el('qaName').value='';el('qaUrl').value='';sI='';qaPv()}}
function qaBuild(){var out=[];QA_PLAN.forEach(function(P){var c=cats.find(function(x){return P.ids.indexOf(x.id)>-1})||cats.find(function(x){return P.names.some(function(n){return qn(x.name)===qn(n)})});
 var isNew=false;if(!c&&P.create){var d0=DC.find(function(x){return x.id===P.ids[0]});if(d0){c=Object.assign({},d0,{sub:[],grades:{},order:Math.max.apply(null,[0].concat(cats.map(function(x){return +x.order||0})))+1});isNew=true}}
 if(!c||QA_LOCK.indexOf(c.id)>-1)return;var sub=(c.sub||[]).slice(),gr=JSON.parse(JSON.stringify(c.grades||{})),lines=isNew?['قسم رئيسي جديد: '+c.name]:[];
 P.subs.forEach(function(S){var cur=sub.find(function(x){return qn(x)===qn(S.name)})||sub.find(function(x){return qn(x).indexOf(qn(S.kw))>-1});
  if(!cur){sub.push(S.name);cur=S.name;lines.push('قسم فرعي جديد: '+S.name)}
  (S.brands||[]).forEach(function(b){var g=gr[cur]||[];if(!g.some(function(x){return qb(x)===qb(b)})){gr[cur]=g.concat([b]);lines.push(cur+' ‹ '+b)}})});
 if(lines.length)out.push({c:c,doc:Object.assign({},c,{sub:sub,grades:gr}),lines:lines,isNew:isNew})});return out}
function qaPreview(){var p=qaBuild(),box=el('qaPlan');
 if(!p.length){box.innerHTML='<div class="svb">✅ الهيكل مكتمل — لا توجد عناصر ناقصة</div>';el('qaApply').style.display='none';return}
 box.innerHTML=p.map(function(x){return '<b>'+esc(x.c.name)+'</b><ul style="margin:4px 18px 10px">'+x.lines.map(function(l){return '<li>'+esc(l)+'</li>'}).join('')+'</ul>'}).join('');el('qaApply').style.display=''}
const qaApply=()=>guard(async()=>{var p=qaBuild();if(!p.length)return toast('لا توجد عناصر ناقصة');
 for(var i=0;i<p.length;i++){if(!fits(p[i].doc))return toast('حجم بيانات قسم "'+p[i].c.name+'" كبير جدًا');await upsert('categories',cats,p[i].doc)}
 toast('✅ تمت إضافة الأقسام والماركات الناقصة');qaPreview()});
;
/* Contest module (additive). Firestore: contest_config/current (public read, owner write) + contest_entries (public create, owner read/delete). */
var CT=null,ctEntries=[],ctWinner='';
function ctPhone(v){return String(v||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'').replace(/^00?2(?=01)/,'').replace(/^2(?=01)/,'')}
function ctNorm(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim()}
function ctInit(n){n=n||0;try{if(F&&db&&F.onSnapshot){F.onSnapshot(F.doc(db,'contest_config','current'),function(s){CT=s.exists()?s.data():null;ctShow();ctFill(false)},function(e){console.warn('contest',e)});return}}catch(e){}if(n<80)setTimeout(function(){ctInit(n+1)},500)}
function ctShow(){var on=!!(CT&&CT.active&&CT.question),b=document.getElementById('contestBar');if(b)b.style.display=on?'block':'none';if(!on)return;
 document.getElementById('ctQ').textContent=CT.question;document.getElementById('ctP').textContent=CT.prize||'—';var s=document.getElementById('ctPrizeS');if(s)s.textContent=CT.prize?'🎁 '+CT.prize:''}
function openContest(){if(!CT||!CT.active)return;var r=String(CT.round||1),done=false;try{done=localStorage.getItem('ay_ct_'+r)==='1'}catch(e){}
 document.getElementById('ctForm').style.display=done?'none':'';document.getElementById('ctDone').style.display=done?'':'none';document.getElementById('ctMsg').textContent='';openM('contestM')}
async function submitContest(){var m=document.getElementById('ctMsg');if(!CT||!CT.active){m.textContent='المسابقة غير متاحة حاليًا';return}
 var name=document.getElementById('ctName').value.trim(),ph=ctPhone(document.getElementById('ctPhone').value),ans=document.getElementById('ctAns').value.trim();
 if(name.length<3){m.textContent='اكتب الاسم بالكامل';return}if(!/^01[0125]\d{8}$/.test(ph)){m.textContent='اكتب رقم موبايل مصري صحيح (11 رقم)';return}if(!ans){m.textContent='اكتب إجابتك';return}
 var r=String(CT.round||1),btn=document.getElementById('ctBtn');btn.disabled=true;m.textContent='جارٍ الإرسال...';
 try{await F.setDoc(F.doc(db,'contest_entries',r+'_'+ph),{round:r,name:name,phone:ph,answer:ans,createdAt:F.serverTimestamp()});try{localStorage.setItem('ay_ct_'+r,'1')}catch(e){}
  document.getElementById('ctForm').style.display='none';document.getElementById('ctDone').style.display='';m.textContent='';toast('✅ تم تسجيل مشاركتك في المسابقة')}
 catch(e){console.warn(e);m.textContent=(e&&e.code==='permission-denied')?'تعذّر التسجيل: لو شاركت من قبل بنفس الرقم فمشاركتك مسجلة بالفعل، وإلا تواصل مع المكتبة.':'حدث خطأ، حاول مرة أخرى.'}
 btn.disabled=false}
function shareContest(k){var u=location.origin+location.pathname,tx='شارك في مسابقة مكتبة اليسر 3M'+(CT&&CT.prize?' واربح '+CT.prize:'')+' 🏆';
 window.open(k==='fb'?'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u):'https://wa.me/?text='+encodeURIComponent(tx+'\n'+u),'_blank','noopener')}
/* ---- admin ---- */
function ctFill(force){var q=document.getElementById('ctaQ');if(!q||!CT)return;if(!force&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#t8'))return;
 document.getElementById('ctaActive').checked=!!CT.active;document.getElementById('ctaQ').value=CT.question||'';document.getElementById('ctaPrize').value=CT.prize||'';document.getElementById('ctaRound').value=CT.round||1}
function ctOk(){if(typeof canEdit==='function'&&canEdit()&&db)return true;toast('غير مصرح — سجّل الدخول بحساب المالك');return false}
async function ctSave(){if(!ctOk())return;var o={active:document.getElementById('ctaActive').checked,question:document.getElementById('ctaQ').value.trim(),prize:document.getElementById('ctaPrize').value.trim(),round:+document.getElementById('ctaRound').value||1,updatedAt:F.serverTimestamp()};
 if(o.active&&!o.question){toast('اكتب سؤال المسابقة أولًا');return}
 try{await F.setDoc(F.doc(db,'contest_config','current'),o);toast('✅ تم حفظ إعدادات المسابقة')}catch(e){console.warn(e);toast('تعذّر الحفظ — تأكد من قواعد Firestore لـ contest_config')}}
function ctNewRound(){var r=document.getElementById('ctaRound');r.value=(+r.value||1)+1;toast('تم رفع رقم الجولة — اضغط "حفظ" لبدء جولة جديدة')}
function ctRender(){var c=document.getElementById('ctaCount');if(c)c.textContent='('+ctEntries.length+')';
 document.getElementById('ctaRows').innerHTML=ctEntries.map(function(x,i){var d=x.createdAt&&x.createdAt.toDate?x.createdAt.toDate().toLocaleString('ar-EG'):'';return '<tr id="ctr_'+esc(x.id)+'"'+(x.id===ctWinner?' class="win"':'')+'><td>'+(i+1)+'</td><td>'+esc(x.name)+'</td><td dir="ltr">'+esc(x.phone)+'</td><td>'+esc(x.answer)+'</td><td>'+esc(d)+'</td></tr>'}).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--m)">لا توجد مشاركات</td></tr>'}
async function ctLoad(){if(!ctOk())return;var r=String(+document.getElementById('ctaRound').value||1);
 try{var s=await F.getDocs(F.query(F.collection(db,'contest_entries'),F.where('round','==',r)));ctEntries=s.docs.map(function(d){return Object.assign({id:d.id},d.data())});
  ctEntries.sort(function(a,b){return (a.createdAt&&a.createdAt.seconds||0)-(b.createdAt&&b.createdAt.seconds||0)});ctWinner='';document.getElementById('ctaWin').innerHTML='';ctRender()}
 catch(e){console.warn(e);toast('تعذّر تحميل المشاركات — تأكد من قواعد Firestore لـ contest_entries')}}
function ctPick(){if(!ctEntries.length){toast('حدّث المشاركات أولًا');return}var k=ctNorm(document.getElementById('ctaCorrect').value),pool=k?ctEntries.filter(function(x){return ctNorm(x.answer).indexOf(k)>-1}):ctEntries;
 if(!pool.length){toast('لا توجد إجابات تطابق الإجابة الصحيحة');return}var w=pool[crypto.getRandomValues(new Uint32Array(1))[0]%pool.length];ctWinner=w.id;ctRender();
 document.getElementById('ctaWin').innerHTML='<div class="ctw"><span>🏆 الفائز: <b>'+esc(w.name)+'</b> — <span dir="ltr">'+esc(w.phone)+'</span> (من '+pool.length+' مشاركة'+(k?' صحيحة':'')+')</span><a class="btn grn sm" target="_blank" rel="noopener" href="https://wa.me/20'+esc(w.phone.slice(1))+'">تواصل واتساب</a></div>';
 var row=document.getElementById('ctr_'+w.id);if(row&&row.scrollIntoView)row.scrollIntoView({block:'center',behavior:'smooth'})}
async function ctClear(){if(!ctOk())return;if(!ctEntries.length)await ctLoad();if(!ctEntries.length)return;if(!confirm('حذف '+ctEntries.length+' مشاركة من هذه الجولة نهائيًا؟'))return;
 try{for(var i=0;i<ctEntries.length;i+=400){var b=F.writeBatch(db);ctEntries.slice(i,i+400).forEach(function(x){b.delete(F.doc(db,'contest_entries',x.id))});await b.commit()}ctEntries=[];ctWinner='';document.getElementById('ctaWin').innerHTML='';ctRender();toast('✅ تم مسح مشاركات الجولة')}
 catch(e){console.warn(e);toast('تعذّر الحذف — تأكد من قواعد Firestore')}}
ctInit();
;
/* Paths: a product whose "sub" holds a full path (e.g. "الكشكول السلك › كشكول بركة طويل") is read as sub + grade, so the strict filters never mix folders. */
function ayNormPaths(){if(typeof prods==='undefined')return;prods.forEach(function(p){if(typeof p.sub==='string'&&/[›>]/.test(p.sub)){var a=p.sub.split(/\s*[›>]\s*/).map(function(x){return x.trim()}).filter(Boolean);if(a.length){p.sub=a[0];if(!p.grade&&a[1])p.grade=a[1]}}})}
/* CSV import preview: tell the admin which sections/brands will be created automatically. */
(function(){var box=document.getElementById('csvPreview');if(!box)return;var busy=false;
 try{new MutationObserver(function(){if(busy||typeof pendingImport==='undefined'||!pendingImport||!pendingImport.wc||box.querySelector('.csvNew'))return;busy=true;
  var add=[];pendingImport.wc.forEach(function(c){var o=cats.find(function(x){return x.id===c.id});if(!o){add.push('🆕 قسم رئيسي جديد: '+c.name);}
   (c.sub||[]).forEach(function(s){if(!o||(o.sub||[]).indexOf(s)<0)add.push('📁 '+c.name+' › '+s);((c.grades||{})[s]||[]).forEach(function(g){if(!o||((o.grades||{})[s]||[]).indexOf(g)<0)add.push('🏷️ '+c.name+' › '+s+' › '+g)})})});
  if(add.length){var d=document.createElement('div');d.className='csvNew';d.style.cssText='background:#eefaf1;border:1px solid #b7e4c7;border-radius:10px;padding:8px 12px;margin:8px 0;font-size:13px';d.innerHTML='<b>سيتم إنشاء الأقسام / الماركات التالية تلقائيًا:</b><ul style="margin:4px 18px">'+add.slice(0,40).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+(add.length>40?'<li>و'+(add.length-40)+' عناصر أخرى…</li>':'')+'</ul>';box.insertBefore(d,box.querySelector('button')||null)}
  busy=false}).observe(box,{childList:true})}catch(e){}})();
;
/* Ordering (additive UI layer): order numbers for categories/sub/brands, product ordering, storefront honors product "order". */
function qoArgs(btn,name){var cap=null;try{new Function(name,btn.getAttribute('onclick')||'')(function(){cap=[].slice.call(arguments)})}catch(e){}return cap}
function qoNum(v,fb){v=parseFloat(v);return isNaN(v)?fb:v}
function qoDecorate(){var gt=document.getElementById('gt');if(!gt||typeof cats==='undefined')return;
 [].forEach.call(gt.rows,function(tr){if(tr.cells.length<3||tr.querySelector('.qo'))return;
  var mc=tr.cells[2].querySelector('button[onclick^="moveCat("]'),cap=mc&&qoArgs(mc,'moveCat');if(!cap)return;var c=cats.find(function(x){return x.id===cap[0]});if(!c)return;
  function mk(cls,val,ds,title){var i=document.createElement('input');i.type='number';i.min='1';i.className='fi qo '+cls;i.value=val;i.title=title;i.setAttribute('aria-label',title);for(var k in ds)i.dataset[k]=ds[k];i.style.cssText='width:62px;padding:5px;text-align:center;margin:0 4px';return i}
  var m=mk('qm',c.order||'',{c:c.id},'رقم ترتيب القسم');m.style.marginTop='6px';tr.cells[0].appendChild(m);
  [].forEach.call(tr.cells[1].querySelectorAll('button[onclick^="moveSub("]'),function(b){var a=qoArgs(b,'moveSub');if(!a||a[2]!==-1)return;
   b.parentNode.insertBefore(mk('qs',(c.sub||[]).indexOf(a[1])+1,{c:c.id,s:a[1]},'رقم ترتيب القسم الفرعي'),b)});
  [].forEach.call(tr.cells[1].querySelectorAll('button[onclick^="moveGrade("]'),function(b){var a=qoArgs(b,'moveGrade');if(!a||a[3]!==-1)return;
   b.parentNode.insertBefore(mk('qg',((c.grades||{})[a[1]]||[]).indexOf(a[2])+1,{c:c.id,s:a[1],g:a[2]},'رقم ترتيب الماركة / الصف'),b)})})}
(function(){var gt=document.getElementById('gt'),q=0;if(!gt)return;try{new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;qoDecorate()})}).observe(gt,{childList:true,subtree:true})}catch(e){}qoDecorate()})();
function qoSortBy(list,key,val,fb){var idx={};list.forEach(function(x,i){idx[key(x)]=i});return list.slice().sort(function(a,b){return (qoNum(val(a),fb(a))-qoNum(val(b),fb(b)))||(idx[key(a)]-idx[key(b)])})}
const qoSaveCats=()=>guard(async()=>{var ins=[].slice.call(document.querySelectorAll('#gt .qo')),m={};ins.filter(function(i){return i.classList.contains('qm')}).forEach(function(i){m[i.dataset.c]=i.value});
 var ordered=qoSortBy([...cats].sort(function(a,b){return (+a.order||99)-(+b.order||99)}),function(c){return c.id},function(c){return m[c.id]},function(c){return +c.order||99});var docs=[];
 ordered.forEach(function(c,k){var d=Object.assign({},c),ch=false;if(+c.order!==k+1){d.order=k+1;ch=true}
  var sv={},gv={};ins.forEach(function(i){if(i.dataset.c!==c.id)return;if(i.classList.contains('qs'))sv[i.dataset.s]=i.value;if(i.classList.contains('qg'))(gv[i.dataset.s]=gv[i.dataset.s]||{})[i.dataset.g]=i.value});
  var subs=c.sub||[],ns=qoSortBy(subs,function(s){return s},function(s){return sv[s]},function(s){return subs.indexOf(s)+1});if(ns.join('\u0001')!==subs.join('\u0001')){d.sub=ns;ch=true}
  var gr=JSON.parse(JSON.stringify(c.grades||{})),gch=false;Object.keys(gr).forEach(function(s){var g=gr[s]||[],o=gv[s]||{},ng=qoSortBy(g,function(x){return x},function(x){return o[x]},function(x){return g.indexOf(x)+1});if(ng.join('\u0001')!==g.join('\u0001')){gr[s]=ng;gch=true}});
  if(gch){d.grades=gr;ch=true}if(ch)docs.push(d)});
 if(!docs.length)return toast('لا توجد تغييرات في الترتيب');await bulkPut('categories',cats,docs);toast('✅ تم حفظ ترتيب الأقسام ('+docs.length+' قسم)')});
/* product ordering */
var qoArr=[];
function qoInit(){var s=document.getElementById('qoMain');if(!s)return;var v=s.value;s.innerHTML='<option value="">اختر القسم الرئيسي</option>'+cats.map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>'}).join('');s.value=v}
function qoFill(){var c=cats.find(function(x){return x.id===el('qoMain').value});el('qoSub').innerHTML='<option value="">كل الأقسام الفرعية</option>'+((c&&c.sub)||[]).map(function(x){return '<option value="'+esc(x)+'">'+esc(x)+'</option>'}).join('');qoList()}
function qoList(){var cid=el('qoMain').value,sub=el('qoSub').value;if(!cid){qoArr=[];el('qoList').innerHTML='';el('qoAct').style.display='none';return}
 var l=prods.filter(function(p){return categoryMatch(p,cid)&&(!sub||p.sub===sub)});qoArr=qoSortBy(l,function(p){return p.id},function(p){return +p.order>0?+p.order:1e9},function(){return 1e9}).map(function(p){return p.id});qoRender()}
function qoRender(){var box=el('qoList');if(!qoArr.length){box.innerHTML='<div class="note" style="display:block">لا توجد أصناف في هذا القسم</div>';el('qoAct').style.display='none';return}
 box.innerHTML=qoArr.map(function(id,i){var p=prods.find(function(x){return x.id===id})||{},im=p.image||(p.images&&p.images[0])||(prodImg(p)!==PH?prodImg(p):'');
  return '<div style="display:flex;gap:8px;align-items:center;padding:6px;border-bottom:1px solid var(--l);background:#fff"><input type="number" min="1" class="fi" style="width:62px;padding:5px;text-align:center" value="'+(i+1)+'" onchange="qoSet('+i+',this.value)" aria-label="رقم الترتيب">'+(im?'<img src="'+esc(im)+'" alt="" style="width:40px;height:40px;object-fit:contain;border-radius:6px;background:#f8fafc">':'')+'<span style="flex:1;font-size:13px">'+esc(p.name||id)+'</span><small style="color:var(--m)">'+esc(p.price||'')+'</small><button class="btn gray sm" onclick="qoMove('+i+',-1)">⬆️</button><button class="btn gray sm" onclick="qoMove('+i+',1)">⬇️</button></div>'}).join('');el('qoAct').style.display=''}
function qoMove(i,d){var j=i+d;if(j<0||j>=qoArr.length)return;var x=qoArr[i];qoArr[i]=qoArr[j];qoArr[j]=x;qoRender()}
function qoSet(i,v){var n=Math.max(1,Math.min(qoArr.length,parseInt(v)||i+1))-1,x=qoArr.splice(i,1)[0];qoArr.splice(n,0,x);qoRender()}
const qoSaveProds=()=>guard(async()=>{if(!qoArr.length)return;var upd=qoArr.map(function(id,i){return{id:id,order:i+1}});
 if(db){needEdit();for(var i=0;i<upd.length;i+=400){var b=F.writeBatch(db);upd.slice(i,i+400).forEach(function(o){b.set(F.doc(db,'products',o.id),{order:o.order},{merge:true})});await b.commit()}}
 upd.forEach(function(o){var p=prods.find(function(x){return x.id===o.id});if(p)p.order=o.order});if(!db)saveLocal();boot();qoInit();toast('✅ تم حفظ ترتيب الأصناف ('+upd.length+')')});
(function(){var _t=window.tab;if(typeof _t==='function')window.tab=function(b,id){var r=_t.apply(this,arguments);if(id==='t2')qoInit();return r}})();
/* storefront: show products by saved order first (stable), then the usual order */
(function(){var _r=window.render;if(typeof _r!=='function')return;window.render=function(){try{ayNormPaths()}catch(e){}try{if(prods.some(function(p){return +p.order>0}))prods.sort(function(a,b){return (+a.order>0?+a.order:1e9)-(+b.order>0?+b.order:1e9)})}catch(e){}return _r.apply(this,arguments)}})();
;
/* Admin: move a sub-section (folder) to another main section together with its products. Uses the store's own guard/needEdit/mat/saveLocal/boot. */
var MV=null;
function mvDecorate(){var gt=document.getElementById('gt');if(!gt||typeof cats==='undefined')return;
 [].forEach.call(gt.querySelectorAll('button[onclick^="moveSub("]'),function(b){var a=qoArgs?qoArgs(b,'moveSub'):null;if(!a||a[2]!==-1)return;var box=b.parentNode;if(box.querySelector('.mv-btn'))return;
  var m=document.createElement('button');m.type='button';m.className='btn gray sm mv-btn';m.textContent='📁 نقل';m.title='نقل هذا القسم الفرعي إلى قسم رئيسي آخر';m.addEventListener('click',function(){mvOpen(a[0],a[1])});
  var ed=box.querySelector('button[onclick^="editFolder("]');box.insertBefore(m,ed||null)})}
(function(){var gt=document.getElementById('gt'),q=0;if(!gt)return;try{new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;mvDecorate()})}).observe(gt,{childList:true,subtree:true})}catch(e){}mvDecorate()})();
function mvCount(cid,s){return prods.filter(function(p){return categoryMatch(p,cid)&&p.sub===s}).length}
function mvOpen(cid,s){try{ayNormPaths()}catch(e){}if(!canEdit()){toast('⛔ سجّل الدخول بحساب المسؤول أولًا');return}var c=cats.find(function(x){return x.id===cid});if(!c)return;MV={cid:cid,s:s};
 el('mvName').textContent=s;el('mvFrom').textContent=c.name;el('mvCount').textContent=mvCount(cid,s);el('mvMsg').textContent='';
 el('mvTo').innerHTML=cats.filter(function(x){return x.id!==cid}).map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>'}).join('');mvFillParent();openM('mvM')}
function mvFillParent(){var to=cats.find(function(x){return x.id===el('mvTo').value}),A=cats.find(function(x){return x.id===MV.cid}),hasGr=((A.grades||{})[MV.s]||[]).length>0,sel=el('mvParent');
 sel.innerHTML='<option value="">— قسم فرعي مباشر تحت القسم الرئيسي —</option>'+(hasGr?'':((to&&to.sub)||[]).map(function(x){return '<option value="'+esc(x)+'">داخل: '+esc(x)+'</option>'}).join(''));
 el('mvHint').textContent=hasGr?'هذا القسم له صفوف/فروع داخلية، لذلك يُنقل كقسم فرعي مباشر فقط.':'اختر "داخل: ..." لو عايز تنقله كفرع (ماركة / صف) داخل قسم فرعي موجود في القسم الجديد.'}
async function mvRun(){if(!MV)return;try{ayNormPaths()}catch(e){}var msg=el('mvMsg');msg.textContent='';var A=cats.find(function(x){return x.id===MV.cid}),B=cats.find(function(x){return x.id===el('mvTo').value}),S=MV.s,P=el('mvParent').value;
 if(!A||!B){msg.textContent='اختر القسم الرئيسي الجديد';return}
 var asub=(A.sub||[]).slice(),agr=Object.assign({},A.grades||{}),aim=Object.assign({},A.subImgs||{}),bsub=(B.sub||[]).slice(),bgr=Object.assign({},B.grades||{}),bim=Object.assign({},B.subImgs||{}),pat,pgrade;
 var moved={};Object.keys(aim).forEach(function(k){if(k===S||k.indexOf(S+'›')===0){moved[k]=aim[k];delete aim[k]}});
 asub=asub.filter(function(x){return x!==S});var inner=agr[S]||[];delete agr[S];
 if(P){if(inner.length){msg.textContent='لا يمكن النقل كفرع لأن للقسم صفوفًا داخلية';return}
  var g=(bgr[P]||[]);if(g.indexOf(S)>-1){msg.textContent='يوجد فرع بنفس الاسم داخل "'+P+'"';return}bgr[P]=g.concat([S]);if(moved[S]!==undefined)bim[P+'›'+S]=moved[S];pat=P;pgrade=S}
 else{if(bsub.indexOf(S)>-1){msg.textContent='يوجد قسم فرعي بنفس الاسم في "'+B.name+'" — غيّر اسم أحدهما أولًا';return}
  bsub.push(S);if(inner.length)bgr[S]=inner;Object.keys(moved).forEach(function(k){bim[k]=moved[k]});pat=S}
 var A2=Object.assign({},A,{sub:asub,grades:agr,subImgs:aim}),B2=Object.assign({},B,{sub:bsub,grades:bgr,subImgs:bim});
 if(!fits(A2)||!fits(B2)){msg.textContent='حجم بيانات القسم كبير جدًا';return}
 var list=prods.filter(function(p){return categoryMatch(p,A.id)&&p.sub===S}),btn=el('mvGo');btn.disabled=true;
 await guard(async function(){
  if(db){needEdit();await mat('categories',cats);var ops=[[A2.id,A2,false],[B2.id,B2,false]].map(function(x){return{col:'categories',id:x[0],data:x[1],merge:false}});
   list.forEach(function(p){ops.push({col:'products',id:p.id,data:P?{category:B.id,sub:pat,grade:pgrade}:{category:B.id,sub:S},merge:true})});
   for(var i=0;i<ops.length;i+=400){var b=F.writeBatch(db);ops.slice(i,i+400).forEach(function(o){var r=F.doc(db,o.col,o.id);o.merge?b.set(r,o.data,{merge:true}):b.set(r,o.data)});await b.commit()}}
  [A2,B2].forEach(function(d){var i=cats.findIndex(function(x){return x.id===d.id});if(i>-1)cats[i]=d});
  list.forEach(function(p){p.category=B.id;p.sub=pat;if(P)p.grade=pgrade});
  if(!db)saveLocal();boot();closeM('mvM');toast('✅ تم نقل «'+S+'» إلى «'+B.name+'» ومعه '+list.length+' صنف')});
 btn.disabled=false}
;
/* Admin > الأقسام: live search over main sections, sub-sections and brands. Only shows/hides rows; every button keeps working. */
(function(){var st=document.createElement('style');st.textContent='.cqhit{background:#fff3b0;border-radius:4px;padding:0 3px}';document.head.appendChild(st)})();
function cqn(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim()}
function cqFilter(){var gt=document.getElementById('gt'),inp=document.getElementById('cqS');if(!gt||!inp)return;var q=cqn(inp.value),info=document.getElementById('cqInfo'),rows=[].slice.call(gt.rows),shown=0,hits=0;
 function hit(el,on){if(!el)return;el.classList.toggle('cqhit',!!on)}
 rows.forEach(function(tr){var c1=tr.cells[1];if(!c1)return;
  var nameEl=c1.querySelector(':scope > b'),boxes=[].filter.call(c1.children,function(d){return d.tagName==='DIV'&&d.children[0]&&d.children[0].querySelector('b')});
  [].forEach.call(tr.querySelectorAll('.cqhit'),function(e){e.classList.remove('cqhit')});
  if(!q){tr.style.display='';boxes.forEach(function(b){b.style.display='';[].forEach.call(b.children,function(g){g.style.display=''})});shown++;return}
  var cm=cqn(nameEl&&nameEl.textContent).indexOf(q)>-1,any=false;hit(nameEl,cm);if(cm){any=true;hits++}
  boxes.forEach(function(b){var sh=b.children[0],sn=sh.querySelector('b'),sm=cqn(sn&&sn.textContent).indexOf(q)>-1,gAny=false,gr=[].slice.call(b.children,1);
   gr.forEach(function(g){var gn=g.querySelector('span'),gm=cqn(gn&&gn.textContent).indexOf(q)>-1;hit(gn,gm);if(gm){gAny=true;hits++}g.style.display=(cm||sm||gm)?'':'none'});
   hit(sn,sm);if(sm)hits++;var vis=cm||sm||gAny;b.style.display=vis?'':'none';if(sm||gAny)any=true});
  tr.style.display=(cm||any)?'':'none';if(cm||any)shown++});
 if(!q)cqApplyCollapse();if(info)info.textContent=q?(shown?('النتائج: '+shown+' قسم رئيسي — '+hits+' تطابق'):'لا توجد نتائج مطابقة'):''}
function cqClear(){var i=document.getElementById('cqS');if(!i)return;i.value='';cqFilter();i.focus()}
(function(){var gt=document.getElementById('gt'),q=0;if(!gt)return;try{new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{cqDecorateToggles()}catch(e){}cqFilter()})}).observe(gt,{childList:true,subtree:true})}catch(e){}})();
;
/* Admin UI layer: collapsible categories, stock quick filters and row-level quick save (price + quantity). */
(function(){var s=document.createElement('style');s.textContent='.cq-tg{background:#eef1fb;border:1px solid var(--l);border-radius:8px;width:30px;height:28px;margin-inline-end:6px;font-size:13px;cursor:pointer;color:var(--b)}.cq-tg:hover{background:#dfe6ff}.pf-dirty td{background:#fff8ec!important}.pf-dirty .pf-sv{animation:pfp 1.2s infinite}@keyframes pfp{50%{box-shadow:0 0 0 3px rgba(18,161,80,.35)}}';document.head.appendChild(s)})();
/* ---- collapse ---- */
var CQ={};try{CQ=JSON.parse(localStorage.getItem('ay_cq_col')||'{}')||{}}catch(e){CQ={}}
function cqSaveState(){try{localStorage.setItem('ay_cq_col',JSON.stringify(CQ))}catch(e){}}
function cqRowCid(tr){if(tr.dataset.cid)return tr.dataset.cid;var mc=tr.cells[2]&&tr.cells[2].querySelector('button[onclick^="moveCat("]'),a=mc&&qoArgs(mc,'moveCat');if(a){tr.dataset.cid=a[0];return a[0]}return ''}
function cqBoxes(tr){return [].filter.call(tr.cells[1].children,function(d){return d.tagName==='DIV'&&d.children[0]&&d.children[0].querySelector('b')})}
function cqDecorateToggles(){var gt=document.getElementById('gt');if(!gt)return;[].forEach.call(gt.rows,function(tr){if(tr.cells.length<3||tr.querySelector('.cq-tg'))return;var cid=cqRowCid(tr),nm=tr.cells[1].querySelector(':scope > b');if(!cid||!nm)return;
 var b=document.createElement('button');b.type='button';b.className='cq-tg';b.title='طيّ / فتح الأقسام الفرعية';b.addEventListener('click',function(){CQ[cid]=!CQ[cid];cqSaveState();cqApplyCollapse()});tr.cells[1].insertBefore(b,nm)})}
function cqApplyCollapse(){var gt=document.getElementById('gt');if(!gt)return;var q=document.getElementById('cqS')&&document.getElementById('cqS').value.trim();
 [].forEach.call(gt.rows,function(tr){if(tr.cells.length<3)return;var cid=cqRowCid(tr),col=!!CQ[cid],b=tr.querySelector('.cq-tg');if(b)b.textContent=col?'▶':'▼';if(q)return;cqBoxes(tr).forEach(function(x){x.style.display=col?'none':''})})}
function cqAll(c){var gt=document.getElementById('gt');if(!gt)return;[].forEach.call(gt.rows,function(tr){var cid=cqRowCid(tr);if(cid)CQ[cid]=!!c});cqSaveState();if(document.getElementById('cqS').value)document.getElementById('cqS').value='';cqFilter()}
/* ---- products: quick filters ---- */
var pfMode='';
function pfImg(p){return !!(p.image||(p.images&&p.images.length))}
function pfId(tr){var b=tr.querySelector('button[onclick^="editP("]'),a=b&&qoArgs(b,'editP');return a&&a[0]}
function pfSet(m){pfMode=m;pfApply()}
function pfApply(){var pt=document.getElementById('pt');if(!pt||typeof prods==='undefined')return;
 var z=0,l=0,n=0;prods.forEach(function(p){var s=+p.stock||0;if(!(s>0))z++;if(s<3)l++;if(!pfImg(p))n++});
 var cnt={'':prods.length,zero:z,low:l,noimg:n};[].forEach.call(document.querySelectorAll('#pfChips .pfchip'),function(b){var m=b.dataset.m;b.className='btn sm pfchip '+(m===pfMode?'blue':'gray');b.querySelector('.pfn').textContent='('+cnt[m]+')'});
 var vis=0;[].forEach.call(pt.rows,function(tr){var id=pfId(tr);if(!id)return;var p=prods.find(function(x){return x.id===id});if(!p)return;var s=+p.stock||0,ok=pfMode==='zero'?!(s>0):pfMode==='low'?s<3:pfMode==='noimg'?!pfImg(p):true;tr.style.display=ok?'':'none';if(ok)vis++});
 var i=document.getElementById('pfInfo');if(i)i.textContent=pfMode?('المعروض: '+vis+' صنف'):''}
/* ---- products: quick save (price + quantity in one click) ---- */
function pfDecorate(){var pt=document.getElementById('pt');if(!pt)return;[].forEach.call(pt.rows,function(tr){if(tr.querySelector('.pf-sv'))return;var id=pfId(tr);if(!id)return;var ins=tr.querySelectorAll('input[type=number]');if(ins.length<2)return;
 var pr=ins[0],st=ins[1],last=tr.cells[tr.cells.length-1];pr.removeAttribute('onchange');st.removeAttribute('onchange');
 var b=document.createElement('button');b.type='button';b.className='btn grn sm pf-sv';b.textContent='💾 حفظ';b.title='حفظ السعر والكمية';
 function dirty(){tr.classList.add('pf-dirty')}pr.addEventListener('input',dirty);st.addEventListener('input',dirty);
 function run(){pfSave(id,pr,st,tr)}b.addEventListener('click',run);[pr,st].forEach(function(i){i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();run()}})});
 last.insertBefore(b,last.firstChild);last.insertBefore(document.createTextNode(' '),b.nextSibling)})}
function pfSave(id,pr,st,tr){return guard(async function(){var p=prods.find(function(x){return x.id===id}),a=Number(pr.value),c=Number(st.value);if(!p)return;if(!Number.isFinite(a)||a<0||!Number.isFinite(c)||c<0)return toast('أدخل سعرًا وكمية صحيحين');
 if(a===(+p.price||0)&&c===(+p.stock||0)){tr.classList.remove('pf-dirty');return toast('لا توجد تغييرات للحفظ')}
 await upsert('products',prods,Object.assign({},p,{price:a,stock:c}));tr.classList.remove('pf-dirty');toast('✅ تم حفظ السعر والكمية')})}
(function(){var pt=document.getElementById('pt'),q=0;if(!pt)return;try{new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;pfDecorate();pfApply()})}).observe(pt,{childList:true,subtree:true})}catch(e){}pfDecorate();pfApply()})();
;
/* الأقسام: the main-section form appears only when adding or editing (no permanent duplicate forms). */
function mfOpen(){if(!canEdit()){toast('⛔ سجّل الدخول بحساب المسؤول أولًا');return}resetC();var b=document.getElementById('mfBox');b.style.display='';b.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){el('gn').focus()},250)}
(function(){var _e=window.editC,_r=window.resetC;if(typeof _e!=='function'||typeof _r!=='function')return;
 window.editC=function(){var r=_e.apply(this,arguments),b=document.getElementById('mfBox');if(b){b.style.display='';b.scrollIntoView({behavior:'smooth',block:'center'});try{el('gn').focus()}catch(x){}}return r};
 window.resetC=function(){var r=_r.apply(this,arguments),b=document.getElementById('mfBox');if(b)b.style.display='none';return r}})();
;
/* PWA install: Service Worker + "تثبيت التطبيق" button (UI layer only; store logic untouched). */
(function(){
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(e){console.warn('SW registration failed',e)})})}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredPrompt=e});
window.addEventListener('appinstalled',function(){window.deferredPrompt=null});
var MSG='لتثبيت تطبيق مكتبة اليسر 3M على شاشتك: اضغط على قائمة المتصفح (⋮ أو زر المشاركة) ثم اختر (تثبيت التطبيق / إضافة إلى الشاشة الرئيسية).';
function ensureUI(){if(document.getElementById('pwaGuide'))return;
 var s=document.createElement('style');s.textContent='#pwaGuide{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.6);backdrop-filter:blur(3px)}#pwaGuide.on{display:flex}#pwaGuide .pg{background:#fff;color:#0f172a;border-radius:20px;max-width:420px;width:100%;padding:26px 22px 20px;text-align:center;box-shadow:0 24px 48px -12px rgba(15,23,42,.4);font-family:inherit;line-height:1.8}#pwaGuide .pi{width:60px;height:60px;border-radius:16px;background:#eff6ff;display:grid;place-items:center;font-size:30px;margin:0 auto 10px}#pwaGuide h3{font-size:18px;margin-bottom:8px;color:#1e3a8a}#pwaGuide p{font-size:14.5px}#pwaGuide small{display:block;margin-top:8px;color:#64748b;font-size:12.5px}#pwaGuide button{margin-top:16px;width:100%;background:#1e3a8a;color:#fff;border:0;border-radius:12px;padding:12px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer}';document.head.appendChild(s);
 var d=document.createElement('div');d.id='pwaGuide';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML='<div class="pg"><div class="pi">📲</div><h3>تثبيت تطبيق مكتبة اليسر 3M</h3><p id="pwaMsg"></p><small id="pwaSub"></small><button type="button" id="pwaOk">تمام، فهمت</button></div>';
 document.body.appendChild(d);
 function close(){d.classList.remove('on')}
 d.addEventListener('click',function(e){if(e.target===d)close()});document.getElementById('pwaOk').addEventListener('click',close);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()})}
function guide(){ensureUI();var st=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
 document.getElementById('pwaMsg').textContent=MSG;document.getElementById('pwaSub').textContent=st?'يبدو أن التطبيق مثبّت بالفعل — افتحه من شاشتك الرئيسية.':'';
 document.getElementById('pwaGuide').classList.add('on')}
function install(){var p=window.deferredPrompt;if(p){window.deferredPrompt=null;try{p.prompt()}catch(e){guide()}return}guide()}
window.installPWA=install;
function isInstallBtn(el){if(!el)return false;var oc=el.getAttribute&&el.getAttribute('onclick')||'';return /installPWA/.test(oc)||/^(installBtn|installApp|pwaInstall|btnInstall|install-btn)$/i.test(el.id||'')||(el.matches&&el.matches('button,a,[role=button]')&&(el.textContent||'').indexOf('تثبيت التطبيق')>-1)}
document.addEventListener('click',function(e){var el=e.target&&e.target.closest?e.target.closest('button,a,[role=button]'):null;if(!el||!isInstallBtn(el))return;e.preventDefault();e.stopImmediatePropagation();install()},true);
})();
;
/* v2 additions: bottom-bar state, install banner, admin analytics, inline section rename */
function bnSet(k){}
(function(){var _g=window.go;window.go=function(){var r=_g.apply(this,arguments);bnSet(V.cat==='all'?'home':'cats');return r};
 var d=document.getElementById('dr');if(d)new MutationObserver(function(){if(!d.classList.contains('on'))bnSet(V.cat==='all'?'home':'cats')}).observe(d,{attributes:true,attributeFilter:['class']});
 var t=document.getElementById('trk');if(t)new MutationObserver(function(){if(!t.classList.contains('on'))bnSet(V.cat==='all'?'home':'cats')}).observe(t,{attributes:true,attributeFilter:['class']})})();
function inbClose(){document.getElementById('inb').classList.remove('on');sv('ay_inb_x',Date.now())}
(function(){var st=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true,x=LS('ay_inb_x',0);
 if(st||(x&&Date.now()-x<6048e5))return;setTimeout(function(){if(!document.querySelector('.ov.on'))document.getElementById('inb').classList.add('on')},6000);
 window.addEventListener('appinstalled',function(){document.getElementById('inb').classList.remove('on')})})();
/* admin analytics */
function oDay(o){var v=o.createdAt&&o.createdAt.toDate?o.createdAt.toDate():o.createdAt&&o.createdAt.seconds?new Date(o.createdAt.seconds*1000):new Date(o.date||0);return isNaN(v)?'':v.toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'})}
function ayStats(){var td=new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'}),ok=orders.filter(function(o){return o.status!=='ملغي'}),today=ok.filter(function(o){return oDay(o)===td}),m={};
 ok.forEach(function(o){(o.items||[]).forEach(function(i){m[i.name]=(m[i.name]||0)+(+i.qty||1)})});
 var top=Object.keys(m).sort(function(a,b){return m[b]-m[a]}).slice(0,3).map(function(k,i){return (i+1)+'. '+esc(k)+' ('+m[k]+')'});
 var s=function(i,v){var e=el(i);if(e)e.innerHTML=v};s('sa4',today.length);s('sa6',today.reduce(function(t,o){return t+(+o.total||0)},0)+' ج.م');s('sa5',top.length?top.join('<br>'):'—')}
(function(){var _a=window.adminRender;window.adminRender=function(){var r=_a.apply(this,arguments);try{ayStats()}catch(e){console.warn(e)}return r}})();
function ordersCSV(){if(!canEdit())return toast('⛔ سجّل الدخول بحساب المسؤول أولًا');if(!orders.length)return toast('لا توجد طلبات للتصدير');
 csvDown('طلبات_مكتبة_اليسر.csv',[['رقم الطلب','التاريخ','العميل','الهاتف','العنوان','الدفع','الأصناف','الإجمالي','الحالة']].concat(orders.map(function(o){return [o.orderId,o.date,o.name,o.phone,o.address,o.payment,(o.items||[]).map(function(i){return i.name+' ×'+i.qty}).join(' | '),o.total,o.status||'جديد']})))}
/* inline rename in the sections table */
function rnEl(btn){var td=btn.closest('td'),tr=btn.closest('tr');if(td&&tr&&td===tr.cells[2])return tr.cells[1].querySelector(':scope > b,:scope > .cq-tg ~ b');return btn.parentNode.querySelector(':scope > b,:scope > span')}
function rnEdit(btn){var e=rnEl(btn);if(!e||e.querySelector('.rn-in'))return;var m=e.textContent.match(/^([📁📂]\s*)?(.*)$/u),pre=m[1]||'',nm=(m[2]||'').trim();e.dataset.old=nm;e.innerHTML=esc(pre)+'<input class="fi rn-in" value="'+esc(nm)+'" maxlength="80" aria-label="الاسم الجديد">';var i=e.querySelector('input');i.focus();i.select();toast('✏ عدّل الاسم ثم اضغط 💾 حفظ',2200)}
async function rnSave(btn,cid,s,g){var e=rnEl(btn),i=e&&e.querySelector('.rn-in');if(!i)return toast('اضغط ✏ تعديل أولًا لتغيير الاسم');var nm=i.value.trim();if(!nm)return toast('اكتب الاسم');if(nm===e.dataset.old)return toast('لم يتغير الاسم');
 if(!canEdit())return toast('⛔ سجّل الدخول بحساب المسؤول أولًا');var f=el('fdm');f.style.visibility='hidden';editFolder(cid,s,g);el('fdn').value=nm;try{await fdSave()}finally{closeM('fdm');f.style.visibility=''}}
;
document.documentElement.style.setProperty('--wm','url("'+document.querySelector('link[rel="icon"]').href+'")');
/* ===== Multi-page glue ===== */
(function(){var r=window.render;window.render=function(){var x=r.apply(this,arguments);
 if(window.PAGE&&PAGE.home){var show=V.q||V.wish||V.cat!=='all'||V.all,f=document.querySelector('.fb'),mo=document.getElementById('more');if(f)f.style.display=show?'':'none';el('grid').style.display=show?'':'none';if(mo&&!show)mo.style.display='none'}
 return x}})();
(function(){if(!/[?&]admin=1(&|$)/.test(location.search))return;document.querySelectorAll('.pgnav a,.bn a').forEach(function(a){a.href+= (a.href.indexOf('?')<0?'?':'&')+'admin=1'})})();
/* ===== بوابات الصفحة الرئيسية: معرض صور متحرك + تعديل وحفظ في Firebase (settings/store_config → S.gateways) ===== */
const GW_DEF=[
 {id:'books',href:'books.html',title:'الكتب',desc:'كتب خارجية • لغات • أزهر',imgs:['assets/covers/azhar-wide.webp','assets/covers/languages-main.webp','assets/covers/azhar-books.webp']},
 {id:'stationery',href:'stationery.html',title:'الأدوات المدرسية والمكتبية',desc:'كشاكيل • أقلام • ورق • ملفات',imgs:['assets/covers/school-tools-main.webp','assets/covers/notebook-spiral.webp','assets/covers/school-pens.webp']},
 {id:'gifts',href:'gifts-toys.html',title:'الألعاب والهدايا',desc:'ألعاب • دباديب • ساعات • برفانات',imgs:['assets/covers/gift-teddies.webp','assets/covers/gift-watches.webp','assets/covers/gift-perfumes.webp']},
 {id:'printing',href:'printing.html',title:'التصوير والطباعة',desc:'حاسبة أونلاين • جملة للمدارس',imgs:['assets/covers/printing-photocopy.webp','assets/covers/printing-color.webp','assets/covers/printing-binding.webp']}];
if(!S.gateways){const c=LS('ay_gw',null);if(c&&typeof c==='object')S.gateways=c}
const gwList=()=>GW_DEF.map(d=>{const o=(S.gateways&&S.gateways[d.id])||{},im=gimgs(o.imgs).slice(0,3);return{...d,title:o.title||d.title,desc:o.desc!==undefined?o.desc:d.desc,imgs:im.length?im:d.imgs}});
let gwSig='',gwCur=null;
function renderGateways(){const box=document.querySelector('.gw');if(!box)return;const ed=!!canEdit(),L=gwList(),sig=JSON.stringify([L,ed]);if(sig===gwSig)return;gwSig=sig;
 box.innerHTML=L.map(g=>`<a class="gwc" href="${g.href}" aria-label="${esc(g.title)}"><div class="gwm">${g.imgs.map((s,i)=>`<img class="${i?'':'on'}" src="${esc(s)}" alt="${esc(g.title)}" loading="${i?'lazy':'eager'}" onerror="gwBad(this)">`).join('')}<div class="gwd">${g.imgs.map((s,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>${ed?`<button type="button" class="gwe" onclick="event.preventDefault();event.stopPropagation();gwEdit('${g.id}')">✏️ تعديل البوابة</button>`:''}<div class="gwt"><h3>${esc(g.title)}</h3>${g.desc?`<p>${esc(g.desc)}</p>`:''}</div></div></a>`).join('')}
function gwBad(i){const m=i.parentNode;i.remove();if(m&&!m.querySelector('img.on')){const f=m.querySelector('img');if(f)f.classList.add('on')}gwDots(m)}
function gwDots(m){const im=[...m.querySelectorAll('img')],d=m.querySelector('.gwd');if(!d)return;d.innerHTML=im.map(x=>`<i class="${x.classList.contains('on')?'on':''}"></i>`).join('');d.style.display=im.length>1?'':'none'}
setInterval(function(){if(document.hidden)return;document.querySelectorAll('.gwm').forEach(function(m){var im=m.querySelectorAll('img');if(im.length<2)return;var k=[].findIndex.call(im,function(x){return x.classList.contains('on')});im.forEach(function(x){x.classList.remove('on')});im[(k+1)%im.length].classList.add('on');gwDots(m)})},3500);
(function(){var r=window.renderHero;window.renderHero=function(){var x=r.apply(this,arguments);try{renderGateways()}catch(e){console.warn(e)}return x};
 var a=window.adminRender;if(a)window.adminRender=function(){var x=a.apply(this,arguments);try{renderGateways()}catch(e){}return x}})();
function gwEdit(id){if(!canEdit())return toast('⛔ سجّل الدخول بحساب المسؤول أولًا');gwOpen(id)}
function gwOpen(id){const g=gwList().find(x=>x.id===id);if(!g)return;gwCur={id,imgs:[...g.imgs,'','',''].slice(0,3)};
 if(!el('gwm')){const d=document.createElement('div');d.className='ov';d.id='gwm';d.setAttribute('onclick',"if(event.target===this)closeM('gwm')");
  d.innerHTML='<div class="md" style="max-width:580px"><button class="x" onclick="closeM(\'gwm\')" aria-label="إغلاق">✕</button><h2>✏️ تعديل البوابة</h2><small id="gwid" style="color:var(--m)"></small><label style="display:block;margin-top:10px;font-weight:700">عنوان البوابة</label><input id="gwt" class="fi" maxlength="60"><label style="display:block;margin-top:10px;font-weight:700">الوصف المختصر</label><input id="gwd" class="fi" maxlength="90"><div style="margin:12px 0 4px;font-weight:800">🖼 صور البوابة (حتى 3 صور تتبدل تلقائياً — يفضّل 16:9)</div><div id="gwsl"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn red" onclick="gwSave()">💾 حفظ</button><button class="btn gray" onclick="gwDefault()">↺ استرجاع الافتراضي</button><button class="btn gray" onclick="closeM(\'gwm\')">إلغاء</button></div></div>';document.body.appendChild(d)}
 el('gwid').textContent=g.href;el('gwt').value=g.title;el('gwd').value=g.desc||'';gwSlots();openM('gwm')}
function gwSlots(){el('gwsl').innerHTML=gwCur.imgs.map((s,i)=>`<div style="display:flex;gap:8px;align-items:center;margin:8px 0;background:#fff;border:1.5px dashed var(--l);border-radius:12px;padding:8px"><div style="width:84px;height:47px;border-radius:8px;overflow:hidden;background:#eef1fb;flex:0 0 auto">${s?`<img src="${esc(s)}" alt="" style="width:100%;height:100%;object-fit:cover" onerror="this.remove()">`:''}</div><input class="fi" style="flex:1;min-width:0" placeholder="لصق رابط صورة (اختياري)" value="${s&&!s.startsWith('data:')?esc(s):''}" oninput="gwCur.imgs[${i}]=this.value.trim()"><label class="btn gray sm" style="margin:0;cursor:pointer">📁 رفع<input type="file" accept="image/*" hidden onchange="gwFile(${i},this)"></label><button type="button" class="btn gray sm" onclick="gwCur.imgs[${i}]='';gwSlots()" aria-label="حذف">🗑</button></div>`).join('')}
function gwFile(i,inp){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;shrink(f,600,55000).then(function(d){gwCur.imgs[i]=d;gwSlots();toast('تم تجهيز الصورة وضغطها')}).catch(function(m){toast(typeof m==='string'?m:'تعذر تجهيز الصورة')})}
async function gwPersist(g){const tmp={...S,gateways:g};if(JSON.stringify(tmp).length>900000)return toast('⚠ حجم الصور كبير. استخدم روابط خارجية لبعض الصور أو احذف صورة.'),false;
 S.gateways=g;if(db)await F.setDoc(F.doc(db,'settings','store_config'),{gateways:g},{mergeFields:['gateways']});sv('ay_gw',g);saveLocal();gwSig='';renderGateways();return true}
const gwSave=()=>guard(async()=>{if(!gwCur)return;const g={...(S.gateways||{})};g[gwCur.id]={title:el('gwt').value.trim(),desc:el('gwd').value.trim(),imgs:gwCur.imgs.filter(Boolean).slice(0,3)};if(await gwPersist(g)){closeM('gwm');toast('✅ تم حفظ البوابة')}});
const gwDefault=()=>guard(async()=>{if(!gwCur||!confirm('استرجاع العنوان والصور الافتراضية لهذه البوابة؟'))return;const g={...(S.gateways||{})};delete g[gwCur.id];if(await gwPersist(g)){closeM('gwm');toast('تم استرجاع الافتراضي')}});
(function gwListen(n){try{if(F&&db&&F.onSnapshot){F.onSnapshot(F.doc(db,'settings','store_config'),function(s){var d=s.exists()?s.data():null;if(d&&d.gateways){S.gateways=d.gateways;sv('ay_gw',d.gateways);renderGateways()}},function(){});return}}catch(e){}if(n<80)setTimeout(function(){gwListen(n+1)},500)})(0);
(function(){var a=window.adminRender;if(a)window.adminRender=function(){var r=a.apply(this,arguments);autoAddCats();return r}})();
(function ensureFbFooter(){const g=document.querySelector('footer .g');if(!g||document.getElementById('fbPageBox'))return;
 const box=document.createElement('div');box.id='fbPageBox';box.innerHTML='<h3>صفحتنا على فيسبوك</h3><p>تابع صفحتنا الرسمية لتصلك أحدث العروض والكتب.</p>';
 let a=g.querySelector('a.ffbk');if(!a){a=document.createElement('a');a.className='ffbk';a.textContent='تابعنا على فيسبوك'}
 a.href=FB_PAGE;a.target='_blank';a.rel='noopener noreferrer';box.appendChild(a);
 const contact=[...g.children].find(d=>/تواصل معنا/.test(d.textContent));if(contact&&contact.nextSibling)g.insertBefore(box,contact.nextSibling);else g.appendChild(box)})();
/* Firebase SDK (was an inline module script) */
(async function(){try{var B='https://www.gstatic.com/firebasejs/10.12.2/',m=await Promise.all(['firebase-app','firebase-firestore','firebase-functions','firebase-app-check','firebase-auth'].map(function(n){return import(B+n+'.js')}));
 window.firebaseModules=Object.assign({initializeApp:m[0].initializeApp},m[1],m[2],m[3],m[4]);window.dispatchEvent(new Event('firebase-loaded'))}catch(e){console.error('Firebase load failed',e)}})();
