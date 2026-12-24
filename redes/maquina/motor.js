// Motor de videos verticales. Lee un guion JSON y dibuja cada cuadro en un canvas.
const W=1080,H=1920,FPS=30;
const C={y:'#FFD02E',n:'#17153B',w:'#FFFFFF',r:'#E5354B',g:'#0E9F6E',gris:'#8A88A3'};
const F=(s,p=700)=>`${p} ${s}px Bahnschrift, "Arial Narrow", sans-serif`;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const out=x=>1-Math.pow(1-cl(x),3);
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const pesos=n=>'$'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const miles=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const X=80,MAXW=880; // el margen derecho queda libre para los botones de la app

function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}

// Texto que entra palabra por palabra. *palabra* va resaltada.
function titulo(c,txt,y,size,t,ink,hi,hiInk,max=MAXW,x=X){
  c.font=F(size);c.textBaseline='alphabetic';c.textAlign='left';
  let on=false;const words=txt.split(' ').map(w=>{let a=w.startsWith('*')||on;if(w.startsWith('*'))on=true;if(/\*[.,?!:]*$/.test(w)&&w.length>1){on=false}return{s:w.replace(/\*/g,''),a}});
  const sp=size*.24,lh=size*1.1;let lines=[[]],lw=0;
  for(const w of words){w.w=c.measureText(w.s).width;if(lw+w.w>max&&lines.at(-1).length){lines.push([]);lw=0}w.x=lw;lw+=w.w+sp;lines.at(-1).push(w)}
  let i=0;
  lines.forEach((ln,li)=>ln.forEach((w,k)=>{const p=(t-i*.055)/.2;i++;if(p<=0)return;
    const s=.7+.3*back(p),cx=x+w.x+w.w/2,cy=y+li*lh-size*.35;
    c.save();c.globalAlpha=cl(p*2);c.translate(cx,cy);c.scale(s,s);
    if(w.a){const nx=ln[k+1]&&ln[k+1].a?sp+2:0;c.fillStyle=hi;c.fillRect(-w.w/2-size*.1,-size*.5,w.w+size*.2+nx,size*1.02)}
    c.restore()}));
  i=0;
  lines.forEach((ln,li)=>ln.forEach(w=>{const p=(t-i*.055)/.2;i++;if(p<=0)return;
    const s=.7+.3*back(p),cx=x+w.x+w.w/2,cy=y+li*lh-size*.35;
    c.save();c.globalAlpha=cl(p*2);c.translate(cx,cy);c.scale(s,s);c.fillStyle=w.a?hiInk:ink;c.fillText(w.s,-w.w/2,size*.35);c.restore()}));
  return y+(lines.length-1)*lh;
}
const beat=(s,t)=>{let b=s.textos[0];for(const x of s.textos)if(t>=x.en)b=x;return b};

