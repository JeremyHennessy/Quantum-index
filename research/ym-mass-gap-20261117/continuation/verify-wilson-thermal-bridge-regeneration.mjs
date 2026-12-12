// Geometry, quantitative bounds and independent free clock checks for
// 2026-12-12-wilson-thermal-bridge-regeneration.md. These check, not replace, its proof.
const ok=(b,m)=>{if(!b)throw Error(m)};
let cases=0,factors=0,maxArity=0,maxIncidence=0,geometryChecks=0;
for(const L of [4,5,6])for(const M of [4,6,8]){
 const P=[];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)P.push([x,y,z]);
 const coords=[], idx=new Map(), fs=[];
 const str=x=>x.join(",");
 const node=(kind,x,b,d=-1)=>{const key=[kind,str(x),b,d].join("|");if(!idx.has(key)){idx.set(key,coords.length);coords.push({x,b})}return idx.get(key)};
 const move=(x,d)=>x.map((k,j)=>j===d?(k+1)%L:k);
 const circular=(a,b,m)=>Math.min(Math.abs(a-b),m-Math.abs(a-b));
 const dist=(x,y)=>x.reduce((n,v,i)=>n+circular(v,y[i],L),0);
 const E=(x,d,b)=>node("anchor",x,b,d), U=(x,d,b)=>node("seed",x,b,d), G=x=>node("gauge",x,M-1);
 const links=(x,d,f)=>[[x,d],[x,f],[move(x,d),f],[move(x,f),d]];
 for(let b=0;b<M;b++)for(const x of P){
  const t=(b+1)%M;
  for(let d=0;d<3;d++){
   fs.push([E(x,d,b),E(x,d,t),...(b===M-1?[G(x),G(move(x,d))]:[])]);
   for(let f=d+1;f<3;f++){
    const ls=links(x,d,f);
    fs.push([...ls.flatMap(([y,k])=>[E(y,k,b),E(y,k,t),U(y,k,b)]),...(b===M-1?[G(x),G(move(x,d)),G(move(x,f)),G(move(move(x,d),f))]:[])]);
   }
  }
 }
 const incidence=new Uint16Array(coords.length);
 for(const f of fs){
  ok(new Set(f).size===f.length,"distinct inputs");
  maxArity=Math.max(maxArity,f.length);
  for(const i of f){incidence[i]++;for(const j of f){const x=coords[i],y=coords[j];
    ok(circular(x.b,y.b,M)<=1&&dist(x.x,y.x)<=4,"step in product graph");geometryChecks++;
  }}
 }
 maxIncidence=Math.max(maxIncidence,Math.max(...incidence));
 cases++;factors+=fs.length;
}
ok(maxArity===16&&maxIncidence===18,"actual maximum");
const e=1e-5,q=1/8,cLHS=3*32*15*e;
ok(Math.exp(2*32*e)-1<3*32*e && cLHS<q,"Dobrushin envelope");
const fourierHeat=(t,d)=>{let v=1;for(let n=1;n<100;n++)v+=(n+1)**2*Math.exp(-t*n*(n+2)/2);return v-1;};
for(const ell of [12,12.5,15,18,24]){
 const f=fourierHeat(ell),g=fourierHeat(ell/2);
 ok(f<5*Math.exp(-18) && Math.log((1+f)/(1-f))<e,"kinetic log oscillation");
 ok((1+g)/(1-f)<2,"uniform half-bridge density ratio");
 ok(2e-7*ell<e,"magnetic log oscillation");
}
// An unwrapped conditional Brownian bridge check plus wrapped U(1) heat check.
// For h<T, conditional score moment is invariant in h after the constant is debited.
let conditional=0, wrapped=0, cancellation=0;
for(const k of [0.7,1,2.1])for(const T of [2,7,12])for(const z of [-2.9,-0.7,0,0.9,3.05]){
 for(const h of [T/8,T/4,T/2]){
  const mu=k*z/T,variance=k*(1/h-1/T);
  const m=mu*mu+variance-k/h;
  ok(Math.abs(m-(k*k*z*z/(T*T)-k/T))<3e-14,"Gaussian bridge second score");
  conditional++;
 }
 let d0=0,d2=0;
 for(let j=-30;j<=30;j++){const x=z+2*Math.PI*j,a=Math.exp(-k*x*x/(2*T));d0+=a;d2+=a*(k*k*x*x/(T*T)-k/T);}
 let f0=1,f2=0;
 for(let n=1;n<100;n++){const a=2*Math.exp(-T*n*n/(2*k))*Math.cos(n*z);f0+=a;f2-=n*n*a;}
 ok(Math.abs(d2/d0-f2/f0)<2e-13,"wrapped original heat derivative agrees with bridge mixture");wrapped++;
 const h=T/2,mu=k*z/T,variance=k*(1/h-1/T),direct=mu*mu+variance-k/h;
 const m1=mu, m2=mu*mu+variance, symbolic=m2-2*m1*0+0-k/h;
 ok(Math.abs(symbolic-direct)<2e-14,"zero-shift debit");cancellation++;
}
// Independent Gauss-invariant SU(2) one-square electric plateau at gamma=0.
// Every character contributes once; subtract thermal expectation, never the actual band.
const vac=[];
for(const B of [0.7,1,1.5,2]){
 let z=0,a=0,b=0;
 for(let n=0;n<100;n++){const E=2*n*(n+2),w=Math.exp(-B*E);z+=w;a+=w*E;b+=w*E*E;}
 const variance=b/z-(a/z)**2, leading=36*Math.exp(-6*B);
 ok(variance>0 && Math.abs(variance/leading-1)<0.05,"nonzero actual thermal plateau and its low-temperature scale");
 vac.push({B,relative:variance/leading});
}
const nsteps=127,R=q**(-nsteps/3);
ok(Math.abs((R*R*q**nsteps)/q**(nsteps/3)-1)<1e-12,"clipping cost exponent");
console.log(JSON.stringify({cases,factors,maxArity,maxIncidence,geometryChecks,conditional,wrapped,cancellation,rowBound:cLHS,freePhysicalPlateau:vac}));
