// Dibujos animados que acompañan a la voz. Cada uno se dibuja centrado en 0,0.
// o = objeto del guion, u = segundos desde que apareció, ev(nombre) = segundos desde ese momento (negativo si falta)
const LN=10,P={cel:'#CFEAF7',piel:'#FFB98A',verde:'#2FB67C',lila:'#6C63C7',linea:'#D9D7E6'};
const forma=(c,fill,w=LN)=>{if(fill){c.fillStyle=fill;c.fill()}if(w){c.strokeStyle=C.n;c.lineWidth=w;c.lineJoin='round';c.stroke()}};
const txt=(c,s,x,y,z,col=C.n,al='center',p=700)=>{c.font=F(z,p);c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(s,x,y);c.textAlign='left'};
const barra=(c,x,y,w,h=22,col=P.linea)=>{rr(c,x,y,w,h,h/2);c.fillStyle=col;c.fill()};
const dib={
  papel(c,o,u,ev){const w=640,h=860;rr(c,-w/2,-h/2,w,h,22);forma(c,'#fff');
    barra(c,-260,-370,250,34,C.n);const tz=o.tz||54;barra(c,-260,-315,150,18);
    const k=o.fila??3,m=ev('marca');
    for(let i=0;i<6;i++){const y=-215+i*108;if(i===k&&m>0){const q=io(m/.3);c.fillStyle=C.y;c.fillRect(-290,y-40,580*q,84);c.globalAlpha=q;txt(c,o.texto,-262,y+20,tz,C.n,'left');txt(c,o.monto,262,y+20,tz,C.n,'right');c.globalAlpha=1}
      else{const a=[250,190,280,230,170,220][i];barra(c,-260,y-11,a);barra(c,160,y-11,100)}}
    const q=io((m-.25)/.45);if(q>0){const y=-215+k*108;c.strokeStyle=C.r;c.lineWidth=13;c.lineCap='round';c.beginPath();for(let j=0;j<=60*q;j++){const a=-2.5+j/60*6.9;c.lineTo(Math.cos(a)*(312+j*.3),y+Math.sin(a)*(66+j*.12))}c.stroke()}},
  lupa(c){c.save();c.rotate(-.75);rr(c,-24,140,48,190,24);forma(c,C.r);c.restore();c.beginPath();c.arc(0,0,145,0,7);c.fillStyle='rgba(207,234,247,.45)';c.fill();c.strokeStyle=C.n;c.lineWidth=30;c.stroke();c.beginPath();c.arc(0,0,105,3.6,4.5);c.strokeStyle='#fff';c.lineWidth=14;c.lineCap='round';c.stroke()},
  billete(c,o,u){if(o.alas){const f=Math.sin(u*17)*.55;for(const s of[-1,1]){c.save();c.scale(s,1);c.translate(130,-30);c.rotate(-.5+f);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(40,-130,170,-130,200,-70);c.bezierCurveTo(170,-55,175,-30,140,-22);c.bezierCurveTo(130,5,70,30,0,30);c.closePath();forma(c,'#fff',8);c.restore()}}
    rr(c,-160,-82,320,164,16);forma(c,P.verde);rr(c,-134,-58,268,116,10);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=5;c.stroke();c.beginPath();c.arc(0,0,48,0,7);c.fillStyle='#fff';c.fill();txt(c,'$',0,25,72,P.verde)},
  billetera(c,o,u,ev){const v=ev('vacia'),q=v>0?io(v/.5):0;rr(c,-240,-150,480,320,44);forma(c,P.lila);c.beginPath();c.moveTo(-240,-70);c.lineTo(240,-70);c.strokeStyle=C.n;c.lineWidth=8;c.stroke();rr(c,110,-15,150,90,30);forma(c,C.y);c.beginPath();c.arc(170,30,15,0,7);c.fillStyle=C.n;c.fill();
    for(const x of[-150,-30]){c.beginPath();c.arc(x,20,24,0,7);c.fillStyle='#fff';c.fill();c.beginPath();c.arc(x+Math.sin(u*2)*6,20-8*(1-q),12,0,7);c.fillStyle=C.n;c.fill()}
    c.beginPath();q>.5?c.arc(-90,118,30,3.5,5.9):c.arc(-90,75,30,.3,2.8);c.strokeStyle='#fff';c.lineWidth=9;c.lineCap='round';c.stroke()},
  calendario(c,o,u,ev){const d=o.dur||2,e=ev('cuenta'),v=cl(e/d)*(o.hasta-1),n=1+Math.floor(v+1e-6),f=e>0&&v<o.hasta-1?v%1:0;
    rr(c,-230,-230,460,480,34);forma(c,'#fff');c.save();rr(c,-230,-230,460,130,[34,34,0,0]);forma(c,C.r);c.restore();txt(c,o.rotulo||'MES',0,-142,62,'#fff');for(const x of[-120,120]){rr(c,x-14,-268,28,78,14);forma(c,'#fff',8)}
    const s=1-.25*Math.sin(f*Math.PI);c.save();c.translate(0,85);c.scale(1,s);txt(c,String(n),0,85,240);c.restore()},
  numero(c,o,u,ev){const d=o.dur||1.2,q=out(ev('cuenta')/d),n=pesos((o.desde||0)+(o.hasta-(o.desde||0))*q);let z=o.tam||240;c.font=F(z);while(c.measureText(pesos(o.hasta)).width>860){z-=4;c.font=F(z)}const k=1+.09*Math.max(0,1-Math.abs(ev('cuenta')-d)/.18);c.scale(k,k);txt(c,n,0,z*.35,z,o.color?C[o.color]:C.y)},
  banco(c,o,u,ev){const nv=ev('nervioso')>0;if(nv)c.translate(Math.sin(u*48)*5,0);
    rr(c,-300,190,600,60,12);forma(c,'#fff');rr(c,-260,-70,520,262,0);forma(c,o.color||P.lila);for(const x of[-215,-95,45,165]){rr(c,x-2,-60,54,250,8);forma(c,'#fff',8)}
    c.beginPath();c.moveTo(-320,-70);c.lineTo(0,-265);c.lineTo(320,-70);c.closePath();forma(c,'#fff');txt(c,o.rotulo||'BANCO',0,-102,o.rotulo?78:66);
    if(!o.serio){const ex=nv?Math.sin(u*7)*13:Math.sin(u*1.7)*8;for(const x of[-62,62]){c.beginPath();c.arc(x,25,50,0,7);forma(c,'#fff',8);c.beginPath();c.arc(x+ex,nv?25:35,nv?15:21,0,7);c.fillStyle=C.n;c.fill()}
      c.beginPath();if(nv){c.moveTo(-50,128);for(let i=0;i<=5;i++)c.lineTo(-50+i*20,128+(i%2?-12:8))}else c.arc(0,98,34,.3,2.84);c.strokeStyle=C.n;c.lineWidth=11;c.lineCap='round';c.stroke();
      if(nv)for(const[i,x]of[[0,-330],[.5,335]]){const f=(u*1.3+i)%1;c.globalAlpha=1-f;c.save();c.translate(x,-60+f*140);c.beginPath();c.moveTo(0,-32);c.bezierCurveTo(30,10,24,32,0,32);c.bezierCurveTo(-24,32,-30,10,0,-32);forma(c,'#6CC7F0',6);c.restore();c.globalAlpha=1}}},
  contrato(c,o,u){rr(c,-210,-280,420,560,20);forma(c,'#fff');barra(c,-150,-215,190,30,C.n);for(let i=0;i<5;i++)barra(c,-150,-140+i*48,[300,270,300,240,180][i],18);
    const k=1+.05*Math.sin(u*6);c.save();c.translate(0,180);c.scale(k,k);rr(c,-165,-65,330,110,14);c.setLineDash([22,15]);c.strokeStyle=C.r;c.lineWidth=9;c.stroke();c.setLineDash([]);txt(c,o.firma||'¿firma?',0,14,66,C.r);c.restore()},
  sobre(c,o,u){rr(c,-200,-130,400,260,20);forma(c,'#fff');c.beginPath();c.moveTo(-192,-118);c.lineTo(0,40);c.lineTo(192,-118);c.strokeStyle=C.n;c.lineWidth=LN;c.lineJoin='round';c.stroke();if(o.estela){c.lineCap='round';c.lineWidth=12;c.strokeStyle=o.estela;for(const[y,l]of[[-70,110],[0,170],[70,90]]){c.beginPath();c.moveTo(-250,y);c.lineTo(-250-l*(.7+.3*Math.sin(u*20+y)),y);c.stroke()}}},
  ticket(c,o){c.beginPath();c.moveTo(-290,-140);c.lineTo(290,-140);c.lineTo(290,-45);c.arc(290,0,45,-1.57,1.57,true);c.lineTo(290,140);c.lineTo(-290,140);c.lineTo(-290,45);c.arc(-290,0,45,1.57,-1.57,true);c.closePath();forma(c,'#fff');txt(c,o.arriba||'RECLAMO',0,-55,52,C.gris);txt(c,o.texto,0,75,118)},
  dias(c,o,u,ev){const n=o.n||10,q=cl(ev('cuenta')/(o.dur||1.5))*n;for(let i=0;i<n;i++){const x=-340+(i%5)*170,y=-85+Math.floor(i/5)*170;rr(c,x-68,y-68,136,136,20);forma(c,'#fff',8);txt(c,String(i+1),x,y+25,72,i<q?P.linea:C.n);const f=cl(q-i);if(f>0){c.strokeStyle=C.r;c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(x-42,y-42);const a=cl(f*2);c.lineTo(x-42+84*a,y-42+84*a);if(f>.5){const b=cl(f*2-1);c.moveTo(x+42,y-42);c.lineTo(x+42-84*b,y-42+84*b)}c.stroke()}}},
  cara(c,o,u,ev){let m=o.gesto||'normal';for(const k of['sorpresa','enojo','feliz'])if(ev(k)>0)m=k;
    c.beginPath();c.moveTo(-250,330);c.bezierCurveTo(-250,170,-120,150,0,150);c.bezierCurveTo(120,150,250,170,250,330);c.closePath();forma(c,C.n===o.ropa?P.lila:o.ropa||P.lila);rr(c,-45,90,90,95,30);forma(c,P.piel);
    c.beginPath();c.ellipse(0,-20,155,172,0,0,7);forma(c,P.piel);c.beginPath();c.moveTo(-160,-30);c.bezierCurveTo(-190,-240,190,-250,160,-30);c.bezierCurveTo(130,-110,40,-125,-20,-120);c.bezierCurveTo(-90,-118,-140,-90,-160,-30);forma(c,'#3A2A25');
    const pest=(u%3.1)<.12;for(const x of[-58,58]){c.beginPath();if(pest){c.moveTo(x-20,-5);c.lineTo(x+20,-5);c.strokeStyle=C.n;c.lineWidth=9;c.stroke()}else{const r=m==='sorpresa'?36:26;c.arc(x,-5,r,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle=C.n;c.lineWidth=6;c.stroke();c.beginPath();c.arc(x+(o.mira||0)*9,-3,m==='sorpresa'?12:14,0,7);c.fillStyle=C.n;c.fill()}
      c.beginPath();const s=Math.sign(x);if(m==='enojo'){c.moveTo(x-s*34,-32);c.lineTo(x+s*28,-60)}else{const h=m==='sorpresa'?-78:-54;c.moveTo(x-28,h);c.quadraticCurveTo(x,h-14,x+28,h)}c.strokeStyle='#3A2A25';c.lineWidth=12;c.lineCap='round';c.stroke()}
    c.beginPath();if(m==='sorpresa')c.ellipse(0,88,24,32,0,0,7);else if(m==='enojo')c.arc(0,115,38,3.6,5.8);else c.arc(0,m==='feliz'?58:66,m==='feliz'?52:36,.35,2.8);if(m==='sorpresa'){c.fillStyle=C.n;c.fill()}else{c.strokeStyle=C.n;c.lineWidth=11;c.stroke()}},
  signo(c,o,u){c.rotate(Math.sin(u*5)*.09);const z=o.tam||420;c.font=F(z);c.textAlign='center';c.lineWidth=26;c.lineJoin='round';c.strokeStyle='#fff';c.strokeText(o.t||'?',0,z*.35);txt(c,o.t||'?',0,z*.35,z,C[o.color||'r'])},
  texto(c,o){const z=o.tam||120;c.font=F(z);const w=c.measureText(o.t).width,osc=o.color==='n';c.fillStyle=osc?C.n:C.y;c.fillRect(-w/2-z*.22,-z*.66,w+z*.44,z*1.32);txt(c,o.t,0,z*.35,z,osc?C.y:C.n)},
  comentario(c,o,u,ev){rr(c,-430,-95,860,190,95);forma(c,'#fff');c.beginPath();c.arc(-330,0,56,0,7);c.fillStyle=C.n;c.fill();c.fillStyle=C.y;c.beginPath();c.arc(-330,-14,18,0,7);c.fill();c.beginPath();c.arc(-330,38,30,3.14,0);c.fill();const n=Math.floor(cl(ev('escribe')/.7)*o.t.length);txt(c,o.t.slice(0,n)+(Math.floor(u*2.5)%2?'|':''),-240,32,92,C.n,'left')}
};
// Escena armada con dibujos: cada objeto entra, se mueve y sale en el momento que marca la voz
esc.dibujo=(c,s,t)=>{const osc=s.fondo==='azul';c.fillStyle=osc?C.n:s.fondo==='blanco'?C.w:C.y;c.fillRect(0,0,W,H);
  c.fillStyle=osc?'#201D50':s.fondo==='blanco'?'#F4F2FA':'#FFDB5C';c.beginPath();c.arc(W/2,900,560+Math.sin(t*1.3)*14,0,7);c.fill();
  for(const o of s.objetos){const u=t-(o._en||0);if(u<=0)continue;const f=o._fin!=null?t-o._fin:-1;if(f>.35)continue;
    let x=o.x??W/2,y=o.y??900,z=o.s??1,r=o.r||0;for(const m of o.mov||[]){const q=io((t-m._en)/(m.dur||.6));if(q<=0)continue;x+=((m.x??x)-x)*q;y+=((m.y??y)-y)*q-(m.arco||0)*Math.sin(q*Math.PI);z+=((m.s??z)-z)*q;r+=((m.r??r)-r)*q}
    const e=out(u/.4);if(o.entra==='cae')y-=(1-back(u/.45))*1300;else if(o.entra==='izq')x-=(1-e)*1000;else if(o.entra==='der')x+=(1-e)*1000;else if(o.entra==='sube')y+=(1-e)*1200;else if(o.entra!=='ya')z*=Math.max(.001,back(u/.32));
    if(f>0)z*=Math.max(.001,1-io(f/.3));if(!o.quieto)y+=Math.sin(t*2.1+x)*6;
    c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);c.globalAlpha=1;dib[o.d](c,o,u,n=>o._ev&&o._ev[n]!=null?t-o._ev[n]:-1);c.restore();c.globalAlpha=1}};

