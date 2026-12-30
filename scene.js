// The 3D table: scrolling moves the phone to the stand, opens the menu and brings the food.
import * as THREE from 'three';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
import {RoundedBoxGeometry} from './vendor/RoundedBoxGeometry.js';

const root=document.documentElement,hero=document.getElementById('hero'),canvas=document.getElementById('c3d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NAVY='#1C2050',CREAM='#F6EFE2',GOLD='#F4B93E',CORAL='#B93A17';

function start(){
let R;
try{R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});}catch(e){return;} // the drawn picture stays
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,.1,60);
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.3;
// evening light: a warm lamp over the table, a cool edge from behind, a candle
const sun=new THREE.SpotLight('#ffd9a8',330,24,.5,.75,2);sun.position.set(-3.2,8.5,4.6);sun.target.position.set(.3,.6,0);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0003;sun.shadow.normalBias=.02;sun.shadow.camera.near=3;S.add(sun,sun.target);
const rim=new THREE.DirectionalLight('#8f9dff',2.6);rim.position.set(5,4,-6);S.add(rim);
const front=new THREE.DirectionalLight('#ffe9d2',.55);front.position.set(1,2,8);S.add(front);

const mat=(c,r=.55,o)=>new THREE.MeshStandardMaterial({color:c,roughness:r,...o});
function mesh(g,m,p,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o;}
let seed=7;const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647;};
const disc=(rad,fn,n)=>{for(let i=0;i<n;i++){const a=i*2.39996+rnd(-.2,.2),r=rad*Math.sqrt((i+.5)/n);fn(Math.cos(a)*r,Math.sin(a)*r,a);}};

