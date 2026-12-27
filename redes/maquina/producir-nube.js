// Generador para Linux o la nube (Playwright + ffmpeg). Usa el mismo motor que producir.sh.
// Uso: node redes/maquina/producir-nube.js arca-30 santo        (voz: voces/arca-30-santo.mp3 y .json)
//      FOTOS=1,5.5,9 node ... guarda esos segundos en JPG, sin hacer el video
const http=require('http'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),{chromium}=require('playwright');
const [guion,voz]=process.argv.slice(2),nombre=voz?`${guion}-${voz}`:guion,out=path.join(__dirname,'../videos');fs.mkdirSync(out,{recursive:true});
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'video-'));
const tipos={js:'text/javascript',json:'application/json',mp3:'audio/mpeg',wav:'audio/wav',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
  if(q.method==='POST'){const f=fs.createWriteStream(path.join(tmp,path.basename(u)));q.pipe(f);f.on('finish',()=>r.end());return}
  if(u==='/')return r.setHeader('Content-Type','text/html; charset=utf-8'),r.end('<!DOCTYPE html><meta charset="utf-8"><canvas id="c" width="1080" height="1920"></canvas><script src="motor.js"></script><script src="dibujos.js"></script>');
  const p=path.join(__dirname,u);if(!p.startsWith(__dirname+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){r.statusCode=404;return r.end()}
  r.setHeader('Content-Type',(tipos[p.split('.').pop()]||'application/octet-stream')+(/js|json/.test(p.split('.').pop())?'; charset=utf-8':''));fs.createReadStream(p).pipe(r)});
srv.listen(0,'127.0.0.1',async()=>{let b;try{b=await chromium.launch();const pg=await b.newPage();pg.on('pageerror',e=>console.log('ERROR',e.message));pg.on('console',m=>console.log(m.text()));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/`);
  const info=await pg.evaluate(async({guion,nombre})=>{for(const p of[400,700]){const f=new FontFace('Bahnschrift',`url(fuentes/barlow-latin-${p}-normal.woff2)`,{weight:p});document.fonts.add(await f.load())}
    window.g=await(await fetch(`guiones/${guion}.json`)).json();await preparar(g,nombre);return{dur:total(g),escenas:g.escenas.map(s=>+s.dur.toFixed(2)),voz:g._voz,avisos}},{guion,nombre});
  console.log(nombre,JSON.stringify(info));
  if(process.env.FOTOS){for(const t of process.env.FOTOS.split(',')){const d=await pg.evaluate(t=>{const c=document.getElementById('c');cuadro(c.getContext('2d'),g,t);return c.toDataURL('image/jpeg',.9)},+t);fs.writeFileSync(path.join(out,`${nombre}-${t}.jpg`),Buffer.from(d.split(',')[1],'base64'))}return}
  await pg.evaluate(async()=>{const cv=document.getElementById('c'),c=cv.getContext('2d'),N=Math.round(total(g)*FPS),ch=[];let err;
    const ve=new VideoEncoder({output:o=>{const d=new Uint8Array(o.byteLength);o.copyTo(d);ch.push(d)},error:e=>err=e});ve.configure({codec:'avc1.640028',width:W,height:H,bitrate:12e6,framerate:FPS,avc:{format:'annexb'}});
    for(let i=0;i<N;i++){if(err)throw err;cuadro(c,g,i/FPS);const f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS)});ve.encode(f,{keyFrame:i%60===0});f.close();while(ve.encodeQueueSize>4)await new Promise(r=>setTimeout(r,5));if(i%150===0)console.log(Math.round(i/N*100)+'%')}
    await ve.flush();if(err)throw err;if(ch.length!==N)throw new Error(`cuadros: ${ch.length} de ${N}`);await fetch('/v.h264',{method:'POST',body:new Blob(ch)});
    const s=await sonido(g),n=s.length,x=new Float32Array(n*2);for(let k=0;k<2;k++){const d=s.getChannelData(k);for(let i=0;i<n;i++)x[i*2+k]=d[i]}await fetch('/a.f32',{method:'POST',body:x})});
  const f=path.join(out,nombre+'.mp4');execFileSync('ffmpeg',['-v','error','-y','-r','30','-i',path.join(tmp,'v.h264'),'-f','f32le','-ar','48000','-ac','2','-i',path.join(tmp,'a.f32'),'-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',f]);
  console.log('LISTO',f,(fs.statSync(f).size/1e6).toFixed(1)+' MB');
}catch(e){console.log('ERROR',e.stack||e);process.exitCode=1}finally{await b?.close();srv.close();fs.rmSync(tmp,{recursive:true,force:true})}});
