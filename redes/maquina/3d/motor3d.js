// Motor 3D de los reels: materiales, objetos, héroe, cámara y transiciones. Todo depende solo del tiempo t.
import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';
import {TTFLoader} from 'three/addons/loaders/TTFLoader.js';
import {Font} from 'three/addons/loaders/FontLoader.js';
export {T};
export const W=1080,H=1920,FPS=30;
export const C={y:'#FFC21A',n:'#17153B',w:'#FFFFFF',r:'#EC2F4B',g:'#18B26B',v:'#6A5BE2',o:'#FFB300',cr:'#FFF6E0'};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,q)=>a+(b-a)*q,seg=(t,a,d)=>cl((t-a)/d);
export const E={io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out:x=>1-Math.pow(1-x,3),in:x=>x*x*x,lin:x=>x,
  back:x=>x<=0?0:x>=1?1:1+2.9*Math.pow(x-1,3)+1.9*Math.pow(x-1,2),
  rebote:x=>{if(x>=1)return 1;const n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375}};
// Claves: [momento, duración, {valores}, curva]. Cada una lleva desde lo que haya hasta sus valores.
export const kf=(t,ks)=>{const v={...ks[0][2]};for(let i=1;i<ks.length;i++){const[a,d,p,e]=ks[i];if(t<=a)break;const q=E[e||'io'](seg(t,a,d));for(const k in p)v[k]=lerp(v[k]??0,p[k],q)}return v};
export const azar=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};

export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.02;
const ENV=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
export const mat=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.42,metalness:0,...o});
export const oro=()=>mat('#FFB81C',{metalness:.3,roughness:.28,emissive:'#FF9500',emissiveIntensity:.2});
export const malla=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
export const caja=(w,h,d,r,m,x,y,z)=>malla(new RoundedBoxGeometry(w,h,d,5,Math.min(r,w/2.01,h/2.01,d/2.01)),m,x,y,z);
export const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export const F=(z,p=900)=>`${p} ${z}px Barlow`;
export const rotulo=(w,h,f,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex(Math.round(w*o.res||w*220),Math.round(h*o.res||h*220),f),transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2,...o.mat}));m.receiveShadow=true;return m};
export const letra=(c,s,x,y,z,col,al='center')=>{c.font=F(z);c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
let fuente;
export async function cargar(){for(const[p,f]of[[700,'barlow-latin-700-normal.woff2'],[900,'barlow-latin-900-normal.ttf']])document.fonts.add(await new FontFace('Barlow',`url(/fuentes/${f})`,{weight:p}).load());
  fuente=new Font(new TTFLoader().parse(await(await fetch('/fuentes/barlow-latin-900-normal.ttf')).arrayBuffer()))}
const cache={};
export const geoTexto=(s,z=1,d=.3)=>cache[s+z+d]??=(()=>{const g=new TextGeometry(s,{font:fuente,size:z,depth:d,curveSegments:8,bevelEnabled:true,bevelThickness:z*.05,bevelSize:z*.03,bevelSegments:3});g.computeBoundingBox();const b=g.boundingBox;g.translate(-(b.min.x+b.max.x)/2,-(b.min.y+b.max.y)/2,-(b.min.z+b.max.z)/2);return g})();
export const texto3d=(s,z,d,m)=>malla(geoTexto(s,z,d),m);

// Escenario: fondo en degradé, piso que se funde con el fondo y tres luces
export function escenario(arriba,abajo,piso,o={}){const s=new T.Scene();s.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,arriba);g.addColorStop(1,abajo);c.fillStyle=g;c.fillRect(0,0,w,h)});
  s.environment=ENV;s.environmentIntensity=o.env??.42;s.fog=new T.Fog(o.niebla||abajo,o.cerca||22,o.lejos||48);
  if(piso){const p=new T.Mesh(new T.PlaneGeometry(300,300),new T.MeshStandardMaterial({color:piso,roughness:.85}));p.rotation.x=-Math.PI/2;p.receiveShadow=true;s.add(p)}
  const L=new T.DirectionalLight(o.sol||'#fff3dc',o.fuerza??2.1);L.castShadow=true;L.shadow.mapSize.set(2048,2048);L.shadow.camera.left=L.shadow.camera.bottom=-11;L.shadow.camera.right=L.shadow.camera.top=11;L.shadow.camera.far=50;L.shadow.bias=-.0006;L.shadow.normalBias=.03;L.shadow.radius=5;s.add(L,L.target);
  const c2=new T.DirectionalLight(o.contra||'#ffd7f2',.9);s.add(c2,c2.target);s.add(new T.HemisphereLight(arriba,piso||abajo,.55));
  s.luces=(x,y=2)=>{L.target.position.set(x,y,0);L.position.set(x-6,y+14,11);c2.target.position.set(x,y,0);c2.position.set(x+8,y+5,-9)};s.luces(0);return s}
