const M=[
["entrees","Entrées",`Salade césar PM|850
Camembert pané|850|Salade verte et sauce miel
Hmiss|900
Salade fermière|1100
Croquettes de viande au miel|1100
Salade de poulpe|1200
Nems poulet|1200
Salade césar GM|1200
Raviolis maison au poisson|1200
Carpaccio de bœuf et copeaux de parmesan|1550
Burrata|1800
Foie gras de canard|1950|Chantilly de figues et ses toasts
Tartine saumon avocat|2400
Calamar sauté à l’ail|2800`],
["plats","Plats",`Chicken burger|900|Avec frites
Burger du chef|1000|Avec frites
Escalope de poulet grillée|1400|Riz, légumes
Escalope milanaise, crème fromagère|1600|Riz, légumes
Émincé de poulet aux champignons frais|1600|Riz
Poulet mariné grillé|1600|Écrasé de pomme de terre
Escalope de poulet gratinée|1800|Spaghetti sauce tomate
Cordon bleu, crème fromagère|2000|Spaghetti sauce tomate
Steak & Cheese|2200
Poulpe grillé|2300|Écrasé de pomme de terre
Sépia en sauce|2500
Daurade, cuisson au choix|2500|Purée de pomme de terre, poêlée de fenouil
Risotto aux crevettes|2500
Assiette du boucher|2600
Entrecôte|2700|Frites, salade
Noisette d’agneau|2900|Purée, poêlée de fenouil
Tigre qui pleure|2900|Filet de bœuf mariné, gratin de pomme de terre, salade
Paella|3500
T-bone de bœuf|3900|3 accompagnements du chef
Côte de bœuf|4200|3 accompagnements du chef`],
["mechouis","Méchouis",`Méchoui de bœuf|2800
Méchoui d’agneau au feu de bois|3800`],
["pizzas","Pizzas",`Margherita|550|Sauce tomate, mozzarella, basilic
Marinara (sans fromage)|600|Tomate écrasée, ail, basilic
Napolitaine|750|Sauce tomate, mozzarella, anchois, olives, câpres
Poulet|800|Sauce tomate, poulet, mozzarella
Thon|800|Sauce tomate, mozzarella, thon
Végétarienne|850|Sauce tomate, mozzarella, champignons, poivrons, oignons, tomate fraîche, olives
Poulet à la crème|900|Crème fraîche, mozzarella, poulet
Champignons frais|900
Poulet fumé|950|Sauce tomate, mozzarella, crème fraîche, poulet fumé
Viande hachée|950|Sauce tomate, mozzarella, viande hachée
Viande fumée|1000|Sauce tomate, mozzarella, viande fumée
Carne|1050
Quatre fromages|1100|Sauce tomate, crème fraîche, mozzarella, camembert, roquefort, gruyère
Orientale|1100|Sauce tomate, mozzarella, viande hachée, merguez, poivron
Fermière|1300
Campagnarde|1400
Mexicaine|1600
Buffalo|1800
Saumon fumé|2000|Crème fraîche, mozzarella, saumon fumé, citron
Crevettes|2200|Sauce tomate, mozzarella, crevettes fraîches
Fruits de mer|2200|Sauce tomate, mozzarella, crevettes, poulpe, moules, persil`],
["pates","Pâtes",`Tagliatelle poulet champignons frais|1400
Spaghetti bolognaise|1400
Raviolis frais au fromage|1800
Tagliatelle au saumon|2000
Linguine scoglio|2800|Crevettes, poulpes, moules`],
["desserts","Desserts",`Mousse au chocolat|550
Tarte du jour|550
Crème caramel|600
Crème brûlée vanille|600
Tarte au citron meringuée|600
Fondant au chocolat|600
Tiramisu classique|650
Pavé Nutella banane|700
Tiramisu Kinder Bueno|700
Nougat glacé noix pistache|800
Cheesecake Dubai|900`],
["mojitos","Mojitos",`Classique|500
Cuba Libre|550|Coca-Cola
Straw|600|Fraise
Golden|600|Fruits de la passion`],
["boissons","Boissons",`Eau minérale|50
Hamoud blanche|150
Selecto|150
Coca-Cola 1 L|250
Jus d’orange pressé|500
Cocktail du jour|500
Red Bull|1000
Thé infusion|200
Thé maison|200
Café expresso|250
Café double expresso|500`]];