// --- Voz ---
const bajar=async p=>{const r=await fetch(p);return r.ok?r.arrayBuffer():null};
// Corta una grabación seguida en tantas partes como escenas, por las pausas más largas
function cortar(b,n){const d=b.getChannelData(0),sr=b.sampleRate,h=Math.round(sr*.02),e=[];for(let i=0;i+h<=d.length;i+=h){let q=0;for(let j=i;j<i+h;j++)q+=d[j]*d[j];e.push(Math.sqrt(q/h))}
  const o=[...e].sort((a,b)=>a-b),piso=o[Math.floor(o.length*.1)],alto=o[Math.floor(o.length*.95)],um=Math.max(piso*2.5,alto*.07);
  let a=e.findIndex(x=>x>um),z=e.length-1;while(z>a&&e[z]<=um)z--;const p=[];let k=-1;for(let i=a;i<=z;i++){if(e[i]<=um){if(k<0)k=i}else if(k>=0){p.push([k,i]);k=-1}}
  const c=p.sort((x,y)=>(y[1]-y[0])-(x[1]-x[0])).slice(0,n-1).sort((x,y)=>x[0]-y[0]);if(c.length<n-1)throw new Error(`en la grabación hay ${c.length+1} partes y el guion tiene ${n}`);
  if(n>1&&Math.min(...c.map(q=>q[1]-q[0]))*.02<.45)avisos.push('hay una pausa corta entre partes: revisar los cortes');
  const m=.06*sr;let i=a;return[...c,[z+1,0]].map(q=>{const r=[Math.max(0,i*h-m),Math.min(d.length,q[0]*h+m)];i=q[1];return r})}