export const camara=()=>new T.PerspectiveCamera(30,W/H,.1,200);
export const apuntar=(c,v,t,a=.05)=>{c.position.set(v.x+Math.sin(t*.9)*a,v.y+Math.sin(t*1.3)*a,v.z);c.fov=v.fov||30;c.updateProjectionMatrix();c.lookAt(v.tx,v.ty,v.tz||0);if(v.giro)c.rotateZ(v.giro);if(v.golpe){c.position.x+=Math.sin(t*95)*v.golpe;c.position.y+=Math.sin(t*78)*v.golpe}c.updateMatrixWorld()};

// ---- Objetos ----
export function moneda(r=.95,h=.32){const g=new T.Group(),m=oro(),c=tex(256,256,(c,w)=>{c.fillStyle='#FFC63A';c.fillRect(0,0,w,w);c.beginPath();c.arc(128,128,100,0,7);c.lineWidth=9;c.strokeStyle='#D98A00';c.stroke();letra(c,'$',128,136,150,'#C27600')}),cm=mat('#fff',{map:c,metalness:.25,roughness:.32,emissive:'#FF9500',emissiveIntensity:.12});
  g.add(malla(new T.CylinderGeometry(r,r,h*.8,48),[m,cm,cm]));for(const s of[-1,1]){const b=malla(new T.TorusGeometry(r*.965,h*.13,10,48),m,0,s*h*.36,0);b.rotation.x=Math.PI/2;g.add(b)}g.add(malla(new T.CylinderGeometry(r*1.025,r*1.025,h*.3,48),m));return g}
const texB=()=>tex(512,256,(c,w,h)=>{c.fillStyle='#1DB56F';c.fillRect(0,0,w,h);c.strokeStyle='#BFF3D6';c.lineWidth=9;c.strokeRect(24,24,w-48,h-48);c.beginPath();c.arc(w/2,h/2,78,0,7);c.fillStyle='#EFFFF6';c.fill();letra(c,'$',w/2,h/2+8,128,'#12965A');for(const x of[82,w-82]){c.beginPath();c.arc(x,h/2,22,0,7);c.fillStyle='#BFF3D6';c.fill()}});let _tb;
export function billete(alas,z=1){_tb??=texB();const g=new T.Group(),ge=new T.BoxGeometry(1.7,.85,.05,12,1,1),p=ge.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+Math.sin(p.getX(i)*2.4)*.08);ge.computeVertexNormals();const lado=mat('#12965A'),ca=mat('#fff',{map:_tb,roughness:.6});g.add(malla(ge,[lado,lado,lado,lado,ca,ca]));
  if(alas){g.alas=[-1,1].map(s=>{const f=new T.Shape();f.moveTo(0,0);f.bezierCurveTo(.2,.75,.95,.95,1.2,.62);f.bezierCurveTo(1.02,.55,1.05,.4,.86,.34);f.bezierCurveTo(.86,.12,.5,-.05,0,-.12);const m=malla(new T.ExtrudeGeometry(f,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),mat('#fff')),a=new T.Group();a.add(m);a.scale.x=s;a.position.set(s*.62,.22,-.06);g.add(a);return a})}
  g.scale.setScalar(z);g.volar=t=>g.alas&&g.alas.forEach((a,i)=>{a.rotation.y=(i?1:-1)*Math.sin(t*22)*.75;a.rotation.z=(i?1:-1)*Math.sin(t*22+.6)*.18});return g}
