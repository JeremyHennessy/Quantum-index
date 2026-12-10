// Run with node. Small independent arithmetic checks, not a physics simulation.
function check(){
const assert=(b,m)=>{if(!b)throw Error(m)};
const near=(v,w,e)=>Math.abs(v-w)<=e*Math.max(1,Math.abs(w));
const norm=k=>Math.hypot(...k), mul=(k,s)=>k.map(x=>s*x), omega=(a,k)=>2*Math.asinh(Math.hypot(...k.map(x=>Math.sin(a*x/2))))/a;
const alpha=k=>{const z=norm(k);return (1+k.reduce((s,x)=>s+(x/z)**4,0))/24};
const K=x=>x===0?0:8*Math.sin(x/2)**4/x**2;
let dispersion=0,clock=0,occupations=0,tubes=0,centers=0,count=0;
for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let l=-3;l<=3;l++){
 if(!i&&!j&&!l)continue;const v=[i,j,l],k=mul(v,.5/norm(v)),q=6*norm(k);
 for(const a of [1/80,1/160,1/320]){
  const e1=omega(a,k)+omega(a,mul(k,5)),e2=omega(a,mul(k,2))+omega(a,mul(k,4));
  const diff=(e2-e1)/a**2, target=54*alpha(k)*norm(k)**3;
  assert(near(diff,target,0.002),'two different splits');
  const sing=omega(a,mul(k,6));assert(sing<e1&&e1<e2&&e2<q,'centering sign control');
  dispersion+=2;
  for(const d of [0,1,-1,-9,4.5,22]){
   const c=q+d*a*a,v1=e1-c,v2=e2-c;
   const vstar=Math.abs(v1)>=Math.abs(v2)?v1:v2;
   assert(Math.abs(vstar)>target*a*a/3,'no single center');
   const T=.015/a**2,dyad=Math.pow(2,Math.floor(Math.log2(T)));
   assert(Math.abs(dyad*vstar)<=1&&K(dyad*vstar)>1e-7,'positive true dyadic contribution');
   assert(Math.sqrt(dyad)*K(dyad*vstar)*a>1e-8,'scaled floor');
   centers++;
  }
 }
}
for(const a of [.0625,.125,.25])for(const k of [[1,0,0],[.5,.8,.2],[1,1,1]])for(const N of [16,27,39]){
 const e=omega(a,k),r=Math.exp(-a*e);
 for(const l of [0,1,3,8]){
  let raw=0;for(let n=0;n<N;n++){const th=2*Math.PI*n/N;raw+=Math.cos(l*th)/(4*Math.sin(th/2)**2+4*k.reduce((s,x)=>s+Math.sin(a*x/2)**2,0));}
  raw*=a/N;const exact=a/(2*Math.sinh(a*e))*(r**l+r**(N-l))/(1-r**N);
  assert(near(raw,exact,5e-14),'direct temporal Fourier sum');clock++;
 }
}
for(const B of [.7,1,2,5])for(const u of [.4,.7,1.1])for(const w of [.5,1.2,1.8]){
 const z=Math.exp(-B*u),r=Math.exp(-B*w);let accum=0,Z=0;
 for(let i=0;i<130;i++)for(let j=0;j<130;j++){const v=z**i*r**j;Z+=v;accum+=(i+1)*(j+1)*v;}
 assert(near(accum/Z,1/(1-z)/(1-r),2e-12),'original normalized Gibbs raising weight');occupations++;
}
for(const L of [20,30,40,60,80]){
 let n=0; const R=Math.ceil(L/(3*Math.PI));
 for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)for(let l=-R;l<=R;l++){
  const q=12*Math.PI/L*Math.hypot(i,j,l);if(q>2&&q<4)n++;
 }
 assert(n/L**3>.002 && n/L**3<.006,'ordinary momentum-grid volume count');count++;
}
for(const T of [4,16,64,256,1024])for(const d of [.0001,.003,.1]){
 assert(K(T*d)<=.5*(T*d)**2+1e-14,'quadratic null guard');
 const A=Math.sqrt(T)*K(T*d);assert(A<=.5*d**2*T**2.5+1e-14,'single dyadic debit');tubes++;
}
return {dispersion,clock,occupations,tubes,centers,count};
}
console.log(JSON.stringify(check()));
