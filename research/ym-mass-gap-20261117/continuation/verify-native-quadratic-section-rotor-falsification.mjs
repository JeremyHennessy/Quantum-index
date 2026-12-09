const ck=(yes,msg)=>{if(!yes)throw Error(msg);};
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const add=(x,y)=>x.map((v,i)=>v+y[i]);
const sub=(x,y)=>x.map((v,i)=>v-y[i]);
const norm=x=>dot(x,x);
const D=[0,1,2,3];
const perms=x=>x.length===0?[[]]:x.flatMap(a=>perms(x.filter(b=>b!==a)).map(q=>[a,...q]));
const terms=D.flatMap(d=>D.flatMap(i=>D.filter(j=>j>i&&i!==d&&j!==d).map(j=>[d,i,j])));
const sh=(x,i,z)=>x.map((v,j)=>i===j?v+z:v);
const Q=[];
for(const i of D) for(const s of [-2,2]) Q.push(D.map(j=>i===j?s:0));
for(let p=0;p<16;p++)Q.push(D.map(i=>p>>i&1?1:-1));
const pair=(g,h)=>{const [a,b,c,d]=g,[r,s,t,u]=h;const v=[a*r-b*s-c*t-d*u,a*s+b*r+c*u-d*t,a*t-b*u+c*r+d*s,a*u+b*t-c*s+d*r];return v.map(x=>{ck(x%2===0,"closed exact quaternion");return x/2;});};
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const adj=(g,h)=>pair(pair(g,h),inv(g));
const imag=g=>g.slice(1);
let signed=0,curls=0,gauges=0,harmonics=0,polarizations=0;
for(const p of perms(D))for(let m=0;m<16;m++){
 const sg=D.map(i=>m>>i&1?-1:1);
 for(const [d,i,j] of terms){
  const [k,l]=[p[i],p[j]].sort((a,b)=>a-b);
  ck(terms.some(x=>x.toString()===[p[d],k,l].toString()),"hyper-cubic permutation");
  const x=13*d+7*i-9*j,y=11*d-5*i+17*j;
  let u=x*sg[i]*sg[j]*(p[i]<p[j]?1:-1),v=y*sg[i]*sg[j]*(p[i]<p[j]?1:-1);
  if(sg[d]<0)[u,v]=[v,u];
  ck((u-v)**2===(x-y)**2,"full signed flip");
  signed++;
 }
}
function edge(pos,axis,dir,seed){
 const origin=dir===1?pos:sh(pos,axis,-1);
 return dir*origin.reduce((acc,v,i)=>acc+v*(i===axis?0:(i+4*axis+seed)%23-11),0);
}
function clover(pos,i,j,x,y,seed){
 let p=pos,h=0;
 for(const [ax,sg] of [[i,x],[j,y],[i,-x],[j,-y]]){h+=edge(p,ax,sg,seed);p=sh(p,ax,sg);}
 return x*y*h;
}
for(let seed=0;seed<23;seed++)for(const [d,i,j] of terms)for(const x of [-1,1])for(const y of [-1,1]){
 const z=[3,5,-2,6], plus=clover(sh(z,d,2),i,j,x,y,seed), minus=clover(sh(z,d,-2),i,j,x,y,seed);
 ck(plus===minus && plus===clover(z,i,j,1,1,seed),"same symbolic curl at shifted oriented faces");curls++;
}
const I=Q[1],K=Q[13],L=Q[18],Z=Q[20];
for (const g of Q)for (const h of Q) for (let i=0;i<Q.length;i++){
 const u=Q[i],v=Q[(i*5+1)%Q.length],a=pair(pair(g,u),inv(h)),b=pair(pair(g,v),inv(h));
 ck(pair(a,inv(b)).toString()===adj(g,pair(u,inv(v))).toString(),"original upper face exact orbit law");
 const f=imag(pair(u,inv(v))),x=imag(pair(a,inv(b)));
 const low0=imag(adj(g,I)),top0=imag(adj(g,K));
 ck(norm(sub(low0,top0))===norm(sub(imag(I),imag(K))),"spatial invariant squared contrast");
 ck(norm(x)===norm(f),"upper face rotated");
 gauges++;
}
for(const u of Q)for(const a of Q)for(const b of Q){
 const x=imag(adj(u,a)), y=imag(b), v=norm(sub(x,y));
 ck(v-norm(imag(a))-norm(y)===-2*dot(x,y),"exact mixed component");
 harmonics++;
}
function cov(x,y){return x.length*dot(x,y)-x.reduce((a,b)=>a+b,0)*y.reduce((a,b)=>a+b,0);}
for(let j=1;j<96;j++){
 const a=Q.map((u,i)=>(i*j%43)-7),b=Q.map((u,i)=>(i*(j+6)%31)+9), x=Q.map(u=>-2*dot(imag(adj(u,L)),imag(Z))),y=Q.map(u=>-2*dot(imag(adj(u,K)),imag(L)));
 ck(cov(add(a,x),add(b,y))+cov(sub(a,x),sub(b,y))-2*cov(a,b)===2*cov(x,y),"true centred covariance second difference");
 ck(Math.max(norm(add(a,x)),norm(sub(a,x)))>=norm(x),"maximum projection norm");
 polarizations++;
}
console.log({signed,curls,gauges,harmonics,polarizations});