export function paquete(){const g=new T.Group();g.add(caja(1.6,1.3,1.4,.09,mat('#D99A55',{roughness:.75}),0,.65,0),caja(.34,1.32,1.43,.03,mat('#F7DDB0'),0,.65,0));const r=rotulo(.55,.4,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle=C.n;for(let i=0;i<14;i++)c.fillRect(12+i*7,14,2+azar(i)*4,h*.5);c.fillRect(12,h*.75,w*.6,8)});r.position.set(.5,.4,.72);g.add(r);return g}
export function avion(){const g=new T.Group(),b=mat('#fff',{roughness:.3}),v=mat(C.v);const f=malla(new T.CapsuleGeometry(.36,1.7,10,24),b);f.rotation.z=Math.PI/2;g.add(f);const al=malla(new RoundedBoxGeometry(.62,.09,3.1,3,.04),v,-.05,-.08,0);g.add(al);g.add(caja(.36,.07,1.15,.03,v,-1.02,.1,0));const c=caja(.42,.75,.09,.04,v,-1.05,.45,0);c.rotation.z=.3;g.add(c);for(let i=0;i<5;i++)for(const s of[-1,1])g.add(malla(new T.SphereGeometry(.075,12,8),mat(C.n,{roughness:.15}),.62-i*.28,.1,s*.33));for(const s of[-1,1]){const m=malla(new T.CapsuleGeometry(.13,.3,6,14),mat(C.r),.12,-.24,s*.8);m.rotation.z=Math.PI/2;g.add(m)}return g}
export function pantalla(){const g=new T.Group();g.add(caja(1.9,1.25,.14,.09,mat(C.n,{roughness:.25}),0,1.05,0),caja(1.7,1.05,.05,.05,mat(C.r,{emissive:C.r,emissiveIntensity:.35}),0,1.05,.07),caja(.2,.4,.1,.03,mat('#ddd'),0,.28,-.02),caja(.9,.08,.5,.03,mat('#ddd'),0,.05,0));const s=new T.Shape();s.moveTo(-.2,-.27);s.lineTo(.3,0);s.lineTo(-.2,.27);g.add(malla(new T.ExtrudeGeometry(s,{depth:.06,bevelSize:.03,bevelThickness:.02,bevelSegments:2}),mat('#fff'),-.02,1.05,.1));return g}
export function tarjeta(){const g=new T.Group();g.add(caja(4.4,2.75,.14,.07,mat(C.v,{roughness:.28})));const r=rotulo(4.4,2.75,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,h);q.addColorStop(0,'#8D7FFF');q.addColorStop(1,'#4A3AC0');c.beginPath();c.roundRect(12,12,w-24,h-24,60);c.fillStyle=q;c.fill();c.globalAlpha=.16;c.fillStyle='#fff';c.beginPath();c.arc(w*.85,h*.1,h*.75,0,7);c.fill();c.globalAlpha=1;c.beginPath();c.roundRect(80,210,150,115,22);c.fillStyle='#FFCF4A';c.fill();c.strokeStyle='#C98A00';c.lineWidth=6;c.strokeRect(122,210,66,115);letra(c,'••••  ••••  ••••  2026',80,h-190,78,'#fff','left');letra(c,'TARJETA',80,h-90,56,'#D9D3FF','left')});r.position.z=.075;g.add(r);return g}
export function llave(){const g=new T.Group(),m=oro();const a=malla(new T.TorusGeometry(.62,.2,18,44),m,0,1.1,0);g.add(a,caja(.32,2.3,.3,.12,m,0,-.55,0),caja(.62,.3,.28,.08,m,.36,-1.45,0),caja(.46,.28,.28,.08,m,.3,-.98,0));return g}
export function flecha(m){const g=new T.Group();g.add(malla(new T.TorusGeometry(1,.17,14,60,4.6),m));const c=malla(new T.ConeGeometry(.42,.72,28),m,1,0,0);c.position.set(1,-.18,0);c.rotation.z=Math.PI;g.add(c);return g}
export function confeti(s,n,col=[C.r,C.v,C.g,C.y,C.w]){const g=new T.Group(),ge=new T.BoxGeometry(.17,.1,.02),ms=col.map(c=>mat(c,{side:2}));for(let i=0;i<n;i++)g.add(new T.Mesh(ge,ms[i%ms.length]));s.add(g);
  g.tirar=(t,x,y,z,f=1)=>{g.visible=t>0&&t<3;if(!g.visible)return;g.children.forEach((m,i)=>{const a=azar(i)*6.28,v=(3+azar(i+50)*6)*f,vy=(4+azar(i+99)*7)*f,u=1-Math.exp(-t*1.8);m.position.set(x+Math.cos(a)*v*u*.6,y+vy*u*.75-2.1*t*t,z+Math.sin(a)*v*u*.4);m.rotation.set(t*(5+azar(i)*9),t*(4+azar(i+7)*9),i)})};return g}