const avisos=[];
async function preparar(g,n){const voces=g.escenas.filter(s=>s.voz);if(!voces.length)return;
  const ac=new OfflineAudioContext(1,1,48000),mono=(b,i,f)=>{const d=b.getChannelData(0).slice(i,f);let q=0,k=0;for(const x of d)if(Math.abs(x)>.01){q+=x*x;k++}const pk=d.reduce((a,x)=>Math.max(a,Math.abs(x)),0),v=Math.min(.16/Math.sqrt(q/Math.max(1,k)),.95/pk);for(let j=0;j<d.length;j++)d[j]*=v;return d};
  let prop=null,ext;for(ext of['m4a','ogg','opus','mp3','wav'])if(prop=await bajar(`voces/${n}.${ext}`))break;
  // Con voces/NOMBRE.json (instante en que empieza cada palabra) los cortes y los dibujos siguen a la voz real
  const tj=prop&&await bajar(`voces/${n}.json`),tp=tj&&JSON.parse(new TextDecoder().decode(tj));
  if(tp){const b=await ac.decodeAudioData(prop),cs=voces.map(s=>s.voz.split(/\s+/).length);if(cs.reduce((a,x)=>a+x,0)!==tp.length)throw new Error(`el guion tiene ${cs.reduce((a,x)=>a+x,0)} palabras y los tiempos ${tp.length}`);
    let k=0;voces.forEach((s,i)=>{const w=tp.slice(k,k+=cs[i]),ini=Math.max(0,w[0]-.05),d=b.getChannelData(0),sr=b.sampleRate;let fin=Math.min(d.length,Math.round((k<tp.length?tp[k]-.05:b.duration)*sr));
      while(fin>w.at(-1)*sr&&Math.abs(d[fin-1])<.012)fin--;fin=Math.min(d.length,fin+Math.round(.05*sr));s._a=mono(b,Math.round(ini*sr),fin);const f=Math.min(480,s._a.length);for(let j=0;j<f;j++){s._a[j]*=j/f;s._a[s._a.length-1-j]*=j/f}s._pal=w.map(x=>x-ini)});g._voz='grabada'}
  else if(prop){const b=await ac.decodeAudioData(prop);cortar(b,voces.length).forEach((r,i)=>voces[i]._a=mono(b,...r));g._voz='grabada'}
  else for(let i=0;i<voces.length;i++){const w=await bajar(`voces/${n}/${i+1}.wav`);if(!w)continue;const b=await ac.decodeAudioData(w),[r]=cortar(b,1);voces[i]._a=mono(b,...r);g._voz='provisoria'}
  for(const s of g.escenas){if(!s.voz)continue;const lead=.18,vd=s._a?s._a.length/48000:s.voz.length/14.5;s._lead=lead;s.dur=lead+vd+(s.aire??.22);
    const m=x=>{if(typeof x!=='string')return x;const i=s.voz.toLowerCase().indexOf(x.toLowerCase());if(i<0)throw new Error(`"${x}" no está en la voz: ${s.voz}`);if(s._pal){const antes=s.voz.slice(0,i),k=antes.split(/\s+/).length-1;return lead+s._pal[k]}return lead+vd*i/s.voz.length};
    for(const o of s.objetos||[]){o._en=o.en==null?-1:m(o.en);if(o.fin!=null)o._fin=m(o.fin);o._ev={};for(const k in o.ev||{})o._ev[k]=m(o.ev[k]);for(const v of o.mov||[])v._en=m(v.en)}}}