function paintTex(wd,ht,fn,color=true){const c=document.createElement('canvas');c.width=wd;c.height=ht;fn(c.getContext('2d'),wd,ht);const t=new THREE.CanvasTexture(c);if(color)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// dark walnut that fades into the night
const wood=paintTex(1024,1024,(x,a)=>{x.fillStyle='#4a2a1a';x.fillRect(0,0,a,a);
  for(let i=0;i<6;i++){x.fillStyle=`rgba(${i%2?'20,8,4':'120,70,40'},${rnd(.05,.16)})`;x.fillRect(0,i*a/6,a,a/6);x.fillStyle='rgba(8,3,2,.75)';x.fillRect(0,i*a/6,a,2.5);}
  for(let i=0;i<900;i++){const y=rnd(0,a),l=rnd(120,700),q=rnd(-40,a);x.strokeStyle=rnd()>.5?`rgba(18,7,3,${rnd(.05,.25)})`:`rgba(160,98,58,${rnd(.03,.13)})`;x.lineWidth=rnd(.6,2.4);x.beginPath();x.moveTo(q,y);x.bezierCurveTo(q+l*.3,y+rnd(-7,7),q+l*.6,y+rnd(-7,7),q+l,y+rnd(-4,4));x.stroke();}});
const fade=paintTex(512,512,(x,a)=>{const g=x.createRadialGradient(a/2,a/2,a*.16,a/2,a/2,a*.5);g.addColorStop(0,'#fff');g.addColorStop(.55,'#8a8a8a');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,a,a);},false);
const floor=new THREE.Mesh(new THREE.CircleGeometry(7.6,80),new THREE.MeshPhysicalMaterial({map:wood,alphaMap:fade,transparent:true,roughness:.62,clearcoat:.22,clearcoatRoughness:.5}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);

/* ---------- textures drawn in the page language ---------- */
const txt=k=>{const e=document.querySelector('[data-t="'+k+'"]');return e?e.textContent:'';};
const pic={};const load=(k,src)=>new Promise(r=>{const i=new Image();i.onload=()=>{pic[k]=i;r();};i.onerror=r;i.src=src;});
const W=600,H=1240;
function sheet(h){const c=document.createElement('canvas');c.width=W;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();return {c,x:c.getContext('2d'),t};}
const LONG=2000,menu=sheet(LONG),list=sheet(H),idle=sheet(H),card=(()=>{const c=document.createElement('canvas');c.width=720;c.height=960;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return {c,x:c.getContext('2d'),t};})();
const F=(w,s,f='Host')=>`${w} ${s}px ${f},system-ui,sans-serif`;
function wrap(x,s,l,t,w,lh,max=2){let line='',n=0;for(const q of s.split(' ')){if(line&&x.measureText(line+' '+q).width>w){x.fillText(line,l,t+n*lh);n++;line=q;if(n>=max)return n;}else line=line?line+' '+q:q;}x.fillText(line,l,t+n*lh);return n+1;}
function box(x,c,l,t,w,h,r){x.fillStyle=c;x.beginPath();x.roundRect(l,t,w,h,r);x.fill();}
const draw=(x,k,l,t,w,h=w)=>{if(pic[k])x.drawImage(pic[k],l,t,w,h);};
const lang=()=>(root.lang||'de').toUpperCase();
const DISH=[['lachs','an','ad','11,80'],['margherita','bn','bd','9,50'],['spaghetti',0,0,'10,90','Spaghetti Bolognese','A, C, G'],['penne','cn','cd','12,90'],['bauernsalat','','','10,70',{DE:'Griechischer Bauernsalat',TR:'Yunan salatası',EN:'Greek salad'},'A, C, G'],['kuenefe','kn','kd','6,90']];
const nameOf=d=>d[1]?txt(d[1]):typeof d[4]==='string'?d[4]:(d[4][lang()]||d[4].DE);
const descOf=d=>d[2]?txt(d[2]):txt('bd').split(':')[0]+': '+d[5];
function paint(){
  let x=menu.x;x.fillStyle=NAVY;x.fillRect(0,0,W,LONG);
  draw(x,'logo',40,70,230,100);box(x,'rgba(255,255,255,.14)',462,88,98,58,29);
  x.fillStyle=CREAM;x.font=F(700,28);x.textAlign='center';x.fillText(lang(),511,127);x.textAlign='left';
  x.font=F(700,54,'Host');x.fillText(txt('rec'),40,262);
  DISH.forEach((d,i)=>{const y=310+i*272;box(x,CREAM,74,y,W-104,236,44);draw(x,d[0],14,y+20,196);
    x.fillStyle='#171A3D';x.font=F(700,34);const n=wrap(x,nameOf(d),228,y+62,320,39);
    x.fillStyle='#4A4F6E';x.font=F(500,26);const m=wrap(x,descOf(d),228,y+62+n*39,320,32);
    x.fillStyle=CORAL;x.font=F(800,34);x.fillText(d[3]+' €',228,y+72+n*39+m*32+8);});
  menu.t.needsUpdate=true;
  x=list.x;x.fillStyle=CREAM;x.fillRect(0,0,W,H);box(x,CORAL,40,90,W-80,120,60);
  x.fillStyle='#fff';x.font=F(700,44,'Host');x.textAlign='center';x.fillText('♥  '+txt('f3'),W/2,165);x.textAlign='left';
  [[1,1],[2,1],[4,2]].forEach(([k,q],i)=>{const d=DISH[k],y=260+i*230;draw(x,d[0],36,y,176);x.fillStyle='#171A3D';x.font=F(700,36);const n=wrap(x,nameOf(d),236,y+64,330,41);
    x.fillStyle=CORAL;x.font=F(800,34);x.fillText(q+' × '+d[3]+' €',236,y+74+n*41);x.fillStyle='rgba(28,32,80,.16)';x.fillRect(40,y+200,W-80,3);});
  x.fillStyle=NAVY;x.font=F(800,76,'Host');x.textAlign='right';x.fillText('41,80 €',W-44,1070);x.textAlign='left';
  list.t.needsUpdate=true;
  x=idle.x;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3F46A0');g.addColorStop(1,'#12142F');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#fff';x.textAlign='center';x.font=F(700,150,'Host');x.fillText('19:30',W/2,330);
  x.strokeStyle=GOLD;x.lineWidth=24;x.lineCap='round';[70,130,190].forEach(r=>{x.beginPath();x.arc(W/2-110,760,r,-.62,.62);x.stroke();});x.textAlign='left';
  idle.t.needsUpdate=true;
  x=card.x;x.fillStyle='#FFF9EC';x.fillRect(0,0,720,960);x.fillStyle=NAVY;x.textAlign='center';x.font=F(800,84,'Host');x.fillText(txt('st1'),360,130);
  x.imageSmoothingEnabled=false;x.globalCompositeOperation='multiply';draw(x,'qr',105,165,510);x.globalCompositeOperation='source-over';x.imageSmoothingEnabled=true;
  x.strokeStyle=CORAL;x.lineWidth=17;x.lineCap='round';[30,58,86].forEach(r=>{x.beginPath();x.arc(318,768,r,-.7,.7);x.stroke();});
  x.font=F(700,38);wrap(x,txt('hold'),360,908,640,44,1);x.textAlign='left';card.t.needsUpdate=true;
}

/* ---------- phone ---------- */
const phone=new THREE.Group();S.add(phone);
const PW=1.5,PH=3.1;
function plate2d(w,h,r){const s=new THREE.Shape(),a=-w/2,b=-h/2;s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.absarc(a+w-r,b+r,r,-Math.PI/2,0);s.lineTo(a+w,b+h-r);s.absarc(a+w-r,b+h-r,r,0,Math.PI/2);s.lineTo(a+r,b+h);s.absarc(a+r,b+h-r,r,Math.PI/2,Math.PI);s.lineTo(a,b+r);s.absarc(a+r,b+r,r,Math.PI,Math.PI*1.5);
  const g=new THREE.ShapeGeometry(s,16),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g;}
function bar3d(w,h,r,d,b){const s=new THREE.Shape(),a=-w/2+b,c=-h/2+b,W2=w-2*b,H2=h-2*b;r-=b;s.moveTo(a+r,c);s.lineTo(a+W2-r,c);s.absarc(a+W2-r,c+r,r,-Math.PI/2,0);s.lineTo(a+W2,c+H2-r);s.absarc(a+W2-r,c+H2-r,r,0,Math.PI/2);s.lineTo(a+r,c+H2);s.absarc(a+r,c+H2-r,r,Math.PI/2,Math.PI);s.lineTo(a,c+r);s.absarc(a+r,c+r,r,Math.PI,Math.PI*1.5);
  const g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:6,curveSegments:20});g.translate(0,0,-d/2+b);return g;}