// ---- El héroe ----
const REP={x:0,y:0,z:0,ry:0,rx:0,rz:0,s:1,sq:0,ix:-.95,iy:1.05,iz:.3,dx:.95,dy:1.05,dz:.3,ojo:1,mx:0,my:0,ceja:0,cy:0,son:.7,paso:0,vuelo:0,viento:0,crx:0,crz:0,cry:0};
export const pose=p=>({...REP,...p});
export class Heroe{constructor(s){const g=this.g=new T.Group();s.add(g);const v=mat(C.v,{roughness:.5}),y=mat(C.y,{roughness:.35}),n=mat(C.n,{roughness:.3});this.v=v;this.y=y;
    this.cu=new T.Group();g.add(this.cu);const cu=this.cu;
    const tor=malla(new T.CapsuleGeometry(.5,.62,12,32),v,0,1.38,0);tor.scale.z=.84;cu.add(tor);
    const ci=malla(new T.CylinderGeometry(.515,.505,.17,36),n,0,1.02,0);ci.scale.z=.86;cu.add(ci,caja(.32,.24,.1,.05,y,0,1.02,.42));
    const em=malla(new T.CylinderGeometry(.29,.29,.07,36),y,0,1.5,.42);em.rotation.x=Math.PI/2-.06;cu.add(em);const fl=flecha(n);fl.scale.setScalar(.145);fl.position.set(0,1.5,.47);fl.rotation.z=.5;cu.add(fl);
    this.pi=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*.25,.82,0);p.add(malla(new T.CapsuleGeometry(.17,.3,8,18),v,0,-.28,0));const b=malla(new T.SphereGeometry(.26,24,16),y,0,-.62,.09);b.scale.set(.92,.72,1.3);p.add(b);cu.add(p);return p});
    this.ma=[-1,1].map(()=>{const m=malla(new T.SphereGeometry(.235,24,18),y);cu.add(m);return m});this.br=[-1,1].map(()=>{const m=malla(new T.BufferGeometry(),v);cu.add(m);return m});
    const ca=this.ca=new T.Group();ca.position.set(0,2.28,0);cu.add(ca);
    ca.add(malla(new T.CylinderGeometry(.13,.17,.4,20),n,0,-.02,0));const or=oro();
    const aro=malla(new T.TorusGeometry(.86,.15,22,72),or,0,.98,0);ca.add(aro);const d=malla(new T.CylinderGeometry(.84,.84,.12,64),mat('#EAF6FF',{roughness:.25}),0,.98,0);d.rotation.x=Math.PI/2;ca.add(d);
    this.cv=document.createElement('canvas');this.cv.width=this.cv.height=640;this.tx=new T.CanvasTexture(this.cv);this.tx.colorSpace=T.SRGBColorSpace;this.tx.anisotropy=8;
    const cg=new T.SphereGeometry(1.7,48,24,0,6.2832,0,.5);cg.rotateX(Math.PI/2);{const p=cg.attributes.position,u=cg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/1.63,.5+p.getY(i)/1.63)}
    const cara=new T.Mesh(cg,new T.MeshPhysicalMaterial({map:this.tx,roughness:.18,clearcoat:1,clearcoatRoughness:.08,emissive:'#fff',emissiveMap:this.tx,emissiveIntensity:.18}));cara.position.set(0,.98,-1.43);ca.add(cara);
    const rf=new T.Mesh(new T.PlaneGeometry(1.7,2,8,12),mat(C.r,{side:2,roughness:.6}));rf.castShadow=rf.receiveShadow=true;this.capa=rf;cu.add(rf)}
  cara(p,t,boca){const c=this.cv.getContext('2d'),w=640;const g=c.createRadialGradient(250,220,40,320,320,340);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#CFE9FB');c.fillStyle=g;c.fillRect(0,0,w,w);
    const pest=((t+1.7)%2.9)<.1&&p.ojo<1.2?.08:1;for(const s of[-1,1]){const x=320+s*118,y=290,r=74*lerp(1,p.ojo,.75);c.save();c.translate(x,y);c.scale(1,Math.max(.07,pest*Math.min(1.1,p.ojo)));c.beginPath();c.arc(0,0,r,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=13;c.strokeStyle=C.n;c.stroke();c.clip();const px=p.mx*30,py=-p.my*30;c.beginPath();c.arc(px,py,38,0,7);c.fillStyle=C.n;c.fill();c.beginPath();c.arc(px+13,py-15,13,0,7);c.arc(px-12,py+14,6,0,7);c.fillStyle='#fff';c.fill();c.restore();
      const cy=y-r-34-p.cy*26-(s>0?(p.cyd||0)*46:0);c.save();c.translate(x,cy);c.rotate(s*(-p.ceja*.42));c.beginPath();c.moveTo(-60,10);c.quadraticCurveTo(0,-20,60,10);c.lineWidth=27;c.lineCap='round';c.strokeStyle=C.n;c.stroke();c.restore()}
    const my=462;c.lineCap='round';if(boca>.1){const a=lerp(44,64,cl(p.son)),b=12+boca*62;c.save();c.beginPath();c.moveTo(320-a,my-6);c.quadraticCurveTo(320,my-6+(p.son>0?10:-14),320+a,my-6);c.quadraticCurveTo(320+a*.8,my+b,320,my+b);c.quadraticCurveTo(320-a*.8,my+b,320-a,my-6);c.closePath();c.fillStyle='#3A1030';c.fill();c.clip();c.beginPath();c.ellipse(320,my+b+4,46,26,0,0,7);c.fillStyle='#FF6B81';c.fill();c.fillStyle='#fff';c.fillRect(320-a,my-10,a*2,13);c.restore();c.lineWidth=11;c.strokeStyle=C.n;c.stroke()}
    else{c.beginPath();c.moveTo(320-66,my+4-p.son*12);c.quadraticCurveTo(320+(p.son>.3?18:0),my+4+p.son*58,320+66,my-p.son*16);c.lineWidth=18;c.strokeStyle=C.n;c.stroke()}
    for(const s of[-1,1]){c.beginPath();c.ellipse(320+s*196,420,40,24,0,0,7);c.fillStyle='rgba(255,120,140,.33)';c.fill()}
    c.beginPath();c.arc(320,320,262,3.65,4.35);c.lineWidth=26;c.strokeStyle='rgba(255,255,255,.95)';c.stroke();c.beginPath();c.arc(320,320,262,4.5,4.62);c.stroke();this.tx.needsUpdate=true}
  poner(p,t,boca=0){const g=this.g,cu=this.cu,ph=t*13;const bob=p.paso*Math.abs(Math.sin(ph))*.16+Math.sin(t*3)*.018*(1-p.paso);g.position.set(p.x,p.y+bob,p.z);g.rotation.set(0,p.ry,0);const q=p.sq;g.scale.set(p.s*(1+q*.35),p.s*(1-q*.45),p.s*(1+q*.35));cu.rotation.set(p.rx,0,p.rz);
    this.pi.forEach((l,i)=>{const s=i?1:-1;l.rotation.x=p.paso*Math.sin(ph+(i?Math.PI:0))*1.05+p.vuelo*(.55+Math.sin(t*9+i*2)*.14);l.rotation.z=s*.05});
    [[p.ix,p.iy,p.iz,-1],[p.dx,p.dy,p.dz,1]].forEach(([x,y,z,s],i)=>{z+=p.paso*Math.sin(ph+(i?0:Math.PI))*.75;y+=p.paso*.18+Math.sin(t*3+i)*.02;const a=new T.Vector3(s*.46,1.72,0),b=new T.Vector3(x,y,z),m=a.clone().lerp(b,.5);const l=a.distanceTo(b),h=Math.sqrt(Math.max(.02,1.3-l*l))*.42;m.x+=s*h;m.y-=h*.55;m.z-=h*.3;const cv=new T.QuadraticBezierCurve3(a,m,b);this.br[i].geometry.dispose();this.br[i].geometry=new T.TubeGeometry(cv,14,.155,12);this.ma[i].position.copy(b)});
    this.ca.rotation.set(p.crx-q*.2,p.cry,p.crz+Math.sin(t*2.1)*.025);
    const pa=this.capa.geometry.attributes.position;for(let j=0,k=0;j<=12;j++)for(let i=0;i<=8;i++,k++){const v=j/12,u=i/4-1,on=Math.sin(t*7-v*4+u*1.6)*.1*v+Math.sin(t*4.3+u*3)*.05*v,w=lerp(.46,.98,v);const at=p.viento;pa.setXYZ(k,u*w*(1-.12*at),1.93-v*lerp(1.6,.75,at)+on*at*2,-.36+(1-u*u)*-.12-v*lerp(.42,1.75,at)-on*1.6)}pa.needsUpdate=true;this.capa.geometry.computeVertexNormals();this.cara(p,t,boca)}
  lente(cam){const v=this.ca.localToWorld(new T.Vector3(0,.98,.1)),b=this.ca.localToWorld(new T.Vector3(0,1.84,.1));v.project(cam);b.project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H;return{x,y,r:Math.hypot((b.x+1)/2*W-x,(1-b.y)/2*H-y)}}}