// El héroe que ayuda a recuperar la plata. Mueve la boca con el volumen de la voz.
// v: 'capa' (persona), 'perro' (el que trae de vuelta) o 'lupa' (el que encuentra)
let boca=0,oscuro=false;
dib.heroe=(c,o,u,ev)=>{const v=o.v||HEROE;let m=o.gesto||'normal';for(const k of['triste','enojo','feliz','sorpresa'])if(ev(k)>0)m=k;
  const w=Math.sin(u*4.5),br=ev('senala')>0?io(ev('senala')/.3):0,al=ev('alegria')>0?io(ev('alegria')/.3):0,traje=P.lila,piel=v==='perro'?'#F3B04C':P.piel;
  c.translate(0,-Math.abs(Math.sin(u*6))*30*al);c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(-80,-30);c.bezierCurveTo(-150,60,-190,190,-215+w*22,300);c.quadraticCurveTo(-150,270+w*14,-90+w*14,312);c.quadraticCurveTo(-20,275-w*12,50+w*12,312);c.quadraticCurveTo(130,272+w*14,215+w*22,296);c.bezierCurveTo(190,190,150,60,80,-30);c.closePath();forma(c,C.r);
  for(const s of[-1,1]){rr(c,s*52-34,190,68,125,20);forma(c,traje);rr(c,s*56-46,282,92,58,26);forma(c,C.y)}
  const brazo=(pts)=>{const tr=()=>{c.beginPath();c.moveTo(...pts[0]);c.quadraticCurveTo(...pts[1],...pts[2])};tr();c.strokeStyle=C.n;c.lineWidth=66;c.stroke();tr();c.strokeStyle=traje;c.lineWidth=46;c.stroke();c.beginPath();c.arc(...pts[2],37,0,7);forma(c,C.y)};
  const mez=(a,b,q)=>a.map((p,i)=>p.map((x,j)=>x+(b[i][j]-x)*q));
  const jarra=s=>[[s*88,20],[s*235,75],[s*128,165]],arriba=s=>[[s*88,20],[s*200,10],[s*225,-130]],apunta=[[88,20],[190,40],[285,-50]];
  brazo(mez(jarra(-1),arriba(-1),al));
  rr(c,-108,-30,216,240,66);forma(c,traje);c.save();rr(c,-108,-30,216,240,66);c.clip();c.fillStyle=C.n;c.fillRect(-120,150,240,34);c.restore();rr(c,-30,144,60,46,10);forma(c,C.y,8);
  c.beginPath();c.arc(0,72,52,0,7);forma(c,C.y);c.beginPath();c.arc(2,74,24,-2.5,1.9);c.strokeStyle=C.n;c.lineWidth=11;c.stroke();c.beginPath();c.moveTo(-38,66);c.lineTo(-12,34);c.lineTo(-4,72);c.closePath();c.fillStyle=C.n;c.fill();
  brazo(mez(mez(jarra(1),apunta,br),arriba(1),al));
  c.save();c.translate(0,-165);c.rotate(Math.sin(u*2.3)*.03);
  if(v==='perro'){for(const s of[-1,1]){c.beginPath();c.moveTo(s*85,-100);c.bezierCurveTo(s*190,-125,s*215+w*4,20,s*165,75);c.bezierCurveTo(s*125,85,s*110,10,s*85,-100);forma(c,'#C97F22')}
    c.beginPath();c.ellipse(0,0,140,138,0,0,7);forma(c,piel)}
  else if(v==='lupa'){rr(c,-28,110,56,60,12);forma(c,C.n);c.beginPath();c.arc(0,0,142,0,7);forma(c,'#EAF6FD');c.beginPath();c.arc(0,0,142,0,7);c.strokeStyle=C.n;c.lineWidth=40;c.stroke();c.strokeStyle=C.y;c.lineWidth=20;c.stroke();c.beginPath();c.arc(0,0,108,3.7,4.4);c.strokeStyle='#fff';c.lineWidth=14;c.stroke()}
  else{c.beginPath();c.ellipse(0,0,138,142,0,0,7);forma(c,piel);c.beginPath();c.moveTo(-143,-12);c.bezierCurveTo(-175,-195,20,-235,105,-150);c.bezierCurveTo(160,-120,155,-50,141,-12);c.bezierCurveTo(120,-85,60,-90,20,-112);c.bezierCurveTo(-30,-75,-120,-85,-143,-12);forma(c,'#3A2A25')}
  // antifaz
  if(v!=='lupa'){c.beginPath();c.moveTo(-139,-32);c.quadraticCurveTo(-70,-66,0,-36);c.quadraticCurveTo(70,-66,139,-32);c.quadraticCurveTo(140,28,75,40);c.quadraticCurveTo(25,40,0,8);c.quadraticCurveTo(-25,40,-75,40);c.quadraticCurveTo(-140,28,-139,-32);c.closePath();c.fillStyle=C.n;c.fill()}
  const pest=(u%3.3)<.11,R=m==='sorpresa'?35:30;for(const x of[-60,60]){const s=Math.sign(x);if(pest){c.beginPath();c.moveTo(x-24,-6);c.lineTo(x+24,-6);c.strokeStyle=v==='lupa'?C.n:'#fff';c.lineWidth=9;c.stroke()}else{c.beginPath();c.arc(x,-6,R,0,7);c.fillStyle='#fff';c.fill();if(v==='lupa'){c.strokeStyle=C.n;c.lineWidth=8;c.stroke()}c.beginPath();c.arc(x+(o.mira||0)*10,-4,m==='sorpresa'?12:15,0,7);c.fillStyle=C.n;c.fill();c.beginPath();c.arc(x+(o.mira||0)*10+5,-10,5,0,7);c.fillStyle='#fff';c.fill()}
    c.beginPath();if(m==='enojo'){c.moveTo(x-s*36,-42);c.lineTo(x+s*36,-68)}else if(m==='triste'){c.moveTo(x-s*34,-72);c.lineTo(x+s*36,-52)}else{const y=m==='sorpresa'?-74:-60;c.moveTo(x-30,y);c.quadraticCurveTo(x,y-16,x+30,y)}c.strokeStyle=v==='perro'?'#8A5212':v==='lupa'?C.n:'#3A2A25';c.lineWidth=13;c.stroke()}
  let by=78;if(v==='perro'){c.beginPath();c.ellipse(0,70,72,54,0,0,7);c.fillStyle='#FFE3B3';c.fill();c.beginPath();c.ellipse(0,42,25,18,0,0,7);c.fillStyle=C.n;c.fill();by=86}
  const b=boca;c.beginPath();if(b>.12){c.ellipse(0,by,34-b*6,7+b*24,0,0,7);c.fillStyle=C.n;c.fill();c.save();c.clip();c.beginPath();c.ellipse(0,by+b*24,24,13,0,0,7);c.fillStyle='#F2637A';c.fill();c.restore()}else if(m==='sorpresa'){c.ellipse(0,by,14,17,0,0,7);c.fillStyle=C.n;c.fill()}else{if(m==='triste'||m==='enojo')c.arc(0,by+24,30,3.7,5.7);else if(v==='perro'){c.moveTo(-34,by-8);c.quadraticCurveTo(-16,by+18,0,by-4);c.quadraticCurveTo(16,by+18,34,by-8)}else{c.moveTo(-34,by-6);c.quadraticCurveTo(8,by+30,40,by-14)}c.strokeStyle=C.n;c.lineWidth=11;c.stroke()}
  c.restore()};