mesh(bar3d(PW,PH,.25,.16,.035),mat('#8d8f9e',.26,{metalness:1,envMapIntensity:2.6}),phone);
const glass=new THREE.Mesh(plate2d(PW-.05,PH-.05,.225),mat('#04050a',.12,{envMapIntensity:1.5}));glass.position.z=.0812;phone.add(glass);
const sg=plate2d(PW-.12,PH-.12,.19);
const layer=(t,z)=>{const m=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));m.position.z=z;phone.add(m);return m;};
menu.t.repeat.y=H/LONG;
const Lm=layer(menu.t,.0830),Ll=layer(list.t,.0845),Li=layer(idle.t,.086);
const isle=new THREE.Mesh(plate2d(.36,.1,.05),new THREE.MeshBasicMaterial({color:'#000'}));isle.position.set(0,PH/2-.17,.0875);phone.add(isle);
// the screen lights what is near it
const glow=new THREE.PointLight('#8c97ff',3.2,4.5,2);glow.position.set(0,0,.8);phone.add(glow);
const lens=new THREE.CylinderGeometry(.13,.13,.05,32);[[-.42,1.2],[-.42,.84]].forEach(p=>{mesh(lens,mat('#05060f',.15,{metalness:.6}),phone,p[0],p[1],-.1).rotation.x=Math.PI/2;});

/* ---------- stand: wooden foot, card with the working QR code ---------- */
const stand=new THREE.Group();S.add(stand);
mesh(new RoundedBoxGeometry(2.05,.34,.8,5,.09),mat('#6b3d22',.42),stand,0,.17,0);
const slab=new THREE.Group();slab.position.set(0,.24,0);slab.rotation.x=-.1;stand.add(slab);
mesh(bar3d(1.74,2.3,.1,.08,.02),mat('#fff4e0',.4),slab,0,1.15,0);
const face=new THREE.Mesh(plate2d(1.66,2.213,.07),new THREE.MeshStandardMaterial({map:card.t,roughness:.5,emissive:'#ffffff',emissiveMap:card.t,emissiveIntensity:.3}));face.position.set(0,1.15,.043);slab.add(face);
const rings=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1,.02,10,110),new THREE.MeshBasicMaterial({color:'#ff5a2a',transparent:true,opacity:0,depthWrite:false,toneMapped:false}));S.add(m);return m;});

