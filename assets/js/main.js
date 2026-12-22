
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fmt=n=>n.toLocaleString("en-US")+" ج.م";
const WA="201067321531";

/* ---------- data ---------- */
const SKINS={dry:"جافة",oily:"دهنية",comb:"مختلطة",sens:"حساسة",all:"كل أنواع البشرة"};
const CATS={all:"الكل",cleanser:"غسول",serum:"سيروم",moist:"مرطب",sun:"واقي شمس",mask:"ماسك",body:"عناية بالجسم",hair:"عناية بالشعر"};
/* shape: pump|dropper|jar|tube|bottle|packet ; c: [body, cap, label] */
const PRODUCTS=[
{id:1,name:"غسول لطيف بالبانثينول",cat:"cleanser",price:320,old:390,size:"150 مل",skin:["dry","sens"],stock:"in",shape:"pump",c:["#f3e3d3","#6e2233","#fffaf2"],bg:"#f7ecdd",
 desc:"غسول كريمي ينضّف من غير ما ينشّف، ويترك البشرة هادية ومرتاحة بعد الغسيل.",
 ing:"بانثينول، جلسرين، مستخلص البابونج. خالٍ من العطور القوية.",
 use:"صباحًا ومساءً على بشرة مبللة، دلّكي بلطف 30 ثانية واشطفي بماء فاتر."},
{id:2,name:"غسول جل بالشاي الأخضر",cat:"cleanser",price:295,old:350,size:"150 مل",skin:["oily","comb"],stock:"in",shape:"pump",c:["#dfe5d2","#5c7a4e","#fffaf2"],bg:"#eef0e4",
 desc:"جل خفيف يوازن إفراز الدهون وينضّف المسام من غير إحساس بالشد.",
 ing:"مستخلص الشاي الأخضر، نياسيناميد، ألوفيرا.",
 use:"صباحًا ومساءً، رغوة خفيفة على الوجه كله مع تركيز على منطقة الأنف والجبهة."},
{id:3,name:"سيروم فيتامين C للإشراق",cat:"serum",price:545,old:650,size:"30 مل",skin:["all"],stock:"in",shape:"dropper",c:["#f6d9b8","#6e2233","#fffaf2"],bg:"#f9efdd",
 desc:"قطرات خفيفة تدي البشرة مظهرًا أكثر إشراقًا وحيوية مع الاستخدام المنتظم.",
 ing:"فيتامين C، فيتامين E، حمض الفيروليك.",
 use:"صباحًا بعد الغسول، 3–4 قطرات على الوجه والرقبة، ثم المرطب وواقي الشمس."},
{id:4,name:"سيروم نياسيناميد 10%",cat:"serum",price:495,old:0,size:"30 مل",skin:["oily","comb"],stock:"in",shape:"dropper",c:["#e9d5dd","#6e2233","#fffaf2"],bg:"#f6e9ee",
 desc:"يساعد على تقليل مظهر المسام واللمعان، ويوحّد مظهر لون البشرة تدريجيًا.",
 ing:"نياسيناميد 10%، زنك، بانثينول.",
 use:"مساءً بعد الغسول، قطرات على المناطق الدهنية أو الوجه كله."},
{id:5,name:"سيروم هيالورونيك مرطّب",cat:"serum",price:520,old:610,size:"30 مل",skin:["dry","sens","all"],stock:"in",shape:"dropper",c:["#dce6ea","#46606e","#fffaf2"],bg:"#e9eff1",
 desc:"ترطيب عميق بملمس مائي خفيف، يمتص بسرعة ويناسب تحت المكياج.",
 ing:"حمض هيالورونيك بثلاثة أوزان، جلسرين، ماء ورد.",
 use:"صباحًا ومساءً على بشرة رطبة قليلًا، واتبعيه بالمرطب لحبس الرطوبة."},
{id:6,name:"كريم مرطب بالسيراميد",cat:"moist",price:430,old:510,size:"50 مل",skin:["dry","sens"],stock:"in",shape:"jar",c:["#f2ddd1","#6e2233","#fffaf2"],bg:"#f8ece2",
 desc:"كريم غني يغذّي البشرة الجافة ويدعم حاجزها الطبيعي من غير إحساس دهني تقيل.",
 ing:"سيراميد، زبدة الشيا، سكوالان، بانثينول.",
 use:"صباحًا ومساءً كآخر خطوة، كمية بحجم حبة البازلاء للوجه والرقبة."},
{id:7,name:"جل مرطب خفيف",cat:"moist",price:375,old:0,size:"50 مل",skin:["oily","comb"],stock:"in",shape:"jar",c:["#d8e4d8","#5c7a4e","#fffaf2"],bg:"#ebf1ea",
 desc:"ترطيب مائي سريع الامتصاص، يترك البشرة منتعشة من غير لمعان.",
 ing:"ألوفيرا، هيالورونيك، مستخلص الخيار.",
 use:"صباحًا ومساءً، طبقة رقيقة على الوجه كله."},
{id:8,name:"واقي شمس SPF 50 غير مرئي",cat:"sun",price:460,old:540,size:"50 مل",skin:["all"],stock:"low",shape:"tube",c:["#fbeed3","#c98a2d","#fffaf2"],bg:"#faf1de",
 desc:"حماية عالية بملمس خفيف لا يترك أثرًا أبيض، ويناسب الاستخدام اليومي تحت المكياج.",
 ing:"فلاتر حماية واسعة الطيف UVA/UVB، فيتامين E، ألوفيرا.",
 use:"آخر خطوة صباحًا قبل الخروج بـ15 دقيقة، ويُجدَّد كل ساعتين مع التعرض المباشر."},
{id:9,name:"ماسك الطين الوردي",cat:"mask",price:340,old:410,size:"75 مل",skin:["oily","comb"],stock:"in",shape:"jar",c:["#eec9c4","#8a4a52","#fffaf2"],bg:"#f8e9e6",
 desc:"ماسك طيني لطيف يمتص الدهون الزائدة وينعّم ملمس البشرة في عشر دقائق.",
 ing:"طين وردي، ماء ورد، جلسرين.",
 use:"مرة أو مرتين أسبوعيًا، طبقة متوسطة 10 دقائق ثم اشطفي قبل ما ينشف تمامًا."},
{id:10,name:"ماسك ورقي مرطّب — 5 قطع",cat:"mask",price:240,old:300,size:"5 × 25 مل",skin:["all","dry","sens"],stock:"out",shape:"packet",c:["#f2ddd1","#c98a7d","#fffaf2"],bg:"#f8ece2",
 desc:"خمسة ماسكات ورقية مشبعة بسيروم مرطّب، لجرعة نعومة سريعة قبل المناسبات.",
 ing:"هيالورونيك، بانثينول، مستخلص الورد.",
 use:"على بشرة نظيفة 15 دقيقة، ثم دلّكي بقية السيروم حتى يمتص."},
{id:11,name:"لوشن جسم بالورد والمخمل",cat:"body",price:410,old:480,size:"250 مل",skin:["all","dry"],stock:"in",shape:"bottle",c:["#f3d9d2","#6e2233","#fffaf2"],bg:"#f9ece7",
 desc:"لوشن جسم سريع الامتصاص بعطر ورد هادئ، يترك الجلد ناعمًا طوال اليوم.",
 ing:"زبدة الشيا، زيت اللوز الحلو، ماء ورد.",
 use:"بعد الشاور على جلد رطب قليلًا، مع تدليك حتى الامتصاص."},
{id:12,name:"سيروم شعر بالأرجان",cat:"hair",price:385,old:450,size:"100 مل",skin:["all"],stock:"in",shape:"pump",c:["#eed9b8","#8a5a2b","#fffaf2"],bg:"#f8efdd",
 desc:"قطرات خفيفة تروّض الهيشان وتدي الشعر لمعة صحية من غير ما تتقّله.",
 ing:"زيت الأرجان، فيتامين E، سيليكون خفيف قابل للغسل.",
 use:"على شعر رطب أو جاف، من منتصف الشعر للأطراف، بعيدًا عن الجذور."},
];
const byId=id=>PRODUCTS.find(p=>p.id===id);