let HEROE='lupa';
// Mano que tira de la plata
dib.mano=(c,o)=>{rr(c,40,-75,420,150,20);forma(c,C.n);rr(c,10,-85,70,170,18);forma(c,'#fff');rr(c,-120,-70,150,140,55);forma(c,P.piel);for(const y of[-42,0,42]){rr(c,-165,y-22,95,42,21);forma(c,P.piel,8)}};
{const base=esc.dibujo;esc.dibujo=(c,s,t)=>{boca=0;oscuro=s.fondo==='azul';if(s._a){const i=Math.floor((t-s._lead)*48000);if(i>=0&&i<s._a.length){let q=0,n=0;for(let j=i;j<Math.min(i+2400,s._a.length);j+=8){q+=s._a[j]**2;n++}boca=cl(Math.sqrt(q/Math.max(1,n))*4.2)}}base(c,s,t)}}
// Compras: paquete, avión y pantalla
dib.paquete=c=>{rr(c,-170,-140,340,290,18);forma(c,'#E0A868');c.fillStyle='#F6DDB8';c.fillRect(-38,-135,76,110);c.beginPath();c.moveTo(-170,-25);c.lineTo(170,-25);c.strokeStyle=C.n;c.lineWidth=8;c.stroke();barra(c,40,95,95,18,C.n);barra(c,40,62,60,18,C.n)};
dib.avion=c=>{c.beginPath();c.moveTo(-50,-40);c.lineTo(-10,-190);c.lineTo(45,-190);c.lineTo(75,-40);c.closePath();forma(c,P.lila);c.beginPath();c.moveTo(-215,-40);c.lineTo(-245,-150);c.lineTo(-190,-150);c.lineTo(-130,-45);c.closePath();forma(c,P.lila);
  c.beginPath();c.moveTo(-220,-45);c.lineTo(130,-50);c.bezierCurveTo(230,-45,265,0,225,30);c.bezierCurveTo(190,55,60,55,-110,50);c.bezierCurveTo(-180,45,-215,10,-220,-45);c.closePath();forma(c,'#fff');for(const x of[-90,-30,30,90]){c.beginPath();c.arc(x,-10,14,0,7);c.fillStyle=C.n;c.fill()}
  c.beginPath();c.moveTo(-40,25);c.lineTo(-110,180);c.lineTo(-50,180);c.lineTo(85,25);c.closePath();forma(c,P.lila)};