/* ---------- plates and food ---------- */
const porcelain=new THREE.MeshPhysicalMaterial({color:'#efe9df',roughness:.32,clearcoat:.8,clearcoatRoughness:.12}),blue=mat(NAVY,.4);
function dish(r){const g=new THREE.Group();const p=[[0,.02],[.5,.02],[.56,.0],[.62,.02],[.72,.05],[.98,.15],[1,.17],[.98,.185],[.72,.095],[.62,.07],[0,.07]].map(a=>new THREE.Vector2(a[0]*r,a[1]*r));
  mesh(new THREE.LatheGeometry(p,72),porcelain,g);const t=mesh(new THREE.TorusGeometry(r*.93,.011*r,8,90),blue,g,0,.171*r,0);t.rotation.x=Math.PI/2;t.castShadow=false;return g;}
const leafG=(()=>{const g=new THREE.SphereGeometry(1,14,8);g.scale(.17,.028,.095);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+Math.pow(p.getX(i),2)*2);g.computeVertexNormals();return g;})();
const green=mat('#3f8f3a',.6),dark=mat('#2c6b30',.6),tomato=mat('#d8321f',.32);

const pizza=dish(1.3);{const g=new THREE.Group();g.position.y=.12;pizza.add(g);
  const cr=new THREE.TorusGeometry(.96,.115,16,90),p=cr.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getY(i),p.getX(i)),k=1+.02*Math.sin(a*9)+.014*Math.sin(a*17+1);p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*(1+.12*Math.sin(a*11)));}cr.computeVertexNormals();
  const bake=paintTex(512,128,(x,a,b)=>{x.fillStyle='#d8954a';x.fillRect(0,0,a,b);for(let i=0;i<420;i++){x.fillStyle=rnd()>.45?`rgba(96,44,14,${rnd(.04,.22)})`:`rgba(250,206,140,${rnd(.05,.25)})`;x.beginPath();x.ellipse(rnd(0,a),rnd(0,b),rnd(3,20),rnd(2,11),0,0,7);x.fill();}});
  mesh(cr,mat('#ffffff',.72,{map:bake,bumpMap:bake,bumpScale:2}),g,0,.05,0).rotation.x=Math.PI/2;
  const blob=(x,a,n,cols,lo,hi)=>{for(let i=0;i<n;i++){const an=rnd(0,6.28),q=Math.sqrt(rnd())*a*.47,cx=a/2+Math.cos(an)*q,cy=a/2+Math.sin(an)*q,z=rnd(lo,hi);x.fillStyle=cols[Math.floor(rnd(0,cols.length))];x.beginPath();for(let k=0;k<=12;k++){const u=k/12*6.283,v=z*(1+.25*Math.sin(u*3+an)+.12*Math.sin(u*5));x[k?'lineTo':'moveTo'](cx+Math.cos(u)*v,cy+Math.sin(u)*v);}x.fill();}};
  const top=paintTex(1024,1024,(x,a)=>{x.fillStyle='#b5300f';x.fillRect(0,0,a,a);blob(x,a,160,['rgba(140,24,8,.5)','rgba(214,70,24,.5)'],14,50);x.filter='blur(3px)';blob(x,a,74,['#f6cf74','#f9dc92','#f3c25c'],34,82);x.filter='blur(5px)';blob(x,a,46,['rgba(255,240,200,.8)'],14,36);blob(x,a,60,['rgba(176,92,26,.55)','rgba(140,60,16,.45)'],5,20);x.filter='none';blob(x,a,170,['rgba(40,70,24,.8)','rgba(60,20,10,.5)'],1.5,4);});
  const bump=paintTex(512,512,(x,a)=>{x.fillStyle='#555';x.fillRect(0,0,a,a);x.filter='blur(5px)';blob(x,a,130,['#aaa','#777','#ddd'],8,34);x.filter='none';},false);
  const tm=mat('#ffffff',.38,{map:top,bumpMap:bump,bumpScale:5});
  mesh(new THREE.CylinderGeometry(.95,.95,.08,72),[mat('#b5300f'),tm,tm],g,0,.055,0);
  const sa=new THREE.CylinderGeometry(.155,.165,.035,28),sm=mat('#ffffff',.36,{map:paintTex(256,256,(x,a)=>{x.fillStyle='#8f1c12';x.fillRect(0,0,a,a);x.fillStyle='#b83424';x.beginPath();x.arc(a/2,a/2,a*.44,0,7);x.fill();for(let i=0;i<150;i++){x.fillStyle=rnd()>.4?'rgba(246,190,160,.5)':'rgba(110,16,10,.5)';x.beginPath();x.arc(rnd(0,a),rnd(0,a),rnd(2,7),0,7);x.fill();}})});disc(.7,(x,z)=>{const m=mesh(sa,sm,g,x,.118,z);m.rotation.set(rnd(-.09,.09),0,rnd(-.09,.09));},9);
  const ol=new THREE.TorusGeometry(.05,.024,10,20),om=mat('#22202b',.3);disc(.8,(x,z)=>{mesh(ol,om,g,-x,.135,z+.05).rotation.x=Math.PI/2;},9);
  [[0,.05],[.42,-.3],[-.45,.3],[-.2,-.52],[.3,.5]].forEach(a=>{for(const k of[0,2.4]){const m=mesh(leafG,k?dark:green,g,a[0]+k*.03,.16,a[1]);m.rotation.y=k+a[0]*5;}});}