const BUNDLES=[
{id:"b1",tag:"الأكثر طلبًا",hot:true,name:"باقة الروتين الصباحي",desc:"بداية يوم مشرقة وحماية كاملة في ثلاث خطوات.",items:[2,3,8],price:1050},
{id:"b2",tag:"ترطيب عميق",name:"باقة الروتين المسائي",desc:"تنظيف هادئ وترطيب مكثّف يشتغل وانتِ نايمة.",items:[1,5,6],price:1080},
{id:"b3",tag:"قبل المناسبة",name:"باقة العروسة",desc:"إشراق ونعومة للوجه والجسم قبل يومك الكبير.",items:[3,6,9,11],price:1450},
{id:"b4",tag:"وفّري كل شهر",name:"اشتراك فيلورا الشهري",desc:"روتينك الأساسي يوصلك كل شهر بخصم ثابت، وتقدري توقفي أو تلغي في أي وقت.",items:[1,5,7,8],price:899,sub:true},
];
const SHIP={"القاهرة والجيزة":60,"الإسكندرية":75,"الدلتا ومدن القناة":80,"الصعيد":95,"البحر الأحمر وسيناء":110};

/* ---------- product photos (compressed, lazy-loaded) ---------- */
const IMG={1:"assets/img/8566d8d82f.jpg",2:"assets/img/ae45cf8be1.jpg",3:"assets/img/d7517fd4f7.jpg",4:"assets/img/0824ee26e1.jpg",5:"assets/img/5189ed7c6e.jpg",6:"assets/img/777ebbe6f0.jpg",7:"assets/img/a9fd7c9fd7.jpg",8:"assets/img/9686cd9aab.jpg",9:"assets/img/3dbdd22ade.jpg",10:"assets/img/0b2b2e20ec.jpg",11:"assets/img/4114c057e3.jpg",12:"assets/img/648a4a529f.jpg"};
const pimg=p=>`<img src="${IMG[p.id]}" width="640" height="576" loading="lazy" decoding="async" alt="${p.name}">`;