const esc={
  // El papel: filas de un resumen o boleta, con el marcador sobre la fila clave
  papel(c,s,t){
    c.fillStyle=C.y;c.fillRect(0,0,W,H);
    const b=beat(s,t),m=s.marca,z=io((t-m.en+.5)/.7);
    titulo(c,b.t,225+(b.tam||116)*.8,b.tam||116,t-b.en+(b.en===0?2:0),C.n,C.n,C.y);
    const rowH=112,ix=m.fila,py=790,pw=940;
    c.save();
    const sc=1+.1*z,fy=py+250+ix*rowH;
    c.translate(W/2,1180);c.scale(sc,sc);c.translate(-W/2-(z*10),-(1180+(fy-1180)*z*.9));
    c.translate(0,(1-out((t+.25)/.5))*500);
    c.rotate(-.022*(1-z*.6));
    c.shadowColor='rgba(23,21,59,.28)';c.shadowBlur=50;c.shadowOffsetY=24;c.fillStyle='#fff';
    c.fillRect(60,py,pw,250+s.filas.length*rowH+260);c.shadowColor='transparent';
    c.textAlign='left';c.fillStyle=C.n;c.font=F(50);c.fillText(s.titulo,110,py+92);
    c.font=F(32,400);c.fillStyle=C.gris;c.fillText(s.sub,110,py+142);
    c.fillStyle=C.n;c.fillRect(110,py+176,pw-100,4);
    s.filas.forEach((r,i)=>{const y=py+250+i*rowH,a=i===ix?1:1-.62*z;c.globalAlpha=a;
      if(i===ix){const q=io((t-m.en)/.35);c.fillStyle=C.y;c.fillRect(92,y-56,(pw-64)*q,84)}
      c.fillStyle=C.n;c.font=F(42,i===ix?700:400);c.textAlign='left';c.fillText(r[0],110,y);
      c.textAlign='right';c.fillText(r[1],60+pw-50,y);c.textAlign='left';
      if(i!==ix){c.fillStyle='#E4E3EC';c.fillRect(110,y+34,pw-100,2)}c.globalAlpha=1});
    const q=io((t-m.en-.3)/.5);
    if(q>0){const y=py+250+ix*rowH-14;c.strokeStyle=C.r;c.lineWidth=11;c.lineCap='round';c.beginPath();
      for(let k=0;k<=60*q;k++){const a=-2.5+k/60*6.9,rx=pw/2-34+k*.3,ry=68+Math.sin(a*2)*5+k*.12;const px=60+pw/2+Math.cos(a)*rx,yy=y+Math.sin(a)*ry;k?c.lineTo(px,yy):c.moveTo(px,yy)}c.stroke()}
    c.restore();
  },
  // La cuenta: renglones y un total que crece
  cuenta(c,s,t){
    c.fillStyle=C.n;c.fillRect(0,0,W,H);
    titulo(c,s.t,300,100,t,C.w,C.y,C.n);
    let y=760;s.renglones.forEach((r,i)=>{const p=back((t-.45-i*.5)/.3);if(t<.45+i*.5)return;c.save();c.translate(X,y);c.scale(p,p);
      c.textAlign='left';c.fillStyle=C.w;c.font=F(130);c.fillText(r[0],0,0);c.fillStyle='#B9B6DA';c.font=F(50,400);c.fillText(r[1],0,66);c.restore();y+=250});
    const at=.45+s.renglones.length*.5+.1,q=out((t-at)/.9);
    if(t>at){c.fillStyle=C.y;c.fillRect(X,y-110,MAXW*out((t-at)/.3),10);
      const n=(s.unidad||pesos)(s.total*q);let z=230;c.font=F(z);const full=pesos(s.total);while(c.measureText(full).width>MAXW){z-=4;c.font=F(z)}
      const k=1+.06*Math.max(0,1-Math.abs(t-at-.95)/.15);c.save();c.translate(X,y+130);c.scale(k,k);c.fillStyle=C.y;c.textAlign='left';c.fillText(n,0,0);c.restore();
      c.globalAlpha=q;c.fillStyle=C.w;c.font=F(54,400);c.fillText(s.pie,X,y+220);c.globalAlpha=1}
  },
  // Barras comparadas con un límite
  barras(c,s,t){
    c.fillStyle=C.n;c.fillRect(0,0,W,H);
    titulo(c,s.t,300,100,t,C.w,C.y,C.n);
    const base=1420,max=Math.max(...s.barras.map(b=>b[1])),hh=620,bw=300;
    s.barras.forEach((b,i)=>{const q=out((t-.4-i*.6)/.7);if(q<=0)return;const h=hh*b[1]/max*q,x=X+90+i*400;
      c.fillStyle=i?C.r:'#5B57A8';c.fillRect(x,base-h,bw,h);c.textAlign='center';c.fillStyle=C.w;c.font=F(76);c.fillText(miles(b[1]*q),x+bw/2,base-h-26);
      c.font=F(42,400);b[0].split('|').forEach((l,k)=>c.fillText(l,x+bw/2,base+58+k*48))});
    const q=io((t-1.9)/.5);if(q>0){const y=base-hh*s.limite[1]/max;c.strokeStyle=C.y;c.lineWidth=9;c.setLineDash([26,18]);c.beginPath();c.moveTo(X,y);c.lineTo(X+MAXW*q,y);c.stroke();c.setLineDash([]);
      c.textAlign='left';c.globalAlpha=q;c.font=F(44);const w=c.measureText(s.limite[0]).width;c.fillStyle=C.y;c.fillRect(X,y-72,w+36,62);c.fillStyle=C.n;c.fillText(s.limite[0],X+18,y-26);c.globalAlpha=1}
    c.textAlign='left';
  },
  // Una frase que ocupa toda la pantalla
  frase(c,s,t){
    c.fillStyle=s.fondo==='azul'?C.n:C.w;c.fillRect(0,0,W,H);const az=s.fondo==='azul';
    const b=beat(s,t);titulo(c,b.t,b.y||620,b.tam||164,t-b.en,az?C.w:C.n,C.y,C.n);
  },
  // Pasos numerados
  pasos(c,s,t){
    c.fillStyle=C.w;c.fillRect(0,0,W,H);
    titulo(c,s.t,300,100,t,C.n,C.y,C.n);
    s.pasos.forEach((p,i)=>{const at=.5+i*(s.cada||1.15),q=(t-at)/.28;if(q<=0)return;const y=620+i*330,k=back(q);
      c.save();c.globalAlpha=cl(q*2);c.translate((1-out(q))*-120,0);
      c.fillStyle=C.n;c.beginPath();c.arc(X+62,y+40,62*k,0,7);c.fill();c.fillStyle=C.y;c.font=F(72);c.textAlign='center';c.fillText(s.vinetas?'✓':i+1,X+62,y+66);
      c.restore();c.textAlign='left';titulo(c,p,y+32,78,t-at-.05,C.n,C.y,C.n,710,X+170)});
  },
  // Cierre: se escribe el comentario
  cierre(c,s,t){
    c.fillStyle=C.y;c.fillRect(0,0,W,H);
    const y=titulo(c,s.t,460,128,t,C.n,C.n,C.y);
    const p=back((t-.9)/.35);if(t>.9){c.save();c.translate(X+MAXW/2,y+260);c.scale(p,p);c.fillStyle='#fff';rr(c,-MAXW/2,-85,MAXW,170,85);c.fill();
      c.fillStyle=C.n;c.beginPath();c.arc(-MAXW/2+85,0,50,0,7);c.fill();c.fillStyle=C.y;c.beginPath();c.arc(-MAXW/2+85,-12,16,0,7);c.fill();c.beginPath();c.arc(-MAXW/2+85,34,27,3.14,0);c.fill();
      const n=Math.floor(cl((t-1.3)/.7)*s.palabra.length),cur=Math.floor(t*2.5)%2?'|':'';c.textAlign='left';c.font=F(72);c.fillStyle=n?C.n:C.gris;c.fillText((n?s.palabra.slice(0,n):'')+cur,-MAXW/2+170,26);c.restore()}
    c.globalAlpha=out((t-1.9)/.4);c.fillStyle=C.n;c.font=F(50,400);c.textAlign='left';s.pie.split('|').forEach((l,i)=>c.fillText(l,X,y+450+i*64));c.globalAlpha=1;
  }
};
const total=g=>g.escenas.reduce((a,s)=>a+s.dur,0);
function cuadro(c,g,T){
  let a=0,i=0;while(i<g.escenas.length-1&&T>=a+g.escenas[i].dur){a+=g.escenas[i].dur;i++}
  const s=g.escenas[i],t=T-a,p=i?io(t/.24):1;c.globalAlpha=1;
  if(p<1){const o=g.escenas[i-1];esc[o.tipo](c,o,o.dur);c.save();c.translate(0,(1-p)*H);esc[s.tipo](c,s,t);c.restore()}else esc[s.tipo](c,s,t);
  if(g.nota){c.globalAlpha=.75;c.font=F(32,400);c.textAlign='left';const cl2=['papel','cierre','pasos'].includes(s.tipo)||(['frase','dibujo'].includes(s.tipo)&&s.fondo!=='azul');c.fillStyle=cl2?C.n:C.w;c.fillText(g.nota,X,170);c.globalAlpha=1}
}

