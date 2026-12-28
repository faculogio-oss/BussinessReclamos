// Reels en 3D (Linux o nube): Playwright + three + ffmpeg.
// Uso: node producir-3d.js arca            hace redes/videos/arca-3d.mp4
//      FOTOS=1,5.5 node producir-3d.js arca    solo esos segundos, en JPG
//      SONIDO=1 node ...                      solo la banda sonora
// Necesita three (npm pack three@0.170.0) en la carpeta que diga la variable TRES.
const http=require('http'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync,spawn}=require('child_process'),{chromium}=require('playwright');
const n=process.argv[2],D=__dirname,TRES=process.env.TRES,out=path.join(D,'../videos'),SR=48000,FPS=30;fs.mkdirSync(out,{recursive:true});const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'r3d-'));
const g=JSON.parse(fs.readFileSync(`${D}/3d/${n}.json`));
const leer=(f,ch,fi)=>{const b=execFileSync('ffmpeg',['-v','error','-i',f,...(fi?['-af',fi]:[]),'-f','f32le','-ar',''+SR,'-ac',''+ch,'-'],{maxBuffer:1<<28});return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
let pal,dur,N,L,voz,voz2=null;
const nivel=v=>{let q=0,k=0;for(const x of v)if(Math.abs(x)>.01){q+=x*x;k++}const m=.15/Math.sqrt(q/k);for(let i=0;i<v.length;i++)v[i]*=m;return v};
const leerPal=(s,f)=>s.split(' ').map(x=>{const[w,t]=x.split('|');return[w,f(+t)]});
if(g.tramos){ // Charla de dos voces: tramos = [voz, desde, hasta, silencio después]; la segunda voz suena por teléfono
  const vs={};for(const k in g.voces){const o=g.voces[k];vs[k]={a:nivel(leer(`${D}/voces/${o.archivo}`,1,o.filtro)),p:leerPal(o.palabras,t=>t)}}
  let o=g.antes||0;pal=[];const pz=[];for(const[k,de,a,luego]of g.tramos){pz.push([k,de,a,o]);for(const[w,t]of vs[k].p)if(t>=de-.06&&t<a-.02)pal.push([w,o+t-de]);o+=a-de+luego}
  dur=o+g.cola;N=Math.round(dur*FPS);L=Math.ceil(dur*SR);voz=new Float32Array(L);voz2=new Float32Array(L);for(const[k,de,a,en]of pz){const v=vs[k].a,i0=Math.round(de*SR),n=Math.round((a-de)*SR),o0=Math.round(en*SR);for(let i=0;i<n&&o0+i<L;i++)([].concat(g.segunda).includes(k)?voz2:voz)[o0+i]+=(v[i0+i]||0)*Math.min(1,i/200,(n-i)/200)}
}else{
// Voz con las pausas agregadas; los tiempos de las palabras se corren igual
const v0=leer(`${D}/voces/${g.voz}`,1),fz=(a,n)=>{let q=0;for(let i=a;i<a+n;i++)q+=(v0[i]||0)**2;return Math.sqrt(q/n)},pau=g.pausas.map(([c,d])=>{let m=9,x=c;for(let u=c-.3;u<=c+.3;u+=.005){const e=fz(Math.round((u-.03)*SR),Math.round(.06*SR))+Math.abs(u-c)*1e-4;if(e<m){m=e;x=u}}if(m>.012)throw new Error(`la pausa de ${c} cortaría una palabra`);return[x,d]}).sort((a,b)=>a[0]-b[0]),mas=t=>pau.reduce((a,[c,d])=>a+(t>=c?d:0),0);pal=g.palabras.split(' ').map(x=>{const[w,t]=x.split('|');return[w,+t+mas(+t+.05)]});
const dv=v0.length/SR+pau.reduce((a,x)=>a+x[1],0);dur=dv+g.cola;N=Math.round(dur*FPS);L=Math.ceil(dur*SR);voz=new Float32Array(L);
{let i=0,o=0;for(const[c,d]of[...pau,[v0.length/SR,0]]){const f=Math.min(v0.length,Math.round(c*SR));for(let k=i;k<f;k++){const b=Math.min(1,(k-i)/200,(f-k)/200);voz[o++]=v0[k]*b}i=f;o+=Math.round(d*SR)}}
nivel(voz)}
const p=(w,k=0)=>{const r=pal.filter(x=>x[0]===w)[k];if(!r)throw new Error('no está la palabra '+w);return r[1]};
const sobre=v=>[...Array(N)].map((_,i)=>{const a=Math.floor(i/FPS*SR);let q=0;for(let j=a;j<Math.min(a+1900,L);j++)q+=v[j]**2;return+Math.min(1,Math.sqrt(q/1900)*4.3).toFixed(3)});
const boca=sobre(voz),tel=voz2?sobre(voz2):null;if(voz2)for(let i=0;i<L;i++)voz[i]+=voz2[i];
async function banda(){const s=(await import(`${D}/3d/sonidos.mjs`)).mezclar({ev:(await cargarSonidos())(p,dur),voz,L,SR,dur,mus:musica()});const f=path.join(tmp,'a.f32');fs.writeFileSync(f,Buffer.from(s.buffer));return f}
// La música se alarga repitiendo compases: musicaRepite = [segundo, duración]
function musica(){const m=leer(`${D}/voces/${g.musica}`,2);if(!g.musicaRepite)return m;const[c,d]=g.musicaRepite.map(x=>Math.round(x*SR)*2),r=g.musicaVeces||1;let u=m;for(let i=0;i<r;i++)u=alargar(u,c,d);return u}
function alargar(m,c,d){const o=new Float32Array(m.length+d),X=SR*.04*2;for(let i=0;i<o.length;i++){const q=Math.min(1,Math.max(0,(i-c)/X));o[i]=(q<1?m[i]*(1-q):0)+(q>0?m[i-d]*q:0)}return o}
async function cargarSonidos(){const s=fs.readFileSync(`${D}/3d/${n}.js`,'utf8'),i=s.indexOf('export const sonidos=');return(await import('data:text/javascript,'+encodeURIComponent(s.slice(i)))).sonidos}
const af=f=>['-f','f32le','-ar',''+SR,'-ac','2','-i',f],fil=['-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=192000,alimiter=limit=0.8:attack=2:release=60:level=disabled','-ar',''+SR,'-c:a','aac','-b:a','192k'];
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
  // PASAR=carpeta: la página deja ahí cada cuadro para Blender
  if(q.method==='POST'&&u.startsWith('/guardar/')&&process.env.PASAR){const b=path.resolve(process.env.PASAR),f=path.join(b,u.slice(9));if(!f.startsWith(b+path.sep)){r.statusCode=403;return r.end()}const c=[];q.on('data',x=>c.push(x));q.on('end',()=>{fs.mkdirSync(path.dirname(f),{recursive:true});const t=f+'.'+Math.random().toString(36).slice(2);fs.writeFileSync(t,Buffer.concat(c));fs.renameSync(t,f);r.end()});return}
  if(u.startsWith('/luz/')){const b=path.resolve(process.env.LUZ||'.'),f=path.join(b,u.slice(5));if(!f.startsWith(b+path.sep)||!fs.existsSync(f)){r.statusCode=404;return r.end()}return fs.createReadStream(f).pipe(r)}if(u==='/'){r.setHeader('Content-Type','text/html; charset=utf-8');return r.end('<!DOCTYPE html><meta charset="utf-8"><canvas id="c" width="1080" height="1920"></canvas><script type="importmap">{"imports":{"three":"/tres/build/three.module.js","three/addons/":"/tres/examples/jsm/"}}</script>')}
  const[b,re]=u.startsWith('/tres/')?[TRES,u.slice(6)]:[D,u],f=path.join(b,re);if(!f.startsWith(path.resolve(b))||!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('Content-Type',/js$/.test(f)?'text/javascript; charset=utf-8':'application/octet-stream');fs.createReadStream(f).pipe(r)});