/* ---------- skin tiles ---------- */
const SKIN_TILES=[
 {k:"dry",t:"بشرة جافة",d:"شدّ وقشور أحيانًا، وتحتاج ترطيبًا غنيًا.",bg:"#f2ddd1",col:"#c98a7d"},
 {k:"oily",t:"بشرة دهنية",d:"لمعان ومسام ظاهرة، وتحتاج توازنًا خفيفًا.",bg:"#dfe5d2",col:"#5c7a4e"},
 {k:"comb",t:"بشرة مختلطة",d:"دهنية في منطقة الأنف والجبهة وجافة في الخدود.",bg:"#f6e3c8",col:"#c98a2d"},
 {k:"sens",t:"بشرة حساسة",d:"احمرار سريع، وتحتاج مكونات هادية وبسيطة.",bg:"#e9d5dd",col:"#8a4a62"},
];
$("#skinTiles").innerHTML=SKIN_TILES.map(t=>`
 <button class="tile" data-skin="${t.k}">
   <span class="ic" style="background:${t.bg}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${t.col}" stroke-width="2" stroke-linecap="round"><path d="M12 21c-5-3.5-8-7-8-11a8 8 0 0 1 16 0c0 4-3 7.5-8 11z"/><path d="M12 21V9"/></svg></span>
   <h3>${t.t}</h3><p>${t.d}</p><span class="go">عرض منتجاتها ←</span>
 </button>`).join("");