// Add dish pictures here, for example "Margherita":"data:image/png;base64,..."
const PHOTOS={};
const $=id=>document.getElementById(id);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').toLowerCase();
for(const [id,title,list] of M){
  $('chips').insertAdjacentHTML('beforeend',`<a href="#${id}">${title}</a>`);
  const rows=list.split('\n').map(l=>{const [n,p,d]=l.split('|');
    return `<div class="d" data-s="${norm(title+' '+n+' '+(d||''))}">${PHOTOS[n]?`<img src="${PHOTOS[n]}" alt="">`:''}<div class="r"><span>${n}</span><u></u><b>${Number(p).toLocaleString('fr-FR')} DA</b></div>${d?`<small>${d}</small>`:''}</div>`}).join('');
  $('menu').insertAdjacentHTML('beforeend',`<section id="${id}"><h2>${title}</h2>${rows}</section>`);
}
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
  for(const a of $('chips').children){const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);
    if(on)$('chips').scrollTo({left:a.offsetLeft-$('chips').offsetLeft-60,behavior:'smooth'})}}),{rootMargin:'-35% 0px -60% 0px'});
document.querySelectorAll('section').forEach(s=>spy.observe(s));
$('q').addEventListener('input',e=>{const q=norm(e.target.value.trim());let total=0;
  for(const s of document.querySelectorAll('section')){let n=0;
    for(const d of s.querySelectorAll('.d')){d.hidden=!d.dataset.s.includes(q);if(!d.hidden)n++}
    s.hidden=!n;total+=n}
  $('none').hidden=total>0});

// Ma sélection: a list to show the waiter (nothing is sent)
const items={},pre={pizzas:'Pizza ',mojitos:'Mojito '};
let cart={};
try{cart=JSON.parse(localStorage.getItem('sel'))||{}}catch(e){}
document.querySelectorAll('section .d').forEach(d=>{
  const sec=d.closest('section').id,n=d.querySelector('.r span').textContent,k=sec+'|'+n;
  items[k]={n:(pre[sec]||'')+n,price:+d.querySelector('b').textContent.replace(/\D/g,'')};
  d.querySelector('.r').insertAdjacentHTML('beforeend',`<button class="add" data-k="${k}" aria-label="Ajouter ${n}">+</button>`);
});
let L={sel:'Ma sélection',empty:'Votre sélection est vide.'};
function draw(){
  let count=0,total=0,rows='';
  for(const [k,q] of Object.entries(cart)){
    const it=items[k];if(!it){delete cart[k];continue}
    count+=q;total+=q*it.price;
    rows+=`<li><span>${q} × ${it.n}${it.fr&&it.fr!==it.n?`<br><small>${it.fr}</small>`:''}</span><button class="add" data-minus="${k}" aria-label="Retirer">−</button><button class="add" data-k="${k}" aria-label="Ajouter">+</button></li>`;
  }
  const t=total.toLocaleString('fr-FR')+' DA';
  $('list').innerHTML=rows||`<li>${L.empty}</li>`;
  $('total').textContent=t;
  $('bar').textContent=`${L.sel} (${count}) : ${t}`;
  $('bar').hidden=!count;
  try{localStorage.setItem('sel',JSON.stringify(cart))}catch(e){}
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-k],[data-minus]');if(!b)return;
  const k=b.dataset.k||b.dataset.minus;
  cart[k]=(cart[k]||0)+(b.dataset.k?1:-1);
  if(cart[k]<1)delete cart[k];
  draw();status();
});
$('bar').onclick=()=>$('sheet').showModal();
draw();

// Each placemat slides in the first time it appears
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const rv=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
    e.target.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'});
    rv.unobserve(e.target)}));
  document.querySelectorAll('section').forEach(x=>rv.observe(x));
}