const pasta=dish(1.12);{const g=new THREE.Group();g.position.y=.1;pasta.add(g);const m=mat('#e9b64e',.4);
  for(let i=0;i<26;i++){const r=rnd(.16,.6),h=.1+(1-r/.62)*.3,pts=[],o=rnd(0,6),tx=rnd(-.09,.09),tz=rnd(-.09,.09);for(let k=0;k<16;k++){const a=o+k/16*Math.PI*2;pts.push(new THREE.Vector3(tx+Math.cos(a)*r*(1+.08*Math.sin(3*a+o)),h+.05*Math.sin(2*a+o),tz+Math.sin(a)*r));}
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),70,.036,7,true),m,g);}
  const sc=new THREE.SphereGeometry(1,28,16),q=sc.attributes.position;for(let i=0;i<q.count;i++){const k=1+.09*Math.sin(q.getX(i)*9)*Math.sin(q.getZ(i)*8+1);q.setXYZ(i,q.getX(i)*k,q.getY(i)*k,q.getZ(i)*k);}sc.computeVertexNormals();
  mesh(sc,mat('#a8301a',.4),g,0,.41,0).scale.set(.4,.13,.37);
  [[.05,.53,.16],[-.17,.53,-.06],[.17,.53,-.12]].forEach(a=>mesh(new THREE.SphereGeometry(.125,20,14),mat('#7c3a1e',.7),g,...a));
  [0,2.2].forEach(k=>{const l=mesh(leafG,k?dark:green,g,k*.03,.66,.02);l.rotation.y=k;});}

const salad=dish(1.02);{const g=new THREE.Group();g.position.y=.09;salad.add(g);
  disc(.6,(x,z,a)=>{const l=mesh(leafG,rnd()>.45?green:mat('#7db84a',.6),g,x,.08+rnd(0,.13),z);l.scale.setScalar(rnd(1.3,1.9));l.rotation.set(rnd(-.4,.4),a,rnd(-.4,.4));},30);
  const cu=new THREE.CylinderGeometry(.13,.13,.035,26),c1=mat('#d4ebae',.45),c2=mat('#3d7f35',.5);disc(.5,(x,z)=>{const m=mesh(cu,[c2,c1,c1],g,x,.25+rnd(0,.05),z);m.rotation.set(rnd(-.5,.5),0,rnd(-.5,.5));},7);
  const to=new THREE.SphereGeometry(.105,20,14);disc(.52,(x,z)=>mesh(to,tomato,g,-z,.28,x),7);
  const fe=new RoundedBoxGeometry(.16,.14,.16,3,.025),fm=mat('#ffffff',.7);disc(.42,(x,z,a)=>{mesh(fe,fm,g,-x,.35,-z).rotation.set(rnd(0,.5),a,rnd(0,.5));},8);
  const ov=new THREE.SphereGeometry(.07,16,12),o=mat('#33243a',.25);disc(.48,(x,z)=>mesh(ov,o,g,z,.33,-x),5);}
S.add(pizza,pasta,salad);