/* ---------- shop ---------- */
let cat="all", skinFilter=null, query="", sortBy="feat";
$("#catChips").innerHTML=Object.entries(CATS).map(([k,v])=>`<button class="chip${k==="all"?" sel":""}" data-cat="${k}">${v}</button>`).join("");
$("#catChips").addEventListener("click",e=>{
  const b=e.target.closest("[data-cat]"); if(!b)return;
  cat=b.dataset.cat;
  $$("#catChips .chip").forEach(c=>c.classList.toggle("sel",c===b));
  renderGrid();
});
$("#search").addEventListener("input",e=>{query=e.target.value.trim();renderGrid()});
$("#sort").addEventListener("change",e=>{sortBy=e.target.value;renderGrid()});
$("#skinTiles").addEventListener("click",e=>{
  const t=e.target.closest("[data-skin]"); if(!t)return;
  skinFilter=t.dataset.skin; renderGrid();
  $("#shop").scrollIntoView({behavior:"smooth"});
});
function skinLabel(p){return p.skin.includes("all")&&p.skin.length===1?"كل أنواع البشرة":"للبشرة "+p.skin.filter(s=>s!=="all").map(s=>SKINS[s]).join(" و")}
function badge(p){
  if(p.stock==="out")return `<span class="badge out">نفدت الكمية</span>`;
  if(p.stock==="low")return `<span class="badge low">كمية محدودة</span>`;
  if(p.old)return `<span class="badge">خصم ${Math.round((1-p.price/p.old)*100)}%</span>`;
  return "";
}
function renderGrid(){
  const as=$("#activeSkin");
  if(skinFilter){as.className="active-skin show";as.innerHTML=`منتجات البشرة ${SKINS[skinFilter]} <button id="clearSkin" aria-label="إلغاء فلتر نوع البشرة">✕</button>`;
    $("#clearSkin").onclick=()=>{skinFilter=null;renderGrid()};}
  else{as.className="active-skin";as.innerHTML=""}
  let list=PRODUCTS.filter(p=>
    (cat==="all"||p.cat===cat)&&
    (!skinFilter||p.skin.includes(skinFilter)||p.skin.includes("all"))&&
    (!query||(p.name+" "+p.ing+" "+CATS[p.cat]).includes(query)));
  if(sortBy==="asc")list=[...list].sort((a,b)=>a.price-b.price);
  if(sortBy==="desc")list=[...list].sort((a,b)=>b.price-a.price);
  if(sortBy==="disc")list=[...list].sort((a,b)=>((b.old?1-b.price/b.old:0)-(a.old?1-a.price/a.old:0)));
  $("#grid").innerHTML=list.length?list.map(p=>`
   <article class="card">
     <div class="pvis" style="background:${p.bg}">${badge(p)}${pimg(p)}</div>
     <div class="pbody">
       <span class="pcat">${CATS[p.cat]}</span>
       <h3>${p.name}</h3>
       <span class="pskin">${skinLabel(p)}</span>
       <div class="pprice"><b>${fmt(p.price)}</b>${p.old?`<s>${fmt(p.old)}</s>`:""}<span class="size">${p.size}</span></div>
       <div class="pactions">
         <button class="addbtn" data-add="${p.id}" ${p.stock==="out"?"disabled":""}>${p.stock==="out"?"غير متاح حاليًا":"أضيفي للسلة"}</button>
         <button class="qvbtn" data-qv="${p.id}">التفاصيل</button>
       </div>
     </div>
   </article>`).join("")
  :`<div class="empty">لا توجد منتجات مطابقة لبحثك حاليًا. جرّبي كلمة أخرى أو ألغي الفلاتر.</div>`;
}
renderGrid();

/* ---------- routine steps ---------- */
$("#steps").innerHTML=[
 ["01","التنظيف","غسول مناسب لنوع بشرتك يجهّزها لبقية الخطوات من غير ما يجرّدها من رطوبتها.","صباحًا ومساءً"],
 ["02","العلاج","السيروم هو خطوة التركيز: إشراق، توحيد مظهر اللون، أو ترطيب عميق حسب احتياجك.","حسب المنتج"],
 ["03","الترطيب","مرطب يحبس كل اللي قبله ويدعم حاجز البشرة، خفيف للدهنية وغني للجافة.","صباحًا ومساءً"],
 ["04","الحماية","واقي الشمس آخر خطوة صباحًا، وهو أهم خطوة للحفاظ على نتيجة روتينك كله.","كل صباح"],
].map(s=>`<div class="step"><div class="num">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><span class="when">${s[3]}</span></div>`).join("");

/* ---------- bundles ---------- */
$("#bundlesGrid").innerHTML=BUNDLES.map(b=>{
  const sum=b.items.reduce((t,id)=>t+byId(id).price,0);
  return `<article class="bundle${b.hot?" hot":""}">
    <span class="tag">${b.tag}</span><h3>${b.name}</h3><p>${b.desc}</p>
    <ul>${b.items.map(id=>`<li>${byId(id).name}</li>`).join("")}</ul>
    <div class="pprice"><b>${fmt(b.price)}${b.sub?" / شهريًا":""}</b><s>${fmt(sum)}</s></div>
    <button class="addbtn" data-bundle="${b.id}">أضيفي الباقة للسلة</button>
  </article>`}).join("");