// Languages: French, English, Arabic
const TR={"entrees":[["Small Caesar salad","سلطة سيزر صغيرة","",""],["Breaded camembert","كامومبير مقلي","Green salad, honey sauce","سلطة خضراء وصلصة العسل"],["Hmiss (grilled pepper salad)","حميس","",""],["Farmhouse salad","سلطة المزرعة","",""],["Honey meat croquettes","كروكيت اللحم بالعسل","",""],["Octopus salad","سلطة الأخطبوط","",""],["Chicken spring rolls","نيم بالدجاج","",""],["Large Caesar salad","سلطة سيزر كبيرة","",""],["Homemade fish ravioli","رافيولي السمك المنزلي","",""],["Beef carpaccio with parmesan","كارباتشيو البقر بالبارميزان","",""],["Burrata","بوراتا","",""],["Duck foie gras","كبد البط","Fig cream and toast","كريمة التين وخبز محمص"],["Salmon avocado toast","توست السلمون والأفوكادو","",""],["Garlic sautéed squid","كالامار بالثوم","",""]],"plats":[["Chicken burger","برغر الدجاج","With fries","مع البطاطا المقلية"],["Chef’s burger","برغر الشيف","With fries","مع البطاطا المقلية"],["Grilled chicken escalope","إسكالوب دجاج مشوي","Rice, vegetables","أرز وخضر"],["Milanese escalope, cheese cream","إسكالوب ميلانيز بكريمة الجبن","Rice, vegetables","أرز وخضر"],["Sliced chicken with mushrooms","شرائح دجاج بالفطر","Rice","أرز"],["Marinated grilled chicken","دجاج متبل مشوي","Mashed potato","بطاطا مهروسة"],["Chicken escalope au gratin","إسكالوب دجاج غراتان","Spaghetti, tomato sauce","سباغيتي بصلصة الطماطم"],["Cordon bleu, cheese cream","كوردون بلو بكريمة الجبن","Spaghetti, tomato sauce","سباغيتي بصلصة الطماطم"],["Steak & cheese","ستيك بالجبن","",""],["Grilled octopus","أخطبوط مشوي","Mashed potato","بطاطا مهروسة"],["Cuttlefish in sauce","سيبيا بالصلصة","",""],["Sea bream, cooked your way","سمك الدوراد بالطهي المفضل","Mashed potato, pan-fried fennel","بطاطا مهروسة وشمر"],["Shrimp risotto","ريزوتو الجمبري","",""],["Butcher’s platter","طبق الجزار","",""],["Rib-eye steak","أنتركوت","Fries, salad","بطاطا مقلية وسلطة"],["Lamb noisette","قطع لحم الخروف","Mash, pan-fried fennel","بطاطا مهروسة وشمر"],["Crying tiger","النمر الباكي","Marinated beef fillet, potato gratin, salad","فيليه بقر متبل وغراتان بطاطا وسلطة"],["Paella","باييلا","",""],["T-bone steak","ستيك تي بون","3 sides from the chef","ثلاثة أطباق جانبية"],["Rib of beef","ضلع البقر","3 sides from the chef","ثلاثة أطباق جانبية"]],"mechouis":[["Beef méchoui","مشوي لحم البقر","",""],["Wood-fired lamb méchoui","مشوي لحم الخروف على الحطب","",""]],"pizzas":[["Margherita","مارغريتا","Tomato, mozzarella, basil","طماطم وموزاريلا وريحان"],["Marinara (no cheese)","مارينارا بدون جبن","Tomato, garlic, basil","طماطم وثوم وريحان"],["Neapolitan","نابوليتان","Tomato, mozzarella, anchovies, olives, capers","طماطم وموزاريلا وأنشوفة وزيتون وكبار"],["Chicken","دجاج","Tomato, chicken, mozzarella","طماطم ودجاج وموزاريلا"],["Tuna","تونة","Tomato, mozzarella, tuna","طماطم وموزاريلا وتونة"],["Vegetarian","نباتية","Tomato, mozzarella, mushrooms, peppers, onion, fresh tomato, olives","طماطم وموزاريلا وفطر وفلفل وبصل وزيتون"],["Creamy chicken","دجاج بالكريمة","Cream, mozzarella, chicken","كريمة وموزاريلا ودجاج"],["Fresh mushrooms","فطر طازج","",""],["Smoked chicken","دجاج مدخن","Tomato, mozzarella, cream, smoked chicken","طماطم وموزاريلا وكريمة ودجاج مدخن"],["Minced meat","لحم مفروم","Tomato, mozzarella, minced meat","طماطم وموزاريلا ولحم مفروم"],["Smoked meat","لحم مدخن","Tomato, mozzarella, smoked meat","طماطم وموزاريلا ولحم مدخن"],["Carne","كارني","",""],["Four cheese","أربعة أجبان","Tomato, cream, mozzarella, camembert, roquefort, gruyère","طماطم وكريمة وموزاريلا وكامومبير وروكفور وغرويير"],["Oriental","شرقية","Tomato, mozzarella, minced meat, merguez, pepper","طماطم وموزاريلا ولحم مفروم ومرقاز وفلفل"],["Farmhouse","المزرعة","",""],["Campagnarde","الريفية","",""],["Mexican","مكسيكية","",""],["Buffalo","بوفالو","",""],["Smoked salmon","سلمون مدخن","Cream, mozzarella, smoked salmon, lemon","كريمة وموزاريلا وسلمون مدخن وليمون"],["Shrimp","جمبري","Tomato, mozzarella, fresh shrimp","طماطم وموزاريلا وجمبري طازج"],["Seafood","فواكه البحر","Tomato, mozzarella, shrimp, octopus, mussels, parsley","طماطم وموزاريلا وجمبري وأخطبوط وبلح البحر ومعدنوس"]],"pates":[["Chicken mushroom tagliatelle","تالياتيلي بالدجاج والفطر","",""],["Spaghetti bolognese","سباغيتي بولونيز","",""],["Fresh cheese ravioli","رافيولي بالجبن","",""],["Salmon tagliatelle","تالياتيلي بالسلمون","",""],["Seafood linguine","لينغويني بفواكه البحر","Shrimp, octopus, mussels","جمبري وأخطبوط وبلح البحر"]],"desserts":[["Chocolate mousse","موس الشوكولاتة","",""],["Tart of the day","تارت اليوم","",""],["Caramel custard","كريم كراميل","",""],["Vanilla crème brûlée","كريم بروليه بالفانيليا","",""],["Lemon meringue tart","تارت الليمون بالمرينغ","",""],["Chocolate fondant","فوندان الشوكولاتة","",""],["Classic tiramisu","تيراميسو كلاسيكي","",""],["Nutella banana square","مربع النوتيلا والموز","",""],["Kinder Bueno tiramisu","تيراميسو كيندر بوينو","",""],["Iced pistachio nougat","نوغا مثلجة بالفستق","",""],["Dubai cheesecake","تشيز كيك دبي","",""]],"mojitos":[["Classic","كلاسيكي","",""],["Cuba Libre","كوبا ليبري","Coca-Cola","كوكا كولا"],["Strawberry","فراولة","Strawberry","فراولة"],["Golden","غولدن","Passion fruit","فاكهة العاطفة"]],"boissons":[["Mineral water","ماء معدني","",""],["Hamoud lemonade","حمود بوعلام","",""],["Selecto","سيليكتو","",""],["Coca-Cola 1 L","كوكا كولا 1 ل","",""],["Fresh orange juice","عصير برتقال طازج","",""],["Cocktail of the day","كوكتيل اليوم","",""],["Red Bull","ريد بول","",""],["Herbal tea","شاي أعشاب","",""],["House tea","شاي البيت","",""],["Espresso","قهوة إكسبريسو","",""],["Double espresso","إكسبريسو مزدوج","",""]]};
const CATS={entrees:['Entrées','Starters','المقبلات'],plats:['Plats','Main dishes','الأطباق الرئيسية'],mechouis:['Méchouis','Méchoui grill','المشوي'],pizzas:['Pizzas','Pizzas','البيتزا'],pates:['Pâtes','Pasta','المعجنات'],desserts:['Desserts','Desserts','الحلويات'],mojitos:['Mojitos','Mojitos','الموخيتو'],boissons:['Boissons','Drinks','المشروبات']};
const UI=[['#tag','Pizza au feu de bois, grillades et méchoui. Restaurant, pizzeria et cafétéria.','Wood-fired pizza, grills and méchoui. Restaurant, pizzeria and café.','بيتزا على الحطب ومشويات. مطعم وبيتزيريا ومقهى.'],
['#ih','À propos','About us','من نحن'],
['#about','L’Avenue est un restaurant, pizzeria et cafétéria à Dely Ibrahim : pizza au feu de bois, viandes grillées et méchoui.','L’Avenue is a restaurant, pizzeria and café in Dely Ibrahim: wood-fired pizza, grilled meats and méchoui.','L’Avenue مطعم وبيتزيريا ومقهى في دالي إبراهيم: بيتزا على الحطب ولحوم مشوية ومشوي.'],
['#h1t','Horaires','Opening hours','أوقات العمل'],
['#hrs','Samedi à jeudi : 11h–02h\nVendredi : 16h–02h','Saturday to Thursday: 11:00–02:00\nFriday: 16:00–02:00','السبت إلى الخميس: 11:00–02:00\nالجمعة: 16:00–02:00'],
['#h2t','Adresse','Address','العنوان'],
['#dir','Ouvrir dans Google Maps','Open in Google Maps','افتح في خرائط Google'],
['#back','← Accueil','← Home','→ الرئيسية'],
['#n1','Accueil','Home','الرئيسية'],['#n2','Menu','Menu','القائمة'],['#n3','Réservation','Booking','الحجز'],['#n4','Contact','Contact','اتصل بنا'],
['#res','Réserver','Book','احجز'],['#see','Voir le menu','View menu','عرض القائمة'],['#sc','Défiler','Scroll','مرر'],
['#book','Rendez-vous','Book a table','احجز طاولة'],
['footer a','Appeler 020 301 857','Call 020 301 857','اتصل 020301857'],
['#none','Aucun plat trouvé.','No dish found.','لم يتم العثور على أي طبق.'],
['#sheet h2','Ma sélection','My selection','اختياراتي'],
['#sheet p','Montrez cette liste au serveur.','Show this list to the waiter.','اعرض هذه القائمة على النادل.'],
['#sheet form button','Retour au menu','Back to menu','العودة إلى القائمة'],
['footer p:nth-of-type(2)','@LavenueRestaurant.Alger\n108 bis Bois des Cars 2, Dely Ibrahim\nSamedi à jeudi 11h–02h, vendredi 16h–02h','@LavenueRestaurant.Alger\n108 bis Bois des Cars 2, Dely Ibrahim\nSaturday to Thursday 11:00–02:00, Friday 16:00–02:00','@LavenueRestaurant.Alger\n108 bis Bois des Cars 2، دالي إبراهيم\nمن السبت إلى الخميس 11:00–02:00، الجمعة 16:00–02:00'],

['#rdv h2','Réservation','Reservation','الحجز'],
...[['Nom','Name','الاسم'],['Téléphone','Phone','الهاتف'],['Date','Date','التاريخ'],['Heure','Time','الساعة'],['Personnes','Guests','عدد الأشخاص'],['Remarque','Note','ملاحظة']].map((x,i)=>[`#rdv label:nth-of-type(${i+1}) span`,...x]),
['#send','Confirmer la réservation','Confirm booking','تأكيد الحجز'],
['#rdv small','La réservation est confirmée seulement après la réponse du restaurant.','Your booking is confirmed only when the restaurant replies.','لا يتأكد الحجز إلا بعد رد المطعم.'],
['#rdv h2','Réservation','Reservation','الحجز']];
const orig={};
document.querySelectorAll('section').forEach(x=>x.querySelectorAll('.d').forEach((d,i)=>{
  const name=d.querySelector('.r span'),desc=d.querySelector('small'),[en,ar,ed,ad]=TR[x.id][i];
  orig[x.id+'|'+name.textContent]={name,desc,k:x.id,n:[name.textContent,en,ar],d:[desc?.textContent,ed,ad]};
  d.dataset.s+=' '+norm(en+' '+ar);
}));
let lang=0;
function setLang(code){
  lang=Math.max(0,['fr','en','ar'].indexOf(code));
  document.documentElement.lang=['fr','en','ar'][lang];
  document.documentElement.dir=lang===2?'rtl':'ltr';
  for(const [q,...v] of UI){const el=document.querySelector(q);el.style.whiteSpace='pre-line';el.textContent=v[lang]}
  $('q').placeholder=['Chercher un plat','Search a dish','ابحث عن طبق'][lang];
  $('total').parentNode.firstChild.textContent=['Total indicatif : ','Estimated total: ','المجموع التقريبي: '][lang];
  L={sel:['Ma sélection','My selection','اختياراتي'][lang],empty:['Votre sélection est vide.','Your selection is empty.','قائمتك فارغة.'][lang]};
  for(const [k,c] of Object.entries(CATS)){document.querySelector(`#${k} h2`).textContent=c[lang];document.querySelector(`.chips a[href="#${k}"]`).textContent=c[lang]}
  for(const [key,o] of Object.entries(orig)){
    o.name.textContent=o.n[lang];if(o.desc)o.desc.textContent=o.d[lang];
    const pre=lang===2?{pizzas:'بيتزا ',mojitos:'موخيتو '}:{pizzas:'Pizza ',mojitos:'Mojito '};
    items[key].n=(pre[o.k]||'')+o.n[lang];
    items[key].fr=lang?({pizzas:'Pizza ',mojitos:'Mojito '}[o.k]||'')+o.n[0]:'';
  }
  document.querySelectorAll('.langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===document.documentElement.lang));
  try{localStorage.setItem('lang',document.documentElement.lang)}catch(e){}
  draw();status();
}
document.querySelectorAll('.langs button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
let saved='fr';try{saved=localStorage.getItem('lang')||'fr'}catch(e){}
setLang(saved);

// Table booking: opens WhatsApp with the message ready
const now=new Date();
$('rd').min=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$('book').onclick=()=>{$('err').textContent='';$('rdv').showModal()};
// The booking goes to the restaurant through api/reserve, on the server
let booking;
const say=a=>a[lang],step=s=>{$('send').hidden=s!=='form';$('ask').hidden=s!=='ask'};
$('send').onclick=()=>{
  const [name,phone,date,time,guests,note]=['rn','rp','rd','rt','rg','rm'].map(i=>$(i).value.trim());
  const bad=!name||phone.replace(/\D/g,'').length<9||!date||!time||!(guests>0);
  $('done').textContent='';
  $('err').textContent=bad?say(['Remplissez votre nom, votre téléphone et les autres champs.','Please fill in your name, phone and the other fields.','املأ الاسم والهاتف وباقي الخانات.']):'';
  if(bad)return;
  booking={name,phone,date,time,guests,note};
  $('q2').textContent=say(['Confirmer votre réservation ?','Confirm your booking?','هل تؤكد حجزك؟'])+' '+date+' · '+time+' · '+guests+' '+say(['pers.','guests','أشخاص']);
  $('yes').textContent=say(['Oui','Yes','نعم']);$('no').textContent=say(['Non','No','لا']);
  step('ask');
};
$('no').onclick=()=>step('form');
$('yes').onclick=async()=>{
  $('yes').disabled=true;
  try{
    const r=await fetch('api/reserve',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(booking)});
    if(!r.ok||!(await r.json()).ok)throw 0;
    step('done');
    $('done').textContent=say(['Votre réservation va être examinée. Le restaurant vous appellera pour la confirmer.','Your booking will be reviewed. The restaurant will call you to confirm it.','ستتم مراجعة حجزك. سيتصل بك المطعم لتأكيده.']);
  }catch(e){
    step('form');
    $('done').textContent=say(['L’envoi a échoué. Appelez le 020 301 857.','Sending failed. Please call 020 301 857.','تعذر الإرسال. اتصل على 020301857.']);
  }
  $('yes').disabled=false;
};
$('book').addEventListener('click',()=>{step('form');$('done').textContent=''});

// Open or closed, using Algiers time
function status(){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Algiers',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const min=p.hour*60+Number(p.minute),friday=p.weekday==='Fri',open=min<120||min>=(friday?960:660);
  $('open').classList.toggle('yes',open);
  $('open').textContent=(open?['Ouvert maintenant','Open now','مفتوح الآن']:['Fermé','Closed','مغلق'])[lang]+' · '+(friday?'16:00–02:00':'11:00–02:00');
}
setInterval(status,60000);
document.querySelectorAll('.open-rdv').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();$('book').click()}));