// Sonido hecho por código: base suave y efectos en cada golpe visual
async function sonido(g){
  const D=total(g),a=new OfflineAudioContext(2,Math.ceil(D*48000),48000),m=a.createGain(),hv=g._voz==="grabada";m.gain.value=hv?.3:.8;const lim=a.createDynamicsCompressor();m.connect(lim);{let q=0;for(const s of g.escenas){if(s._a&&g._voz==="grabada"){const b=a.createBuffer(1,s._a.length,48000);b.copyToChannel(s._a,0);const v=a.createBufferSource();v.buffer=b;v.connect(lim);v.start(q+s._lead)}q+=s.dur}}lim.connect(a.destination);
  const nb=a.createBuffer(1,48000,48000),nd=nb.getChannelData(0);let sd=7;for(let i=0;i<48000;i++){sd=(sd*16807)%2147483647;nd[i]=sd/1073741823-1}
  const osc=(f,t,d,v,ty='sine',f2)=>{if(t>=D)return;const o=a.createOscillator(),q=a.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+.006);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q).connect(m);o.start(t);o.stop(t+d+.02)};
  const ruido=(t,d,v,f,f2,ty='bandpass')=>{if(t<0||t>=D)return;const s=a.createBufferSource(),b=a.createBiquadFilter(),q=a.createGain();s.buffer=nb;s.loop=true;b.type=ty;b.Q.value=.9;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(v,t+d*.4);q.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(q).connect(m);s.start(t);s.stop(t+d+.02)};
  const pop=t=>osc(420,t,.12,.22,'sine',820),golpe=t=>{osc(150,t,.32,.7,'sine',45);ruido(t,.09,.2,1800,500)},campana=t=>{osc(1318,t,.7,.16);osc(1976,t+.07,.8,.13)};
  const bt=60/104,ba=[55,55,65.4,49];for(let k=0,t=0;t<D-.3;k++,t=k*bt/2){if(k%2===0)osc(ba[Math.floor(k/8)%4]*2,t,.3,.17,'triangle');if(k%4===0)osc(110,t,.16,.3,'sine',44);if(k%2)ruido(t,.04,.035,8000,9000,'highpass');if(k%8===4)ruido(t,.1,.07,1900,1500)}
  let t0=0;g.escenas.forEach((s,i)=>{if(i)ruido(t0-.05,.32,.28,500,3800);
    if(s.textos)s.textos.forEach(b=>b.en>0&&pop(t0+b.en));
    if(s.tipo==='papel'){golpe(t0+.02);ruido(t0+s.marca.en,.34,.42,2600,4200);ruido(t0+s.marca.en+.32,.45,.34,3200,1900);}
    if(s.tipo==='cuenta'){s.renglones.forEach((_,k)=>golpe(t0+.45+k*.5));const at=t0+.55+s.renglones.length*.5;for(let k=0;k<14;k++)osc(900+k*28,at+k*.06,.04,.08,'square');campana(at+.92)}
    if(s.tipo==='barras'){s.barras.forEach((_,k)=>osc(160+k*60,t0+.4+k*.6,.6,.2,'triangle',300+k*300));golpe(t0+2.1)}
    if(s.tipo==='pasos')s.pasos.forEach((_,k)=>{pop(t0+.5+k*(s.cada||1.15))});
    if(s.tipo==='dibujo')for(const o of s.objetos){if(o._en>.05)pop(t0+o._en);if(o._ev.marca!=null)ruido(t0+o._ev.marca,.34,.6,2600,4200);if(o.d==='numero')campana(t0+o._ev.cuenta+(o.dur||1.2));if(o.d==='calendario')for(let k=1;k<o.hasta;k++)ruido(t0+o._ev.cuenta+k*(o.dur||2)/(o.hasta-1),.07,.5,2400,1200);if(o.d==='dias')for(let k=0;k<(o.n||10);k++)ruido(t0+o._ev.cuenta+k*(o.dur||1.5)/(o.n||10),.07,.5,3000,1800)}
    if(s.tipo==='frase')golpe(t0+.06);
    if(s.tipo==='cierre'){golpe(t0+.05);pop(t0+.9);for(let k=0;k<s.palabra.length;k++)ruido(t0+1.3+k*.7/s.palabra.length,.03,.35,3000,2500);campana(t0+2.05)}
    t0+=s.dur});
  return a.startRendering();
}