/* ---------- candle and steam ---------- */
const candle=new THREE.Group();S.add(candle);
mesh(new THREE.LatheGeometry([[0,0],[.24,0],[.27,.03],[.27,.5],[.25,.5],[.245,.06],[0,.05]].map(a=>new THREE.Vector2(...a)),40),new THREE.MeshPhysicalMaterial({color:'#ff9a4a',roughness:.15,transparent:true,opacity:.5,emissive:'#ff6a1a',emissiveIntensity:.7,side:2}),candle).castShadow=false;
mesh(new THREE.CylinderGeometry(.2,.2,.24,30),mat('#fff0d0',.6,{emissive:'#ff9440',emissiveIntensity:.8}),candle,0,.17,0).castShadow=false;
const soft=paintTex(128,128,(x,a)=>{const g=x.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,a,a);});
const sprite=(c,o,add)=>new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:c,opacity:o,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));
const flame=sprite('#ffc46b',1,true),halo=sprite('#ff7a2a',.42,true);flame.position.y=.44;flame.scale.set(.15,.34,1);halo.position.y=.42;halo.scale.set(1.9,1.9,1);candle.add(flame,halo);
const fire=new THREE.PointLight('#ff9b4a',9,7,1.8);fire.position.y=.75;candle.add(fire);
const steam=Array.from({length:9},()=>{const m=sprite('#ffffff',0);S.add(m);return m;});

/* ---------- choreography: one keyframe per caption, [x,y,z, rx,ry,rz, scale] ---------- */
const K={
 phone:[[.72,2.0,.75,-.06,-.42,.07,1],[.5,1.72,1.15,.06,.95,.13,.92],[0,1.86,1.4,-.05,-.12,0,1.04],[-.62,1.72,.7,-.12,.26,.02,1]],
 stand:[[-1.02,0,.2,0,.3,0,1],[-.95,0,.1,0,.22,0,1.12],[-2.1,0,-1.6,0,.45,0,1],[1.3,0,-1.7,0,-.3,0,1]],
 pizza:[[1.75,2.95,-1.5,1.0,.3,-.28,.86],[2.3,3.3,-2.4,1.0,1.2,-.3,.75],[1.75,2.9,-1.1,1.08,2,-.3,.82],[1.1,0,1.15,0,2.8,0,.86]],
 pasta:[[1.85,.62,.5,.62,0,-.3,.72],[2.2,.5,-1.1,.6,1,-.3,.7],[-1.62,1.35,.2,.85,2,.3,.72],[-1.75,0,1.7,0,3,0,.78]],
 candle:[[.12,0,-1.5,0,0,0,1],[2.3,0,-1.9,0,0,0,1],[2.7,0,-1.9,0,0,0,1],[2.75,0,-1.5,0,0,0,1]],
 salad:[[-1.2,3.42,-.9,.95,0,.3,.7],[-1.75,3.5,-1.6,.95,1,.3,.7],[1.55,.75,1.0,.75,2,-.3,.62],[.02,0,2.35,0,3,0,.66]]};
const E=new THREE.Euler();
const ease=k=>k*k*(3-2*k),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),step=(a,b,v)=>ease(clamp((v-a)/(b-a)));
function pose(o,ks,t,bob,time){const i=Math.min(2,Math.floor(t)),k=ease(t-i),a=ks[i],b=ks[i+1],v=a.map((q,j)=>q+(b[j]-q)*k);
  const air=bob*(1-step(2.3,2.9,t));o.position.set(v[0],v[1]+Math.sin(time*.9+bob*9)*.055*air,v[2]);
  E.set(v[3]+Math.sin(time*.7+bob)*.03*air,v[4],v[5]);o.rotation.copy(E);
  if(o!==phone&&o!==stand){o.rotation.set(v[3],0,v[5]);o.rotateY(v[4]+time*.08*air);}
  o.scale.setScalar(v[6]);}

const bar=document.getElementById('prog');
const caps=[...document.querySelectorAll('.cap')];
let w=0,h=0,t=-1,px=0,py=0,mx=0,my=0,seen=true;
function size(){const st=canvas.parentNode;w=st.clientWidth;h=st.clientHeight;const small=w<=940;R.setPixelRatio(Math.min(devicePixelRatio||1,small?1.75:2));R.setSize(w,h,false);cam.aspect=w/h;
  // free room for the caption: beside the scene on wide screens, above it on phones
  if(small)cam.setViewOffset(w,h,0,-150,w,h);else cam.setViewOffset(w,h,-w*.225,-36,w,h);
  const room=small?Math.min(w/h/.62,(h-290)/h/.6,1):Math.min(w*.55/h/.86,1);cam.userData.d=(small?14.2:11.3)/Math.max(room,.4);cam.updateProjectionMatrix();}