const abrir=async()=>{const b=await chromium.launch(),pg=await b.newPage();pg.on('pageerror',e=>console.log('ERROR',e.message));pg.on('console',m=>/GL Driver|favicon|404/.test(m.text())||console.log(m.text().slice(0,300)));await pg.goto(`http://127.0.0.1:${srv.address().port}/`);
  await pg.evaluate(async({n,pal,boca,tel,dur,luz})=>{const m=await import('/3d/motor3d.js');await m.cargar();m.ponerVoz(pal);const h=await import(`/3d/${n}.js`),p=(w,k=0)=>{const r=pal.filter(x=>x[0]===w)[k];if(!r)throw new Error('no está '+w);return r[1]};const peli=h.default(p,t=>boca[Math.max(0,Math.min(boca.length-1,Math.floor(t*30)))]||0,dur,t=>tel?.[Math.max(0,Math.min(tel.length-1,Math.floor(t*30)))]||0);m.ensayar(peli);window.pasar=async(a,d)=>{const{pasar}=await import('/3d/pasar.js');for(const c of a)await pasar(peli,c,d)};if(luz)await(await import('/3d/revelar.js')).preparar(peli,m);
    window.cuadro=async t=>{if(window.traer)await traer(t);m.pintar(peli,t);const b=await new Promise(r=>m.lienzo.toBlob(r,'image/jpeg',.96));const a=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)}},{n,pal,boca,tel,dur,luz:!!process.env.LUZ});return[b,pg]};
