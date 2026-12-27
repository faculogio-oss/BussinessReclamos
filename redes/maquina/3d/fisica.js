// Física de los movimientos. Cada escena dice "a dónde va" cada parte; acá se simula cómo llega: con peso, inercia y rebote.
// Se ensaya la escena entera una vez (60 muestras por segundo), se simula, y después cualquier segundo se puede dibujar suelto.
let modo='leer';const actores=[];
export const grabando=()=>modo==='grabar';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
// Vaivén irregular, para que nada quede quieto ni se repita como un reloj
export const vaiven=(t,k=0)=>(Math.sin(t*1.07+k*1.7)+.5*Math.sin(t*2.31+k*3.1)+.28*Math.sin(t*3.73+k*5.3))/1.5;
const resorte=(T,f,z,ad,g)=>{const n=T.length,o=new Float32Array(n),w=6.2832*f,la=2*z/w*ad*60;let x=T[0],v=0;const m=i=>{i=cl(i,0,n-1);const a=Math.floor(i),b=Math.min(n-1,a+1);return T[a]+(T[b]-T[a])*(i-a)};for(let i=0;i<n;i++){o[i]=x;for(let s=0;s<4;s++){v+=(w*w*(m(i+s/4+la)-x)-2*z*w*v+(g?g[i]:0))/240;x+=v/240}}return o};
// par: canal -> [rapidez, freno, anticipación]. Freno bajo = se pasa y vuelve; anticipación 1 = llega en hora, menos = llega tarde
export class Pista{constructor(par,luego){this.par=par;this.luego=luego;this.b=[];this.o=null;actores.push(this)}
  guardar(t,v){this.b.push([t,{...v}])}
  cocinar(){const b=this.b,n=b.length;if(!n)return;this.t0=b[0][0];this.n=n;this.o={};const ks=new Set();for(const[,v]of b)for(const k in v)if(typeof v[k]==='number')ks.add(k);
    this.c={};for(const k of ks){const T=new Float32Array(n);let u=b.find(x=>typeof x[1][k]==='number')[1][k];for(let i=0;i<n;i++){const x=b[i][1][k];if(Number.isFinite(x))u=x;T[i]=u}this.c[k]=T;const p=this.par[k]||this.par['*'];this.o[k]=p?resorte(T,...p):T}
    this.luego?.(this.o,this.c,n,resorte);this.b=[]}
  leer(t){const i=cl((t-this.t0)*60,0,this.n-1),a=Math.floor(i),b=Math.min(this.n-1,a+1),q=i-a,v={};for(const k in this.o){const x=this.o[k];v[k]=x[a]+(x[b]-x[a])*q}return v}}
export function ensayar(peli){const es=peli.escenas;es.forEach((e,i)=>{const a=Math.max(0,e.en-(e.tr?.d||0)-.3),b=(es[i+1]?.en??peli.dur)+.15;modo='grabar';for(let k=0,n=Math.ceil((b-a)*60);k<=n;k++)e.pintar(a+k/60);modo='leer';for(const p of actores)if(p.b.length)p.cocinar()})}

export const CAMARA={x:[1.7,.85,1],y:[1.7,.85,1],z:[1.7,.85,1],tx:[1.9,.85,1],ty:[1.9,.85,1],giro:[1.3,.55,1],golpe:[14,.9,1],fov:[2,.8,1]};
const mano=[2.5,.5,.55];
export const HEROE={'*':[4,.8,1],x:[2.7,.8,1],z:[2.7,.8,1],y:[4.2,.8,1],s:[3,.8,1],ry:[2.3,.68,1],rx:[2.2,.5,.9],rz:[2,.42,.9],crx:[2.3,.42,.55],cry:[2.3,.42,.55],crz:[1.9,.38,.5],cab:[3,.42,1],sq:[5,.4,1],ix:mano,iy:mano,iz:mano,dx:[2.35,.48,.45],dy:[2.35,.48,.45],dz:[2.35,.48,.45],ojo:[7,.7,1],mx:[8,.9,1.6],my:[8,.9,1.6],boca:[9,.8,1],ene:[2.1,.55,.8],dedos:[3,.5,.5],viento:[2,.6,.8]};
export const BICHO={'*':[4,.7,1],x:[3.4,.62,1],y:[4.4,.72,1],z:[3.4,.62,1],s:[3.4,.42,1],ry:[2.6,.5,1],rz:[3,.5,1],panza:[2.8,.3,1],boca:[8,.7,1],susto:[5,.45,1],mx:[7,.9,1.5],my:[7,.9,1.5]};
// Después de simular: pasos según la distancia recorrida, aplastamiento al caer y peso del cuerpo
export const zancada=(k,tope)=>(o,c,n,resorte)=>{const V=a=>{const v=new Float32Array(n);for(let i=0;i<n;i++)v[i]=(a[Math.min(n-1,i+1)]-a[Math.max(0,i-1)])*30;return v},vx=V(o.x),vy=V(o.y),vz=V(o.z),ay=V(vy),fa=o.fase=new Float32Array(n),an=o.andar=new Float32Array(n);let f=0,a=0;const T=new Float32Array(n),G=new Float32Array(n);
  for(let i=0;i<n;i++){const s=o.s[i]||1,piso=c.y[i]<.15&&o.y[i]<.2?1:0,sp=Math.hypot(vx[i],vz[i])/s,vu=c.vuelo?.[i]||0;a+=(cl((sp-.45)/1.5)*piso*(1-vu)-a)*.16;an[i]=a;f+=Math.min(tope,sp*k)/60;fa[i]=f;T[i]=(c.sq?.[i]||0)-Math.min(.16,Math.abs(vy[i])*.014);G[i]=cl(ay[i],-160,260)*1.5;if(c.y[i]>=0)o.y[i]=Math.max(0,o.y[i])}
  o.sq=resorte(T,4.6,.34,1,G);for(let i=0;i<n;i++)o.sq[i]=cl(o.sq[i],-.4,.5);o.lvx=resorte(vx,2.4,.28,0);o.lvy=resorte(vy,2.8,.28,0)};
