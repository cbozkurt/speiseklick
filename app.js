(function(){
'use strict';
var T={
tr:{claim:'QR kod ve NFC ile dijital menüler.',by:'Hizmet sağlayıcı:',n1:'Nasıl çalışır',n2:'Özellikler',n3:'Örnek',
h1:'Menünüz masada açılsın',lead:'Misafir QR kodu okutur ya da telefonunu standa yaklaştırır. Menünüz kendi dilinde, uygulama indirmeden açılır.',ask:'Burada deneyin',demo:'Gerçek menüye bakın',fine:'Resimdeki QR kodu hemen deneyebilirsiniz.',
rec:'Menüden',an:'Roka üzerinde füme somon',ad:'kiraz domates ve ekmekle',bn:'Pizza Margherita',bd:'Alerjenler: A, G',cn:'Penne Prima Vera',cd:'sebzeli, kremamsı sos ile',kn:'Künefe',kd:'tel kadayıf, peynir ve şerbet',st1:'Menü',st2:'veya telefonu yaklaştırın',
hw:'Masada nasıl işler',s1:'Telefonu yaklaştırın',s1p:'NFC standına yaklaştırın ya da QR kodu kamerayla okutun.',s2:'Menüyü inceleyin',s2p:'Menü tarayıcıda açılır; görseller, fiyatlar ve alerjenler içindedir.',s3:'Garsona sipariş verin',s3p:'Misafir beğendiği yemekleri işaretler, listeyi garsona gösterir.',
ad2:'Restoranınızın kendi adresi olur',adp:'Stant, kartvizit ve Instagram için yeterince kısa. Kendi adınızla deneyin.',adl:'Restoranınızın adı',hold:'Telefonu buraya yaklaştırın',
ft:'QR kodun arkasındaki bir PDF’ten fazlası',ftp:'Buradaki telefonda deneyin: dili değiştirin, filtreleyin, yemek seçin.',f1:'Birden çok dil',f1p:'Örnek menü Almanca, İtalyanca, İngilizce, Fransızca ve Türkçe.',f2:'Alerjenler ve filtreler',f2p:'Vejetaryen, vegan, acılı ya da balık: misafir aradığını hemen bulur.',f3:'Seçim listesi',f3p:'Yemeğe dokunun, toplamıyla birlikte listeyi garsona gösterin.',f4:'Yorum sayfası',f4p:'İkinci bir link, memnun olan olmayan her misafiri doğrudan Google ve Instagram’a götürür.',
rf:'Bitmiş bir menü böyle görünür',rfp:'Sollenau’daki Trattoria Jovanotti: çizimli yemekler, arama, filtreler ve beş dil ile menünün tamamı.',rfb:'Menüyü aç',
fq:'Sık sorulanlar',q1:'Misafirin uygulama indirmesi gerekir mi?',a1:'Hayır. Menü telefonun tarayıcısında açılır.',q2:'NFC her telefonda çalışır mı?',a2:'iPhone XS ve XR’dan itibaren, ayrıca NFC’si açık çoğu Android telefonda çalışır. Diğerleri için QR kod yanında durur.',q3:'Fiyat değişince yeniden baskı gerekir mi?',a3:'Hayır. QR kod ve NFC standı hep aynı adresi açar. Yalnızca arkasındaki menü değişir.',q4:'Benden ne istiyorsunuz?',a4:'Güncel menünüzün fotoğrafı ya da PDF’i, logonuz ve alerjen bilgileri.'},
en:{claim:'Digital menus by QR code and NFC.',by:'A service by',n1:'How it works',n2:'Features',n3:'Example',
h1:'Your menu opens at the table',lead:'Guests scan the QR code or hold their phone to the stand. Your menu appears in their language, with no app to install.',ask:'Try it here',demo:'See a real menu',fine:'You can try the QR code in the picture right now.',
rec:'From the menu',an:'Smoked salmon on rocket',ad:'with cherry tomatoes and bread',bn:'Pizza Margherita',bd:'Allergens: A, G',cn:'Penne Prima Vera',cd:'with vegetables and cream sauce',kn:'Künefe',kd:'shredded pastry, cheese and syrup',st1:'Menu',st2:'or hold your phone here',
hw:'How it works at the table',s1:'Hold the phone close',s1p:'Hold it to the NFC stand or scan the QR code with the camera.',s2:'Read the menu',s2p:'It opens in the browser, with pictures, prices and allergens.',s3:'Order with the staff',s3p:'Guests save the dishes they like and show the list to the staff.',
ad2:'Your restaurant gets its own address',adp:'Short enough for the stand, a business card and Instagram. Try it with your name.',adl:'Name of your restaurant',hold:'Hold your phone here',
ft:'More than a PDF behind a QR code',ftp:'Try it on this phone: switch the language, filter, save dishes.',f1:'Several languages',f1p:'The example menu comes in German, Italian, English, French and Turkish.',f2:'Allergens and filters',f2p:'Vegetarian, vegan, spicy or fish: guests quickly find what suits them.',f3:'Saved dishes',f3p:'Tap dishes and show the list with its total when ordering.',f4:'Review page',f4p:'A second link takes every guest, happy or critical, straight to Google and Instagram.',
rf:'What a finished menu looks like',rfp:'Trattoria Jovanotti in Sollenau: the whole menu with illustrated dishes, search, filters and five languages.',rfb:'Open the menu',
fq:'Common questions',q1:'Do guests need an app?',a1:'No. The menu opens in the phone’s browser.',q2:'Does NFC work on every phone?',a2:'On iPhones from the XS and XR, and on most Android phones with NFC switched on. The QR code is there for everyone else.',q3:'Do new prices mean new printing?',a3:'No. The QR code and NFC stand always lead to the same address. Only the menu behind it changes.',q4:'What do you need from me?',a4:'Your current menu as a photo or PDF, your logo and the allergen details.'}};
function $(s){return document.querySelector(s);}
function all(s){return Array.prototype.slice.call(document.querySelectorAll(s));}

/* page language: German is the text in the HTML */
var nodes=all('[data-t]'),de={};
nodes.forEach(function(e){de[e.dataset.t]=e.textContent;});
function setLang(l,save){
  if(l!=='de'&&!T[l])l='de';
  var d=T[l]||de;
  nodes.forEach(function(e){e.textContent=d[e.dataset.t]||de[e.dataset.t];});
  document.documentElement.lang=l;$('#scr-l').textContent=l.toUpperCase();
  all('.langs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l);});
  document.dispatchEvent(new Event('sprache'));
  if(save)try{localStorage.setItem('speiseklick-lang',l);}catch(e){}
}
all('.langs button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l,true);});});
var saved;try{saved=localStorage.getItem('speiseklick-lang');}catch(e){}
if(saved)setLang(saved);

/* restaurant name -> address */
var MAP={'ä':'ae','ö':'oe','ü':'ue','ß':'ss','ı':'i','ø':'o','æ':'ae'};
function slug(s){return s.replace(/İ/g,'i').toLowerCase().replace(/[äöüßıøæ]/g,function(c){return MAP[c];}).normalize('NFD').replace(/[\u0300-\u036f’'`]/g,'').replace(/&/g,' und ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
var name=$('#name');
function show(){var n=name.value.trim(),s=slug(n)||'…';$('#cname').textContent=n||'…';$('#slug').textContent=s;$('#cslug').textContent=s;}
name.addEventListener('input',show);show();

/* cards lean towards the pointer */
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)all('.card,.ref figure').forEach(function(e){
  e.addEventListener('pointermove',function(v){var r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;
    e.style.transform='perspective(900px) rotateX('+(-y*14)+'deg) rotateY('+(x*18)+'deg)';});
  e.addEventListener('pointerleave',function(){e.style.transform='';});});

/* the phone that visitors can use: dishes from the Jovanotti menu, [de,it,en,fr,tr] */
var LG=['de','it','en','fr','tr'],NOW=0,FIL='',FAV={0:1};
var D=[['lachs',11.8,'fisch','D',['Geräucherter Lachs auf Rucola','Salmone affumicato su rucola','Smoked salmon on rocket','Saumon fumé sur roquette','Roka üzerinde füme somon'],['serviert mit Cherrytomaten, dazu Gebäck','servito con pomodorini e pane','served with cherry tomatoes and bread','servi avec tomates cerises et pain','kiraz domates ve ekmekle']],
['vegetariano',12.7,'veg','A, G',['Pizza Vegetariano'],['Zwiebel, Paprika, Artischocken, Broccoli, Oliven','cipolla, peperoni, carciofi, broccoli, olive','onion, bell pepper, artichokes, broccoli, olives','oignon, poivron, artichauts, brocoli, olives','soğan, biber, enginar, brokoli, zeytin']],
['spaghetti',10.9,'','A, C, G',['Spaghetti Bolognese'],null],
['penne',12.9,'veg vegan','E, F, H',['Penne Prima Vera'],['mit Gemüse und Cremesauce','con verdure e salsa cremosa','with vegetables and cream sauce','aux légumes, sauce crémeuse','sebzeli, kremamsı sos ile']],
['bauernsalat',10.7,'veg','A, C, G',['Griechischer Bauernsalat','Insalata greca','Greek salad','Salade grecque','Yunan salatası'],['mit Balsamico-Dressing','con condimento al balsamico','with balsamic dressing','vinaigrette balsamique','balzamik soslu']],
['kuenefe',6.9,'veg','A, C, G',['Künefe'],['Fadennudeln, Käse und Zuckersirup','pasta kataifi, formaggio e sciroppo','shredded pastry, cheese and syrup','cheveux d’ange, fromage et sirop','tel kadayıf, peynir ve şerbet']]];
var UI={al:['Allergene','Allergeni','Allergens','Allergènes','Alerjenler'],sum:['Meine Auswahl','La mia scelta','My selection','Ma sélection','Seçtiklerim'],
'':['Alle','Tutti','All','Tous','Hepsi'],veg:['Vegetarisch','Vegetariano','Vegetarian','Végétarien','Vejetaryen'],vegan:['Vegan','Vegano','Vegan','Végan','Vegan'],fisch:['Fisch','Pesce','Fish','Poisson','Balık']};
function pick(a){return a[NOW]||a[0];}
function eur(n){return n.toFixed(2).replace('.',',')+' €';}
function el(t,x){var e=document.createElement(t);if(x!=null)e.textContent=x;return e;}
function group(box,keys,label,on,go){box.textContent='';keys.forEach(function(k){var b=el('button',label(k));b.type='button';b.setAttribute('aria-pressed',on(k));b.addEventListener('click',function(){go(k);var i=keys.indexOf(k);demo();box.children[i].focus({preventScroll:true});});box.appendChild(b);});}
function total(){var n=0,s=0;D.forEach(function(d,i){if(FAV[i]){n++;s+=d[1];}});$('#sl').textContent=pick(UI.sum)+' ('+n+')';$('#sp').textContent=eur(s);}
function demo(){
  $('#app').lang=LG[NOW];
  group($('#dl'),LG,function(k){return k.toUpperCase();},function(k){return LG[NOW]===k;},function(k){NOW=LG.indexOf(k);});
  group($('#df'),['','veg','vegan','fisch'],function(k){return pick(UI[k]);},function(k){return FIL===k;},function(k){FIL=k;});
  var ul=$('#dishes');ul.textContent='';ul.scrollTop=0;
  D.forEach(function(d,i){if(FIL&&d[2].split(' ').indexOf(FIL)<0)return;
    var li=el('li'),im=el('img'),t=el('div'),h=el('button');im.src='img/'+d[0]+'.svg';im.alt='';im.width=im.height=88;
    t.appendChild(el('b',pick(d[4])));t.appendChild(el('small',d[5]?pick(d[5]):pick(UI.al)+': '+d[3]));t.appendChild(el('em',eur(d[1])));
    h.type='button';h.setAttribute('aria-label',pick(UI.sum)+': '+pick(d[4]));h.setAttribute('aria-pressed',!!FAV[i]);
    h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500S3 15 3 8.700A4.800 4.800 0 0 1 12 6.600a4.800 4.800 0 0 1 9 2.100C21 15 12 20.500 12 20.500Z"/></svg>';
    h.addEventListener('click',function(){FAV[i]=!FAV[i];h.setAttribute('aria-pressed',FAV[i]);total();});
    li.appendChild(im);li.appendChild(t);li.appendChild(h);ul.appendChild(li);});
  total();}
document.addEventListener('sprache',function(){NOW=Math.max(0,LG.indexOf(document.documentElement.lang));demo();});
NOW=Math.max(0,LG.indexOf(document.documentElement.lang));demo();
})();