dib.pantalla=(c,o,u)=>{rr(c,-60,120,120,60,8);forma(c,'#fff');rr(c,-230,-150,460,290,26);forma(c,C.n);rr(c,-205,-125,410,240,14);c.fillStyle=C.r;c.fill();const k=1+.07*Math.sin(u*6);c.save();c.scale(k,k);c.beginPath();c.moveTo(-40,-60);c.lineTo(65,-5);c.lineTo(-40,50);c.closePath();c.fillStyle='#fff';c.fill();c.restore()};
// Requisito con tilde (tiene que cumplirse) o cruz (no tiene que estar)
dib.requisito=(c,o,u)=>{rr(c,-420,-85,840,170,34);forma(c,'#fff');const q=cl((u-.2)/.35),ok=o.si;c.beginPath();c.arc(-325,0,56,0,7);c.fillStyle=ok?P.verde:C.r;c.fill();c.strokeStyle='#fff';c.lineWidth=17;c.lineCap='round';c.lineJoin='round';
  const tr=(p,k)=>{c.beginPath();c.moveTo(...p[0]);c.lineTo(p[0][0]+(p[1][0]-p[0][0])*k,p[0][1]+(p[1][1]-p[0][1])*k);c.stroke()};if(q>0){if(ok){tr([[-352,2],[-333,22]],cl(q*2));if(q>.5)tr([[-333,22],[-297,-22]],q*2-1)}else{tr([[-347,-22],[-303,22]],cl(q*2));if(q>.5)tr([[-303,-22],[-347,22]],q*2-1)}}
  txt(c,o.t,-235,o.tam?o.tam*.35:25,o.tam||72,C.n,'left')};
dib.candado=(c,o,u,ev)=>{const q=ev('cierra')>0?back(ev('cierra')/.3):0;c.lineCap='butt';const y=-60*(1-q),tr=()=>{c.beginPath();c.moveTo(-95,-20);c.lineTo(-95,-120+y);c.arc(0,-120+y,95,Math.PI,0);c.lineTo(95,q>.5?-20:-105+y)};tr();c.strokeStyle=C.n;c.lineWidth=62;c.stroke();tr();c.strokeStyle='#C9CEDB';c.lineWidth=40;c.stroke();
  rr(c,-180,-40,360,290,44);forma(c,o.color||'#fff');c.beginPath();c.arc(0,80,38,0,7);c.fillStyle=C.n;c.fill();rr(c,-16,90,32,85,14);c.fill()};
