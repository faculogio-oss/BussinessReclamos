// Efectos hechos por código y mezcla con la voz y la música (que baja cuando hay voz)
export function mezclar({ev,voz,L,SR,dur,mus}){const A=new Float32Array(L),o=new Float32Array(L*2);let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/1073741823-1;
  const son=(t,d,f)=>{const a=Math.round(t*SR),n=Math.round(d*SR);for(let i=0;i<n;i++){const k=a+i;if(k>=0&&k<L)A[k]+=f(i/SR,i/n)}},TA=6.28318;
  const tono=(t,d,v,f0,f1=f0,c=6)=>{let ph=0;son(t,d,(s,q)=>{ph+=TA*(f0*Math.pow(f1/f0,q))/SR;return Math.sin(ph)*v*Math.exp(-c*q)*Math.min(1,s*400)})};
  const ruido=(t,d,v,f0,f1,env)=>{let lo=0,ba=0;son(t,d,(s,q)=>{const f=2*Math.sin(Math.PI*Math.min(9000,f0*Math.pow(f1/f0,q))/SR),h=rn()-lo-.7*ba;ba+=f*h;lo+=f*ba;return ba*v*env(q)})},cam=q=>Math.sin(Math.PI*q)**2,dec=q=>Math.exp(-6*q);
  const T={aire:(t,v)=>{ruido(t-.08,.5,.34*v,350,3200,cam)},pop:(t,v)=>tono(t,.13,.3*v,340,980,4),golpe:(t,v)=>{tono(t,.26,.5*v,190,55);ruido(t,.06,.25*v,1800,500,dec)},impacto:(t,v)=>{tono(t,.75,.75*v,120,32,5);ruido(t,.28,.55*v,2600,220,dec);ruido(t-.35,.35,.16*v,300,4200,q=>q*q)},
    campana:(t,v)=>{for(const[f,a]of[[1046,.13],[1568,.1],[2093,.08],[3136,.04]])tono(t+(f>1100?.05:0),1.1,a*v,f,f,5)},campanita:(t,v)=>{tono(t,.4,.13*v,1318,1318,6);tono(t+.08,.55,.13*v,1976,1976,6)},monedas:(t,v)=>{for(let i=0;i<9;i++){const f=2400+(sd%1900);rn();tono(t+i*.055+Math.abs(rn())*.02,.16,.075*v,f,f,7);tono(t+i*.055,.1,.04*v,f*1.51,f*1.51,7)}},
    cuenta:(t,v)=>{for(let i=0;i<15;i++)tono(t+i*.05,.04,.1*v,850+i*55,850+i*55,3)},chispa:(t,v)=>{for(let i=0;i<5;i++)ruido(t+i*.035,.03,.4*v,4500,3000,dec)},engranaje:(t,v)=>{for(let i=0;i<9;i++){ruido(t+i*.08,.03,.4*v,1500,700,dec);tono(t+i*.08,.05,.12*v,240,180)}},puerta:(t,v)=>{tono(t,1.1,.35*v,62,38,2);ruido(t,1,.22*v,160,900,cam)},tecla:(t,v)=>{ruido(t,.03,.45*v,2600,1800,dec);tono(t,.05,.12*v,700,500)}};
  for(const[k,t,v]of ev)T[k](t,v);
  let en=0,mg=1;for(let i=0;i<L;i++){const a=Math.abs(voz[i]);en=a>en?en+(a-en)*.004:en*.99996;const obj=en>.02?.3:.62;mg+=(obj-mg)*(obj<mg?.0004:.00006);const fin=Math.min(1,(dur-i/SR)/.7),e=A[i]*.62;for(const c of[0,1])o[i*2+c]=voz[i]*1.05+e+(mus[i*2+c]||0)*mg*.62*fin}
  // Eco corto y ancho para que los efectos no suenen secos
  for(const[d,g]of[[.031,.16],[.047,.12],[.071,.08]])for(let i=L-1,k=Math.round(d*SR);i>=k;i--){o[i*2]+=A[i-k]*g*.6;o[i*2+1]+=A[Math.max(0,i-k-240)]*g*.6}return o}