// ---- Montaje: elige la escena y resuelve la transición ----
export const lienzo=document.getElementById('c');const c2=lienzo.getContext('2d');
const dib=(e,t)=>{const cam=e.pintar(t);R.render(e.s,cam);return R.domElement};
export function pintar(peli,t){const es=peli.escenas;let i=es.length-1;while(i>0&&t<es[i].en)i--;c2.globalAlpha=1;const sig=es[i+1],act=es[i];
  const ent=sig&&sig.tr&&t>=sig.en-sig.tr.d?sig:null;
  if(ent){const q=(t-(ent.en-ent.tr.d))/ent.tr.d,tp=ent.tr.tipo;
    c2.drawImage(dib(act,t),0,0,W,H);
    if(tp==='lupa'){const l=act.lente();const e=E.in(q),r=lerp(l.r*.78,2300,e),x=lerp(l.x,W/2,E.io(q)),y=lerp(l.y,H/2,E.io(q)),b=dib(ent,t),z=lerp(1.35,1,E.out(q));c2.save();c2.beginPath();c2.arc(x,y,r,0,7);c2.clip();c2.globalAlpha=cl(q*5);const cx=lerp(l.x,W/2,q),cy=lerp(l.y,H/2,q);c2.translate(cx,cy);c2.scale(z,z);c2.drawImage(b,-W/2,-H/2,W,H);c2.restore();
      const g=c2.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'#FFE68A');g.addColorStop(.5,'#FFB81C');g.addColorStop(1,'#C97A00');c2.lineWidth=r*.17;c2.strokeStyle=g;c2.beginPath();c2.arc(x,y,r*1.085,0,7);c2.stroke();c2.lineWidth=r*.02;c2.strokeStyle='rgba(255,255,255,.75)';c2.beginPath();c2.arc(x,y,r*1.12,3.5,4.6);c2.stroke()}
    else if(tp==='capa'){const x0=lerp(W+500,-W-900,E.io(q)),an=W+520;if(q>.5)c2.drawImage(dib(ent,t),0,0,W,H);const on=y=>Math.sin(y*.0042+q*9)*110+Math.sin(y*.011+q*14)*34;c2.beginPath();for(let y=-20;y<=H+20;y+=20)c2.lineTo(x0+on(y),y);for(let y=H+20;y>=-20;y-=20)c2.lineTo(x0+an+on(y+500)+120,y);c2.closePath();const g=c2.createLinearGradient(x0-150,0,x0+an+150,260);for(let k=0;k<=10;k++)g.addColorStop(k/10,k%2?'#F4405B':'#A9142D');c2.fillStyle=g;c2.shadowColor='rgba(10,5,40,.5)';c2.shadowBlur=80;c2.fill();c2.shadowBlur=0}
    else if(tp==='destello'){c2.globalAlpha=E.in(q);c2.fillStyle='#FFF6D6';c2.fillRect(0,0,W,H);c2.globalAlpha=1}
  }else{c2.drawImage(dib(act,t),0,0,W,H);if(act.tr?.tipo==='destello'&&t<act.en+.4){c2.globalAlpha=1-E.out((t-act.en)/.4);c2.fillStyle='#FFF6D6';c2.fillRect(0,0,W,H);c2.globalAlpha=1}
    if(act.nota&&t>act.nota&&t<act.notaFin){c2.globalAlpha=.8*cl((t-act.nota)*4);c2.font='700 34px Barlow';c2.textAlign='left';c2.fillStyle='#fff';c2.fillText('Ejemplo ilustrativo',80,485);c2.globalAlpha=1}}
  const v=c2.createRadialGradient(W/2,H*.46,H*.36,W/2,H*.5,H*.74);v.addColorStop(0,'rgba(20,8,50,0)');v.addColorStop(1,'rgba(20,8,50,.3)');c2.fillStyle=v;c2.fillRect(0,0,W,H)}