/* ---------- FAQ ---------- */
$("#faqList").innerHTML=[
 ["الدفع والشحن إزاي؟","الدفع عند الاستلام نقدًا أو بالمحفظة الإلكترونية. الشحن من 60 إلى 110 ج.م حسب المحافظة، ومجاني للطلبات فوق 1,500 ج.م. التوصيل عادة خلال 2–4 أيام عمل."],
 ["إزاي أعرف الروتين المناسب لبشرتي؟","جاوبي على اختبار البشرة في أعلى الصفحة، وهنقترح لك روتينًا من منتجاتنا حسب نوع بشرتك وأكتر حاجة مضايقاكي، بخصم مجموعة 15%."],
 ["هل المنتجات مناسبة للبشرة الحساسة؟","عندنا خط مخصص للبشرة الحساسة بمكونات هادية مثل البانثينول والسيراميد. وكأي منتج جديد، جرّبي كمية صغيرة على منطقة محدودة أولًا."],
 ["أقدر أستبدل أو أسترجع؟","أيوه، الاستبدال والاسترجاع خلال 14 يومًا من الاستلام للمنتجات غير المفتوحة، وتواصلي معنا على واتساب لترتيب الاستلام."],
 ["الاشتراك الشهري بيتلغي إزاي؟","في أي وقت ومن غير أي رسوم، برسالة واتساب واحدة قبل موعد شحنة الشهر الجديد. وتقدري توقفيه مؤقتًا وتكملي بعدين."],
].map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");

/* ---------- quiz ---------- */
const QUIZ={
 skin:[["dry","جافة"],["oily","دهنية"],["comb","مختلطة"],["sens","حساسة"]],
 concern:[["dull","بهتان وقلة إشراق"],["dryness","جفاف وشدّ"],["oil","دهون ومسام ظاهرة"],["red","احمرار وحساسية"]],
 length:[["simple","بسيط — 3 خطوات"],["full","كامل — 4 خطوات"]],
};
const quizSel={skin:"comb",concern:"dull",length:"full"};
for(const [q,opts] of Object.entries(QUIZ)){
  const box=$(`.opts[data-q="${q}"]`);
  box.innerHTML=opts.map(([v,l])=>`<button class="opt${quizSel[q]===v?" sel":""}" data-v="${v}">${l}</button>`).join("");
  box.addEventListener("click",e=>{
    const b=e.target.closest("[data-v]"); if(!b)return;
    quizSel[q]=b.dataset.v;
    [...box.children].forEach(c=>c.classList.toggle("sel",c===b));
  });
}
function quizRoutine(){
  const cleanser=(quizSel.skin==="oily"||quizSel.skin==="comb")?2:1;
  const serum={dull:3,dryness:5,oil:4,red:5}[quizSel.concern];
  const moist=(quizSel.skin==="oily"||quizSel.skin==="comb")?7:6;
  const ids=[cleanser,serum,moist];
  if(quizSel.length==="full")ids.push(8);
  return ids;
}
$("#quizGo").addEventListener("click",()=>{
  const ids=quizRoutine();
  const sum=ids.reduce((t,id)=>t+byId(id).price,0);
  const total=Math.round(sum*.85);
  const steps=["التنظيف","العلاج","الترطيب","الحماية"];
  $("#quizResult").innerHTML=`
    <h3>روتينك المقترح</h3>
    <p class="hint">للبشرة ${SKINS[quizSel.skin]}، مرتّب بترتيب الاستخدام:</p>
    ${ids.map((id,i)=>{const p=byId(id);return `<div class="qrow">
      <span class="thumb">${pimg(p)}</span>
      <span><b>${p.name}</b><small>خطوة ${i+1} · ${steps[i]}</small></span>
      <span class="pr">${fmt(p.price)}</span></div>`}).join("")}
    <div class="qtotal"><span>الإجمالي بعد خصم 15%</span><span><span class="old">${fmt(sum)}</span><b>${fmt(total)}</b></span></div>
    <button class="btn" id="quizAdd">أضيفي الروتين كله للسلة</button>`;
  $("#quizAdd").addEventListener("click",()=>{
    addToCart({key:"quiz-"+ids.join("-"),name:"روتينك المخصص من اختبار البشرة",sub:ids.map(id=>byId(id).name).join(" + "),price:total,thumb:byId(ids[1])});
  });
});