// Contenedor MP4 mínimo (H.264 + AAC)
const u8=(...a)=>{let n=0;a=a.map(x=>typeof x==='string'?new TextEncoder().encode(x):x instanceof Uint8Array?x:new Uint8Array(x));a.forEach(x=>n+=x.length);const o=new Uint8Array(n);n=0;a.forEach(x=>{o.set(x,n);n+=x.length});return o};
const i32=(...v)=>{const o=new Uint8Array(v.length*4),d=new DataView(o.buffer);v.forEach((x,i)=>d.setUint32(i*4,x));return o},i16=(...v)=>{const o=new Uint8Array(v.length*2),d=new DataView(o.buffer);v.forEach((x,i)=>d.setUint16(i*2,x));return o};
const box=(t,...a)=>{const b=u8(...a);return u8(i32(b.length+8),t,b)},Z=n=>new Uint8Array(n),MAT=i32(65536,0,0,0,65536,0,0,0,0x40000000);
function mp4(v,a){
  const ftyp=box('ftyp','isom',i32(512),'isomiso2avc1mp41');
  const trak=(k,id,off)=>{const vid=k===v,ts=vid?FPS*512:48000,d=vid?512:1024,n=k.ch.length,durM=Math.round(n*d/ts*1000);
    let ent;if(vid)ent=box('avc1',Z(6),i16(1),Z(16),i16(W,H),i32(0x480000,0x480000,0),i16(1),Z(32),i16(24,65535),box('avcC',k.desc),box('colr','nclx',i16(1,1,1),[0]));
    else{const de=k.desc,dsi=u8([5,de.length],de),dc=u8([4,13+dsi.length,64,21,0,0,0],i32(192000,192000),dsi);ent=box('mp4a',Z(6),i16(1),Z(8),i16(2,16),Z(4),i32(48000*65536),box('esds',i32(0),[3,3+dc.length+3],i16(id),[0],dc,[6,1,2]))}
    const st=[box('stsd',i32(0,1),ent),box('stts',i32(0,1,n,d)),box('stsc',i32(0,1,1,n,1)),box('stsz',i32(0,0,n,...k.ch.map(c=>c.d.length))),box('stco',i32(0,1,off))];
    if(vid){const ks=k.ch.map((c,i)=>c.k?i+1:0).filter(Boolean);st.push(box('stss',i32(0,ks.length,...ks)))}
    return box('trak',box('tkhd',i32(3,0,0,id,0,durM,0,0),i16(0,vid?0:1,vid?0:256,0),MAT,i32(vid?W*65536:0,vid?H*65536:0)),
      box('mdia',box('mdhd',i32(0,0,0,ts,n*d),i16(0x55C4,0)),box('hdlr',i32(0,0),vid?'vide':'soun',Z(12),'M\0'),
      box('minf',vid?box('vmhd',i32(1),Z(8)):box('smhd',i32(0),Z(4)),box('dinf',box('dref',i32(0,1),box('url ',i32(1)))),box('stbl',...st))))};
  const dm=Math.round(v.ch.length/FPS*1000),mk=o=>box('moov',box('mvhd',i32(0,0,0,1000,dm,65536),i16(256,0),Z(8),MAT,Z(24),i32(3)),trak(v,1,o),trak(a,2,o+v.ch.reduce((s,c)=>s+c.d.length,0)));
  const off=ftyp.length+mk(0).length+8;return u8(ftyp,mk(off),box('mdat',...v.ch.map(c=>c.d),...a.ch.map(c=>c.d)));
}
async function producir(g,cv,avance){
  const c=cv.getContext('2d'),N=Math.round(total(g)*FPS),v={ch:[]},a={ch:[]};let err;
  const ds=(k,o,m)=>{const d=new Uint8Array(o.byteLength);o.copyTo(d);k.ch.push({d,k:o.type==='key',t:o.timestamp});if(m?.decoderConfig?.description){const q=m.decoderConfig.description;k.desc=new Uint8Array(q.buffer?q.buffer.slice(q.byteOffset,q.byteOffset+q.byteLength):q.slice(0))}};
  const ve=new VideoEncoder({output:(o,m)=>ds(v,o,m),error:e=>err=e});ve.configure({codec:'avc1.640028',width:W,height:H,bitrate:9e6,framerate:FPS,avc:{format:'avc'}});
  for(let i=0;i<N;i++){if(err)throw err;cuadro(c,g,i/FPS);const f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});ve.encode(f,{keyFrame:i%60===0});f.close();if(ve.encodeQueueSize>8||i%15===0)await new Promise(r=>setTimeout(r,ve.encodeQueueSize>8?30:0));if(i%90===0)avance?.(i/N)}
  await avance?.('cuadros');await ve.flush();await avance?.('video');
  const b=await sonido(g);await avance?.('sonido');const ae=new AudioEncoder({output:(o,m)=>ds(a,o,m),error:e=>err=e});ae.configure({codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:192000});
  for(let i=0;i<b.length;i+=4800){const n=Math.min(4800,b.length-i),d=new Float32Array(n*2);d.set(b.getChannelData(0).subarray(i,i+n),0);d.set(b.getChannelData(1).subarray(i,i+n),n);const x=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/48000*1e6),data:d});ae.encode(x);x.close()}
  await ae.flush();await avance?.('audio');if(err)throw err;
  if(v.ch.some((x,i)=>i&&x.t<=v.ch[i-1].t))throw new Error('cuadros fuera de orden');
  return mp4(v,a);
}