// Home screen and menu screen, chosen by the address after #
function route(){
  const h=location.hash.slice(1),menu=h==='menu'||h in CATS;
  if(menu===document.body.classList.contains('in-menu'))return;
  document.body.classList.toggle('in-menu',menu);
  if(h in CATS)$(h).scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'});
}
// Booking: scroll to choose the day and the time (24 h, opening hours only)
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
function times(date){
  const first=new Date(date+'T12:00').getDay()===5?16:11,day=new Date(date+'T00:00').getTime(),out=[];
  for(let m=first*60;m<=25*60;m+=30){
    if(day+m*6e4<Date.now()+18e5)continue;
    out.push(String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));
  }
  return out;
}
function wheel(box,items,input,after){
  box.innerHTML=items.map(([v,t])=>`<div class="opt" role="option" data-v="${v}">${t}</div>`).join('');
  const opts=[...box.children];
  const pick=i=>{const o=opts[i];if(!o)return;opts.forEach(x=>{x.classList.toggle('sel',x===o);x.setAttribute('aria-selected',x===o)});if(input.value!==o.dataset.v){input.value=o.dataset.v;after?.()}};
  clearTimeout(box.t);box.onscroll=()=>{clearTimeout(box.t);box.t=setTimeout(()=>pick(Math.round(box.scrollTop/32)),90)};
  box.onclick=e=>{const i=opts.indexOf(e.target.closest('.opt'));if(i<0)return;box.scrollTo({top:i*32,behavior:'smooth'});pick(i)};
  const at=Math.max(0,opts.findIndex(o=>o.dataset.v===input.value));
  box.scrollTop=at*32;input.value='';pick(at);
}
// Date in three lists: day, month, year (to the end of next year)
const pickd={d:{value:''},m:{value:''},y:{value:''}};
$('book').addEventListener('click',()=>{
  const now=new Date(),loc=['fr-FR','en-GB','ar-DZ'][lang],first=new Date(Math.max(new Date(now.getFullYear(),now.getMonth(),now.getDate()),new Date(2027,0,1)));
  if(!times(iso(first)).length)first.setDate(first.getDate()+1);
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  if(!$('rt').value)$('rt').value='20:00';
  wheel($('wy'),range(first.getFullYear(),now.getFullYear()+1).map(y=>[String(y),y]),pickd.y,()=>{
    const y=+pickd.y.value,same=y===first.getFullYear();
    wheel($('wm'),range(same?first.getMonth():0,11).map(m=>[String(m),new Date(y,m,1).toLocaleDateString(loc,{month:'long'})]),pickd.m,()=>{
      const m=+pickd.m.value,from=same&&m===first.getMonth()?first.getDate():1,to=new Date(y,m+1,0).getDate();
      if(+pickd.d.value>to)pickd.d.value=String(to);
      wheel($('wd'),range(from,to).map(d=>[String(d),new Date(y,m,d).toLocaleDateString(loc,{weekday:'short'})+' '+d]),pickd.d,()=>{
        $('rd').value=iso(new Date(y,m,+pickd.d.value));
        wheel($('wt'),times($('rd').value).map(t=>[t,t<'05'?t+' ('+['après minuit','after midnight','بعد منتصف الليل'][lang]+')':t]),$('rt'));
      });
    });
  });
});

