import assert from "node:assert/strict";
const I=[1,0,0,0], exp=(t,j)=>[Math.cos(t),...[1,2,3].map(k=>k===j?Math.sin(t):0)];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
let seed=730413;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function unit(){const x=I.map(()=>rnd()-.5),n=Math.hypot(...x);return x.map(v=>v/n);}
let harmonic=0,neutral=0,rawFaces=0,roughPair=0,variance=0,virial=0;
for(let j=0;j<350;j++){
 const [u,v,l,r]=Array.from({length:4},unit),A=mul(u,mul(v,conj(l))),B=r;
 const price=t=>1-mul(mul(exp(t,2),mul(A,exp(-t,2))),conj(B))[0];
 const a=(price(0)+price(Math.PI/2))/2,b=a-price(0),c=a-price(Math.PI/4);
 for(const t of [0,.25,.661,1.29,2.31,3.1,4.7,6.1]){
  assert(Math.abs(price(t)-(a-b*Math.cos(2*t)-c*Math.sin(2*t)))<2e-14);harmonic++;
  assert(Math.abs(price(t)-price(t+Math.PI))<2e-14);neutral++;
 }
}
// Four separated exact crossing faces on a four-torus. The uncut edge
// graph admits a tree avoiding the sparse transverse defects.
for(const L of [6,8,12,18])for(const beta of [1,2.5,30,400]){
 const lens=[4,3,L,L],q=Math.min(.35,1/Math.sqrt(beta)),j=0,k=2;
 const coords=[[1,1],[1,L-2],[L-2,1],[L-2,L-2]];
 const wrap=(x,d)=>x.map((v,i)=>i===d?(v+1)%lens[i]:v);
 const U=(x,d,t)=>{
  if(d===j&&x[j]===lens[j]-1)return exp(t,2);
  if(d!==k||x[1]!==1||!(x[0]===0||x[0]===lens[0]-1))return I;
  const i=coords.findIndex(p=>p[0]===x[2]&&p[1]===x[3]);if(i<0)return I;
  return exp(x[0]===lens[0]-1&&i>=2?-q:q,1);
 };
 const p=(x,d,e,t)=>1-mul(U(x,d,t),mul(U(wrap(x,d),e,t),mul(conj(U(wrap(x,e),d,t)),conj(U(x,e,t)))))[0];
 let total0;
 for(const t of [0,.13,.6,1.18,1.8,2.771,3.4]){
  let total=0;
  for(let a=0;a<4;a++)for(let b=0;b<3;b++)for(let c=0;c<L;c++)for(let d=0;d<L;d++){
   const x=[a,b,c,d];for(let m=0;m<4;m++)for(let n=m+1;n<4;n++){const h=p(x,m,n,t);assert(h<=8*q*q+1e-15);total+=h;rawFaces++;}
  }
  if(total0===undefined)total0=total;else assert(Math.abs(total0-total)<1e-9);
  for(let i=0;i<4;i++){const x=[3,1,...coords[i]],expected=1-Math.cos(q)**2-(i<2?1:-1)*Math.sin(q)**2*Math.cos(2*t);assert(Math.abs(p(x,0,2,t)-expected)<3e-15);roughPair++;}
 }
}
for(const rho of [0,.001,.02,.2,.9,1,2,4,10,25,50,80,250,900])for(const x of [-3,-1,.1,2,6])for(const y of [-2,.3,2]){
 let z=0,c=0,c2=0,s2=0,fa=0,fb=0,fab=0,inv=0;
 for(let i=0;i<1024;i++){const t=2*Math.PI*i/1024,v=Math.cos(t),s=Math.sin(t),w=Math.exp(rho*(v-1));
  z+=w;c+=w*v;c2+=w*v*v;s2+=w*s*s;
  const A=x*v+y*s,B=(rho-x)*v-y*s;
  fa+=w*A;fb+=w*B;fab+=w*A*B;
  if(rho<=25)inv+=Math.exp(-rho*(v-1));
 }
 const U=c/z,rad=c2/z-U*U,tan=s2/z;
 const d=fab/z-(fa/z)*(fb/z),e=x*(rho-x)*rad-y*y*tan;
 assert(Math.abs(d-e)<5e-9);assert(tan*(1+rho)<2&&tan*(1+rho)>.3);assert(rad*(1+rho)**2<4&&rad*(1+rho)**2>.15);
 assert(Math.abs(tan-(rho===0?.5:U/rho))<2e-12);variance++;
 if(rho<=25){const exact=1024**2/(z*inv);assert(exact>0&&exact<=1+1e-12);assert(Math.abs(exact-1/(z/1024*Math.exp(rho))**2)<2e-14);virial++;}
}
console.log(JSON.stringify({harmonic,neutral,rawFaces,roughPair,variance,virial}));
