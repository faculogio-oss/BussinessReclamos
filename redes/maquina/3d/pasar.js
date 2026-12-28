// Pasa cada cuadro de la película a Blender: qué objetos hay, dónde están, de qué material son y cómo están iluminados.
import {T,pedidos,plantar} from './motor3d.js';
const fnv=a=>{let h=2166136261,g=5381;for(let i=0;i<a.length;i++){h=Math.imul(h^a[i],16777619);g=(Math.imul(g,33)+a[i])|0}return(h>>>0).toString(36)+(g>>>0).toString(36)};
const subidos=new Set(),espera=[];
const subir=(n,b)=>{if(subidos.has(n))return;subidos.add(n);espera.push(fetch('/guardar/'+n,{method:'POST',body:b}))};
// Geometría: cabecera de 4 enteros (vértices, triángulos, tiene uv, grupos) y después todo pegado
const gc=new WeakMap();
const geo=g=>{const p=g.attributes.position,c=gc.get(g);if(c&&c.v===p.version)return c.n;const uv=g.attributes.uv,ix=g.index?new Uint32Array(g.index.array):new Uint32Array([...Array(p.count).keys()]),nt=ix.length/3,gr=new Uint32Array(nt);for(const q of g.groups)for(let i=q.start/3;i<Math.min(nt,(q.start+q.count)/3);i++)gr[i]=q.materialIndex;
  if(!g.attributes.normal)g.computeVertexNormals();const pos=new Float32Array(p.array),h='g'+fnv(new Uint32Array(pos.buffer))+'_'+nt;subir(h+'.bin',new Blob([new Uint32Array([p.count,nt,uv?1:0,0]),pos,new Float32Array(g.attributes.normal.array),...(uv?[new Float32Array(uv.array)]:[]),ix,gr]));gc.set(g,{v:p.version,n:h});return h};
const tc=new WeakMap();
const tex=t=>{const im=t.image,c=tc.get(im);if(c&&c.v===t.version)return c.n;const d=im.toDataURL('image/png'),b=Uint8Array.from(atob(d.split(',')[1]),x=>x.charCodeAt(0)),n='t'+fnv(b)+'.png';subir(n,b);tc.set(im,{v:t.version,n});return n};
const lin=c=>[c.r,c.g,c.b].map(x=>+x.toFixed(4));
const mate=m=>{const o={tipo:m.type,c:lin(m.color||new T.Color(1,1,1)),r:m.roughness??.5,m:m.metalness??0,op:m.transparent?m.opacity:1,tr:!!(m.transparent||m.alphaTest),sh:m.sheen||0,cc:m.clearcoat||0};if(m.emissive&&m.emissiveIntensity){o.e=lin(m.emissive);o.ei=m.emissiveIntensity}
  if(m.map){o.t=tex(m.map);o.rep=[m.map.repeat.x,m.map.repeat.y]}if(m.bumpMap&&m.bumpScale){o.b=tex(m.bumpMap);o.bs=m.bumpScale;o.brep=[m.bumpMap.repeat.x,m.bumpMap.repeat.y]}if(m.type==='ShaderMaterial')o.tipo='lupa';return o};
const camar=c=>({m:c.matrixWorld.toArray(),fov:c.fov});
export async function pasar(peli,cuadro,dir){const t=cuadro/30,sale=[];for(const k of pedidos(peli,t)){const e=peli.escenas[k],ids=new Map();let n=0;e.s.traverse(o=>ids.set(o,n++));
    const luz=[],obj=[],mv={},mover=()=>{const q={};e.s.traverse(o=>{if(o.isMesh)q[ids.get(o)]=o.matrixWorld.toArray()});return q};
    const c1=plantar(e,t+1/60),cam1=camar(c1),m1=mover(),c0=plantar(e,t),cam0=camar(c0);
    const lup=e.heroe?.lupa;const ver=(o,he)=>{if(!o.visible)return;if(e.heroe&&o===e.heroe.g)he=1;
      if(o.isLight){const p=new T.Vector3().setFromMatrixPosition(o.matrixWorld),q=o.target&&new T.Vector3().setFromMatrixPosition(o.target.matrixWorld);luz.push({tipo:o.type,c:lin(o.color),i:o.intensity,p:p.toArray(),q:q?.toArray(),ang:o.angle,pen:o.penumbra,s:o.castShadow,gobo:o.map?tex(o.map):null,g:o.groundColor&&lin(o.groundColor)})}
      if(o.isMesh&&o.geometry.attributes.position){const ms=[].concat(o.material);const d=o.matrixWorld.determinant();if(Math.abs(d)>1e-12)obj.push({id:ids.get(o),g:geo(o.geometry),ms:ms.map(mate),m:o.matrixWorld.toArray(),m1:m1[ids.get(o)],l:Math.round(Math.log2(o.layers.mask)),he,pelo:o.pelo||null,capa:e.heroe&&o===e.heroe.capa?1:0,piso:o.geometry.parameters?.width===300?1:0,din:o.geometry.type==='TubeGeometry'&&o.capas?1:0})}
      const cs=o.capas;for(const x of o.children)if(!cs||!cs.includes(x))ver(x,he)};ver(e.s,0);
    const f=e.s.background.image.getContext('2d'),px=y=>[...f.getImageData(4,y,1,1).data].slice(0,3).map(x=>x/255);
    const d={cam:cam0,cam1,obj,luz,fondo:[px(2),px(Math.floor(e.s.background.image.height-3))],env:e.s.environmentIntensity,niebla:[lin(e.s.fog.color),e.s.fog.near,e.s.fog.far],foco:e.foco?.(t)||0,lupa:lup?{v:lup.v,l:lup.l,cam:camar(lup.cam)}:null};
    const nom=`${dir}/${String(cuadro).padStart(5,'0')}-${k}.json`;espera.push(fetch('/guardar/'+nom,{method:'POST',body:JSON.stringify(d)}));sale.push(nom)}
  await Promise.all(espera.splice(0));return sale}