addEventListener('hashchange',route);
route();

// Category tiles, dish pictures, 3D and AR
const ICON={entrees:'leaf',plats:'drumstick-bite',mechouis:'fire',pizzas:'pizza-slice',pates:'bowl-food',desserts:'ice-cream',mojitos:'martini-glass',boissons:'mug-hot'};
const slug=x=>norm(x).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// A photo in photos/ always wins; otherwise a free illustration photo, otherwise the icon
const pic=(id,file,alt)=>`<span class="fa-solid fa-${ICON[id]}"></span><img src="photos/${file}.jpg" data-alt="${alt||''}" alt="" loading="lazy" onerror="fall(this)">`;
function fall(i){const p=i.parentNode;if(i.dataset.alt){p.classList.add('illu');i.src=i.dataset.alt;i.dataset.alt=''}else{p.classList.remove('illu');i.remove()}}
const U=(n)=>`https://images.unsplash.com/photo-${n}?auto=format&fit=crop&w=500&q=70`,X=(n)=>`https://images.pexels.com/photos/${n}?auto=compress&cs=tinysrgb&w=500`,W='https://pd.w.org/2026/';
const IMG={salad:U('1505253716362-afaea1d3d1af'),pizza:U('1449785227466-10687c63e194'),pasta:U('1691689115767-1532d12c119f'),juice:U('1650316710473-8b2ecdcd2b10'),steak:X('769289/pexels-photo-769289.jpeg'),meat:X('8694617/pexels-photo-8694617.jpeg'),burger:X('9975765/pexels-photo-9975765.jpeg'),cutlet:X('38050385/pexels-photo-38050385/free-photo-of-delicious-breaded-cutlet-with-french-fries.jpeg'),chicken:X('17568011/pexels-photo-17568011/free-photo-of-french-fries-and-roast-meat.jpeg'),fish:X('8739021/pexels-photo-8739021.jpeg'),sea:X('4175148/pexels-photo-4175148.jpeg'),dessert:W+'06/9176a28f64b16c556.84065501-768x512.jpg',mojito:W+'01/463697a13b2025404.36310553-768x1178.jpeg'};
const COVER={entrees:'salad',plats:'steak',mechouis:'meat',pizzas:'pizza',pates:'pasta',desserts:'dessert',mojitos:'mojito',boissons:'juice'};
const RULES=[[/nems/,''],[/burger/,'burger'],[/milanaise|cordon|gratinee/,'cutlet'],[/poulet/,'chicken'],[/ravioli/,'pasta'],[/daurade/,'fish'],[/poulpe|calamar|sepia|crevette|paella/,'sea'],[/steak|entrecote|t-bone|cote|boucher|agneau|tigre/,'steak'],[/salade/,'salad'],[/jus|cocktail/,'juice']];
const illu=(k,name)=>{if(['pizzas','pates','desserts','mojitos','mechouis'].includes(k))return IMG[COVER[k]];const r=RULES.find(x=>x[0].test(norm(name)));return r&&r[1]?IMG[r[1]]:''};
function label(){document.querySelectorAll('.ph').forEach(p=>p.dataset.l=['Photo non contractuelle','For illustration only','صورة توضيحية'][lang])}
for(const o of Object.values(orig)){
  const d=o.name.closest('.d');d.dataset.file=o.k+'-'+slug(o.n[0]);if(o.desc)o.name.after(o.desc);
  d.insertAdjacentHTML('afterbegin',`<div class="ph">${pic(o.k,d.dataset.file,illu(o.k,o.n[0]))}<button class="b3"></button></div>`);
}
$('menu').insertAdjacentHTML('afterbegin','<div class="tiles">'+Object.keys(CATS).map(k=>`<a class="tile" data-c="${k}" href="#${k}">${pic(k,'cat-'+k,IMG[COVER[k]])}<b></b><small></small></a>`).join('')+'</div>');
function words(){
  document.querySelectorAll('.tile').forEach(t=>{const k=t.dataset.c;t.querySelector('b').textContent=CATS[k][lang];t.querySelector('small').textContent=document.querySelectorAll(`#${k} .d`).length+' '+['choix','choices','اختيار'][lang]});
  document.querySelectorAll('.b3').forEach(b=>b.textContent=['Voir en 3D','View in 3D','عرض 3D'][lang]);
  $('cats').textContent=['← Catégories','← Categories','→ الأقسام'][lang];
  $('arb').textContent=['Voir sur ma table (AR)','See on my table (AR)','شاهده على طاولتي'][lang];
  $('soon').textContent=['Modèle 3D bientôt disponible.','3D model coming soon.','النموذج ثلاثي الأبعاد قريبا.'][lang];
  $('v3x').textContent=['Fermer','Close','إغلاق'][lang];
}
document.querySelectorAll('.langs button').forEach(b=>b.addEventListener('click',words));
words();
label();
function hint(){$('rm').placeholder=['Ex. : allergie (noix, gluten…), handicap, fauteuil roulant','E.g. allergy (nuts, gluten…), disability, wheelchair','مثال: حساسية (مكسرات، غلوتين…)، إعاقة، كرسي متحرك'][lang]}
hint();
document.querySelectorAll('.langs button').forEach(b=>b.addEventListener('click',hint));
document.querySelectorAll('.langs button').forEach(b=>b.addEventListener('click',label));
function showCat(){
  const h=location.hash.slice(1),cat=h in CATS?h:'';
  if(cat)document.body.dataset.cat=cat;else delete document.body.dataset.cat;
  document.querySelectorAll('main section').forEach(x=>x.classList.toggle('on',x.id===cat));
  document.querySelectorAll('.chips a').forEach(a=>a.classList.toggle('on',a.hash==='#'+cat));
  if(cat||h==='menu'){$('q').value='';$('q').dispatchEvent(new Event('input'));scrollTo({top:0,behavior:'instant'})}
}
$('q').addEventListener('input',()=>document.body.classList.toggle('searching',!!$('q').value.trim()));
addEventListener('hashchange',showCat);
showCat();
$('menu').addEventListener('click',e=>{
  const b=e.target.closest('.b3');if(!b)return;
  const d=b.closest('.d'),src=`models/${d.dataset.file}.glb`;
  $('vn').textContent=d.querySelector('.r span').textContent;
  $('mv').hidden=$('soon').hidden=true;$('mv').removeAttribute('src');$('v3d').showModal();
  fetch(src,{method:'HEAD'}).then(r=>{if(!r.ok)throw 0;$('mv').src=src;$('mv').hidden=false}).catch(()=>{$('soon').hidden=false});
});
