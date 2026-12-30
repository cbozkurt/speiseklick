(function(){
'use strict';
var T={
tr:{priv:'Gizlilik',n1:'Nasıl çalışır',n2:'Özellikler',n3:'Örnek',n4:'İletişim',
h1:'Menünüz masada açılsın',lead:'Misafir QR kodu okutur ya da telefonunu standa yaklaştırır. Menünüz kendi dilinde, uygulama indirmeden açılır.',ask:'Menü isteyin',demo:'Gerçek menüye bakın',fine:'Resimdeki QR kodu hemen deneyebilirsiniz.',
rec:'Menüden',an:'Roka üzerinde füme somon',ad:'kiraz domates ve ekmekle',bn:'Pizza Margherita',bd:'Alerjenler: A, G',cn:'Penne Prima Vera',cd:'sebzeli, kremamsı sos ile',kn:'Künefe',kd:'tel kadayıf, peynir ve şerbet',st1:'Menü',st2:'veya telefonu yaklaştırın',
hw:'Masada nasıl işler',s1:'Telefonu yaklaştırın',s1p:'NFC standına yaklaştırın ya da QR kodu kamerayla okutun.',s2:'Menüyü inceleyin',s2p:'Menü tarayıcıda açılır; görseller, fiyatlar ve alerjenler içindedir.',s3:'Garsona sipariş verin',s3p:'Misafir beğendiği yemekleri işaretler, listeyi garsona gösterir.',
ad2:'Restoranınızın kendi adresi olur',adp:'Stant, kartvizit ve Instagram için yeterince kısa. Kendi adınızla deneyin.',adl:'Restoranınızın adı',hold:'Telefonu buraya yaklaştırın',
ft:'QR kodun arkasındaki bir PDF’ten fazlası',f1:'Birden çok dil',f1p:'Örnek menü Almanca, İtalyanca, İngilizce, Fransızca ve Türkçe.',f2:'Alerjenler ve filtreler',f2p:'Vejetaryen, vegan, acılı ya da balık: misafir aradığını hemen bulur.',f3:'Seçim listesi',f3p:'Yemeğe dokunun, adedini seçin, sipariş verirken listeyi gösterin.',f4:'Yorum sayfası',f4p:'İkinci bir link, memnun olan olmayan her misafiri doğrudan Google ve Instagram’a götürür.',
rf:'Bitmiş bir menü böyle görünür',rfp:'Sollenau’daki Trattoria Jovanotti: çizimli yemekler, arama, filtreler ve beş dil ile menünün tamamı.',rfb:'Menüyü aç',
fq:'Sık sorulanlar',q1:'Misafirin uygulama indirmesi gerekir mi?',a1:'Hayır. Menü telefonun tarayıcısında açılır.',q2:'NFC her telefonda çalışır mı?',a2:'iPhone XS ve XR’dan itibaren, ayrıca NFC’si açık çoğu Android telefonda çalışır. Diğerleri için QR kod yanında durur.',q3:'Fiyat değişince yeniden baskı gerekir mi?',a3:'Hayır. QR kod ve NFC standı hep aynı adresi açar. Yalnızca arkasındaki menü değişir.',q4:'Benden ne istiyorsunuz?',a4:'Güncel menünüzün fotoğrafı ya da PDF’i, logonuz ve alerjen bilgileri.',
ct:'Menünüzü bize gönderin',ctp:'Başlamak için bir fotoğraf yeter. Size dönüp kalanını birlikte konuşuruz.',tel:'Telefon'},
en:{priv:'Privacy',n1:'How it works',n2:'Features',n3:'Example',n4:'Contact',
h1:'Your menu opens at the table',lead:'Guests scan the QR code or hold their phone to the stand. Your menu appears in their language, with no app to install.',ask:'Request a menu',demo:'See a real menu',fine:'You can try the QR code in the picture right now.',
rec:'From the menu',an:'Smoked salmon on rocket',ad:'with cherry tomatoes and bread',bn:'Pizza Margherita',bd:'Allergens: A, G',cn:'Penne Prima Vera',cd:'with vegetables and cream sauce',kn:'Künefe',kd:'shredded pastry, cheese and syrup',st1:'Menu',st2:'or hold your phone here',
hw:'How it works at the table',s1:'Hold the phone close',s1p:'Hold it to the NFC stand or scan the QR code with the camera.',s2:'Read the menu',s2p:'It opens in the browser, with pictures, prices and allergens.',s3:'Order with the staff',s3p:'Guests save the dishes they like and show the list to the staff.',
ad2:'Your restaurant gets its own address',adp:'Short enough for the stand, a business card and Instagram. Try it with your name.',adl:'Name of your restaurant',hold:'Hold your phone here',
ft:'More than a PDF behind a QR code',f1:'Several languages',f1p:'The example menu comes in German, Italian, English, French and Turkish.',f2:'Allergens and filters',f2p:'Vegetarian, vegan, spicy or fish: guests quickly find what suits them.',f3:'Saved dishes',f3p:'Tap dishes, choose quantities and show the list when ordering.',f4:'Review page',f4p:'A second link takes every guest, happy or critical, straight to Google and Instagram.',
rf:'What a finished menu looks like',rfp:'Trattoria Jovanotti in Sollenau: the whole menu with illustrated dishes, search, filters and five languages.',rfb:'Open the menu',
fq:'Common questions',q1:'Do guests need an app?',a1:'No. The menu opens in the phone’s browser.',q2:'Does NFC work on every phone?',a2:'On iPhones from the XS and XR, and on most Android phones with NFC switched on. The QR code is there for everyone else.',q3:'Do new prices mean new printing?',a3:'No. The QR code and NFC stand always lead to the same address. Only the menu behind it changes.',q4:'What do you need from me?',a4:'Your current menu as a photo or PDF, your logo and the allergen details.',
ct:'Send us your menu',ctp:'A photo is enough to start. We will get back to you and discuss the rest.',tel:'Phone'}};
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
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)all('.card,.try,.ref figure').forEach(function(e){
  e.addEventListener('pointermove',function(v){var r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;
    e.style.transform='perspective(900px) rotateX('+(-y*14)+'deg) rotateY('+(x*18)+'deg)';});
  e.addEventListener('pointerleave',function(){e.style.transform='';});});

/* one dish in the five menu languages */
var DISH=[['de','Deutsch','Geräucherter Lachs auf Rucola','serviert mit Cherrytomaten, dazu Gebäck','Allergene: D – Fisch'],
['it','Italiano','Salmone affumicato su rucola','servito con pomodorini e pane','Allergeni: D – pesce'],
['en','English','Smoked salmon on rocket','served with cherry tomatoes and bread','Allergens: D – fish'],
['fr','Français','Saumon fumé sur roquette','servi avec tomates cerises et pain','Allergènes : D – poisson'],
['tr','Türkçe','Roka üzerinde füme somon','kiraz domates ve ekmekle servis edilir','Alerjenler: D – balık']];
var tabs=$('#tabs');
DISH.forEach(function(d,i){
  var b=document.createElement('button');b.type='button';b.lang=d[0];b.textContent=d[1];b.setAttribute('aria-pressed',i===0);
  b.addEventListener('click',function(){
    [['#tn',2],['#td',3],['#ta',4]].forEach(function(p){$(p[0]).textContent=d[p[1]];$(p[0]).lang=d[0];});
    Array.prototype.forEach.call(tabs.children,function(x){x.setAttribute('aria-pressed',x===b);});});
  tabs.appendChild(b);});
})();