const want=()=>{const r=hero.getBoundingClientRect(),run=r.height-h;const s=clamp(-r.top/run)*3.6;
  // each caption rests for a while before the scene moves on
  const i=Math.min(2,Math.floor(s/1.1));return Math.min(3,i+clamp((s-i*1.1-.25)/.8));};
function frame(ms){
  const time=calm?0:ms/1000,goal=want();t=t<0||calm?goal:t+(goal-t)*.11;if(Math.abs(goal-t)<.0005)t=goal;
  px+=(mx-px)*.06;py+=(my-py)*.06;
  pose(phone,K.phone,t,1,time);pose(stand,K.stand,t,0,time);pose(candle,K.candle,t,0,time);pose(pizza,K.pizza,t,.8,time);pose(pasta,K.pasta,t,.6,time);pose(salad,K.salad,t,.9,time);
  // the tap: the lock screen gives way to the menu
  const lock=step(.35,.6,t)*(1-step(1.12,1.38,t));Li.material.opacity=lock;Li.visible=lock>.01;
  const li=step(2.35,2.75,t);Ll.material.opacity=li;Ll.visible=li>.01;
  const max=1-H/LONG;menu.t.offset.y=max*(1-step(1.45,2.35,t)*.98);
  const on=step(.6,.9,t)*(1-step(1.2,1.5,t));
  rings.forEach((m,i)=>{const q=calm?(i+1)/4:(time*.55+i/3)%1;m.visible=on>.01;m.position.set(-.55,1.55,.62);m.rotation.y=.55;m.scale.setScalar(.3+q*1.25);m.material.opacity=on*(1-q);});
  const fl=1+.1*Math.sin(time*9)+.07*Math.sin(time*23+1);fire.intensity=9*fl;flame.scale.set(.15,.32*fl,1);
  const hot=step(2.5,3,t);steam.forEach((m,i)=>{const q=(time*.16+i/9)%1,o=i%3?pizza:pasta;m.visible=hot>.01;m.position.set(o.position.x+Math.sin(i*2.1+q*3)*.28,.6+q*1.7,o.position.z);m.scale.setScalar(.5+q*1.1);m.material.opacity=hot*.075*Math.sin(q*Math.PI);});
  glow.intensity=3.2*(1-lock*.6);bar.style.transform='scaleX('+t/3+')';
  const d=cam.userData.d,a=px*.13;cam.position.set(Math.sin(a)*d,2.9+py*.5+step(2.2,3,t)*2.5,Math.cos(a)*d);cam.lookAt(0,1.72-step(2.2,3,t)*.35,0);
  caps.forEach((c,i)=>{const k=clamp(1.55-Math.abs(t-i)*3.6);c.style.opacity=k;c.style.visibility=k>.02?'visible':'hidden';c.style.transform='translateY('+(i-t)*50+'px)';});
  R.render(S,cam);}
function run(){R.setAnimationLoop(seen&&!document.hidden?frame:null);}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;run();}).observe(hero);
document.addEventListener('visibilitychange',run);
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!calm){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;}},{passive:true});
canvas.addEventListener('webglcontextlost',()=>{R.setAnimationLoop(null);root.classList.remove('gl');caps.forEach(c=>c.removeAttribute('style'));});

const svg={lachs:1,margherita:1,spaghetti:1,penne:1,bauernsalat:1,kuenefe:1};
Promise.all([...Object.keys(svg).map(k=>load(k,`img/${k}.svg`)),load('logo','img/jovanotti-logo.png'),load('qr','img/qr-jovanotti.svg'),
  document.fonts.load('700 30px Host'),document.fonts.load('600 30px Host')].map(p=>Promise.resolve(p).catch(()=>{}))).then(()=>{
  paint();document.addEventListener('sprache',paint);
  root.classList.add('gl');
  // "So geht's" now leads to the first step of the scene
  const how=document.getElementById('ablauf');how.removeAttribute('id');const m=document.createElement('span');m.id='ablauf';m.style.cssText='position:absolute;top:130vh';hero.append(m);
  size();new ResizeObserver(size).observe(canvas.parentNode);run();
});
}
start();