/* ---------- cart ---------- */
let cart=[];
function addToCart(item){
  const ex=cart.find(i=>i.key===item.key);
  if(ex)ex.qty++; else cart.push({...item,qty:1});
  renderCart(); toast("اتضافت للسلة ✓ "+item.name);
}
function cartTotals(shipKey){
  const sub=cart.reduce((t,i)=>t+i.price*i.qty,0);
  const ship=!cart.length?0:(sub>=1500?0:(SHIP[shipKey]??60));
  return {sub,ship,total:sub+ship};
}
function renderCart(){
  const count=cart.reduce((t,i)=>t+i.qty,0);
  $("#cartCount").textContent=count;
  const body=$("#cartBody");
  if(!cart.length){
    body.innerHTML=`<div class="cart-empty"><p style="font-size:1.1rem;font-weight:700;color:var(--burg2)">سلتك فاضية لسه</p>
      <p>ابدئي باختبار البشرة أو تصفحي المنتجات.</p>
      <button class="btn btn-p" style="margin-top:16px" onclick="closeDrawer();document.getElementById('shop').scrollIntoView({behavior:'smooth'})">تصفحي المنتجات</button></div>`;
    return;
  }
  const gov=body.querySelector("#gov")?.value||"القاهرة والجيزة";
  const {sub,ship,total}=cartTotals(gov);
  body.innerHTML=`
    ${cart.map(i=>`<div class="citem">
      <span class="thumb">${pimg(i.thumb)}</span>
      <span><b>${i.name}</b><small>${i.sub||""}</small>
        <span class="qty"><button data-dec="${i.key}" aria-label="تقليل الكمية">−</button><span>${i.qty}</span><button data-inc="${i.key}" aria-label="زيادة الكمية">+</button></span>
      </span>
      <span class="side"><b>${fmt(i.price*i.qty)}</b><button class="rm" data-rm="${i.key}">حذف</button></span>
    </div>`).join("")}
    ${sub<1500?`<div class="free-note">ضيفي منتجات بـ${fmt(1500-sub)} كمان ويبقى الشحن مجاني</div>`:`<div class="free-note">مبروك، الشحن مجاني لطلبك 🎉</div>`}
    <div class="totals">
      <div><span>المجموع الفرعي</span><span>${fmt(sub)}</span></div>
      <div><span>الشحن</span><span>${ship===0?"مجاني":fmt(ship)}</span></div>
      <div class="grand"><span>الإجمالي عند الاستلام</span><span>${fmt(total)}</span></div>
    </div>
    <form class="checkout" id="checkoutForm">
      <h4>إتمام الطلب</h4>
      <p>املئي بياناتك وهنحوّلك لواتساب لإرسال الطلب جاهزًا، والدفع عند الاستلام.</p>
      <div class="field"><label for="cname">الاسم</label><input id="cname" required placeholder="اسمك الكريم" autocomplete="name"></div>
      <div class="field"><label for="cphone">رقم الموبايل</label><input id="cphone" required inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="tel"></div>
      <div class="field"><label for="gov">المحافظة</label>
        <select id="gov">${Object.entries(SHIP).map(([k,v])=>`<option ${k===gov?"selected":""} value="${k}">${k} — شحن ${v} ج.م</option>`).join("")}</select></div>
      <div class="field"><label for="caddr">العنوان بالتفصيل</label><textarea id="caddr" rows="2" required placeholder="الشارع، رقم العمارة، علامة مميزة"></textarea></div>
      <button type="submit" class="btn wa-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>
        اطلبي عبر واتساب — الدفع عند الاستلام
      </button>
    </form>`;
  body.querySelector("#gov").addEventListener("change",renderCart);
  body.querySelector("#checkoutForm").addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("#cname").value.trim(), phone=$("#cphone").value.replace(/\D/g,""), addr=$("#caddr").value.trim(), g=$("#gov").value;
    if(name.length<2)return toast("من فضلك اكتبي الاسم");
    if(!/^01[0-9]{9}$/.test(phone))return toast("رقم الموبايل لازم يكون 11 رقم ويبدأ بـ01");
    if(addr.length<6)return toast("من فضلك اكتبي العنوان بالتفصيل");
    const t=cartTotals(g);
    const lines=["طلب جديد من موقع VELORA — فيلورا","",
      ...cart.map(i=>`• ${i.name}${i.sub?" ("+i.sub+")":""} × ${i.qty} = ${fmt(i.price*i.qty)}`),"",
      `المجموع الفرعي: ${fmt(t.sub)}`,`الشحن (${g}): ${t.ship===0?"مجاني":fmt(t.ship)}`,`الإجمالي عند الاستلام: ${fmt(t.total)}`,"",
      `الاسم: ${name}`,`الموبايل: ${phone}`,`العنوان: ${addr}، ${g}`];
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`,"_blank");
  });
}
$("#cartBody").addEventListener("click",e=>{
  const inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),rm=e.target.closest("[data-rm]");
  if(inc){cart.find(i=>i.key===inc.dataset.inc).qty++;renderCart()}
  if(dec){const i=cart.find(x=>x.key===dec.dataset.dec);i.qty--;if(i.qty<1)cart=cart.filter(x=>x!==i);renderCart()}
  if(rm){cart=cart.filter(x=>x.key!==rm.dataset.rm);renderCart()}
});
function openDrawer(){$("#drawer").classList.add("open");$("#overlay").classList.add("show");$("#drawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeDrawer(){$("#drawer").classList.remove("open");$("#overlay").classList.remove("show");$("#drawer").setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("#openCart").addEventListener("click",openDrawer);
$("#closeCart").addEventListener("click",closeDrawer);
$("#overlay").addEventListener("click",closeDrawer);
renderCart();

/* ---------- quick view + global add ---------- */
function openQV(p){
  $("#mbox").innerHTML=`
    <button class="xbtn mclose" id="mclose" aria-label="إغلاق التفاصيل">✕</button>
    <div class="mvis" style="background:${p.bg}">${pimg(p)}</div>
    <div class="mbody">
      <span class="pcat">${CATS[p.cat]} · ${skinLabel(p)}</span>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <h5>المكونات الأساسية</h5><p class="txt">${p.ing}</p>
      <h5>طريقة الاستخدام</h5><p class="txt">${p.use}</p>
      <h5>الحجم والتوفر</h5><p class="txt">${p.size} · ${p.stock==="out"?"نفدت الكمية حاليًا":p.stock==="low"?"كمية محدودة متبقية":"متوفر"}</p>
      <div class="pprice"><b>${fmt(p.price)}</b>${p.old?`<s>${fmt(p.old)}</s><span class="size">وفّري ${fmt(p.old-p.price)}</span>`:""}</div>
      <div class="pactions"><button class="addbtn" data-add="${p.id}" ${p.stock==="out"?"disabled":""}>${p.stock==="out"?"غير متاح حاليًا":"أضيفي للسلة"}</button></div>
    </div>`;
  $("#modal").classList.add("open");$("#modal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
  $("#mclose").addEventListener("click",closeQV);
}
function closeQV(){$("#modal").classList.remove("open");$("#modal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("#mback").addEventListener("click",closeQV);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeQV();closeDrawer()}});
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]"),qv=e.target.closest("[data-qv]"),bun=e.target.closest("[data-bundle]");
  if(add&&!add.disabled){const p=byId(+add.dataset.add);
    addToCart({key:"p"+p.id,name:p.name,sub:p.size,price:p.price,thumb:p});}
  if(qv)openQV(byId(+qv.dataset.qv));
  if(bun){const b=BUNDLES.find(x=>x.id===bun.dataset.bundle);
    addToCart({key:b.id,name:b.name,sub:b.items.map(id=>byId(id).name).join(" + ")+(b.sub?" — اشتراك شهري":""),price:b.price,thumb:byId(b.items[0])});}
});

/* ---------- toast + ---------- */
let toastT;
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2600)}