srv.listen(0,'127.0.0.1',async()=>{const t0=Date.now();try{
  console.log('duración',dur.toFixed(2),'cuadros',N);const f=await banda();if(process.env.SONIDO){execFileSync('ffmpeg',['-v','error','-y',...af(f),...fil,path.join(out,`${n}-3d.m4a`)]);return}
  if(process.env.PASAR){const l=process.env.LISTA?process.env.LISTA.split(',').map(Number):[...Array(N).keys()],K=+process.env.PROCESOS||3;let i=0;await Promise.all([...Array(Math.min(K,l.length))].map(async()=>{const[b,pg]=await abrir();while(i<l.length){const a=l.slice(i,i+=12);await pg.evaluate(a=>pasar(a,'cuadros'),a)}await b.close()}));console.log('PASADO',l.length,Math.round((Date.now()-t0)/1000)+' s');return}
  const fotos=process.env.FOTOS?.split(',').map(Number),K=+process.env.PROCESOS||3;
  if(fotos){await Promise.all([...Array(Math.min(K,fotos.length))].map(async(_,w)=>{const[b,pg]=await abrir();for(let i=w;i<fotos.length;i+=K)fs.writeFileSync(path.join(out,`${n}-${fotos[i].toFixed(2).padStart(5,'0')}.jpg`),Buffer.from(await pg.evaluate(t=>cuadro(t),fotos[i]),'base64'));await b.close()}));return}
  // CUADROS=carpeta guarda los cuadros ahí y, si se corta, sigue desde donde quedó
  const dir=process.env.CUADROS||tmp;fs.mkdirSync(dir,{recursive:true});let hechos=0,sig=0;await Promise.all([...Array(K)].map(async()=>{const[b,pg]=await abrir();while(sig<N){const i=sig++,f=path.join(dir,`${String(i).padStart(5,'0')}.jpg`);if(fs.existsSync(f)&&fs.statSync(f).size>1000){hechos++;continue}fs.writeFileSync(f,Buffer.from(await pg.evaluate(t=>cuadro(t),i/FPS),'base64'));if(++hechos%100===0)console.log(hechos+'/'+N,Math.round((Date.now()-t0)/1000)+' s')}await b.close()}));
  const mp=path.join(out,`${n}-3d.mp4`);execFileSync('ffmpeg',['-v','error','-y','-framerate',''+FPS,'-i',path.join(dir,'%05d.jpg'),...af(f),'-c:v','libx264','-preset','slow','-crf','21','-maxrate','12M','-bufsize','24M','-pix_fmt','yuv420p','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',...fil,'-shortest','-movflags','+faststart',mp]);console.log('LISTO',mp,(fs.statSync(mp).size/1e6).toFixed(1)+' MB',Math.round((Date.now()-t0)/1000)+' s');
}catch(e){console.log('ERROR',e.stack||e);process.exitCode=1}finally{srv.close();fs.rmSync(tmp,{recursive:true,force:true});setTimeout(()=>process.exit(),500)}});
