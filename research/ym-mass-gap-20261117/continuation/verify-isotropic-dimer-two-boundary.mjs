// Run: node verify-isotropic-dimer-two-boundary.mjs
// Exact coordinate identities checked numerically; finite kernel comparisons, not a Wilson simulation.
let tests=0;
const chk=x=>{if(!x)throw Error('test '+tests);tests++;};
const near=(a,b)=>Math.abs(a-b)<3e-10*Math.max(1,Math.abs(a),Math.abs(b));
const qmul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], mul=(...v)=>v.reduce(qmul), energy=x=>1-x[0];
const equal=(a,b)=>a.every((x,i)=>near(x,b[i]));
let seed=937331;const unif=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
const draw=()=>{const q=Array.from({length:4},()=>unif()*2-1);const n=Math.hypot(...q);return q.map(x=>x/n);};
for(let i=0;i<4096;i++){
 const [S,W1,W2,H,X1,X2,gx,gy]=Array.from({length:8},draw);
 const U=mul(W1,inv(S)),V=mul(W2,inv(S));
 const Sp=mul(H,S),Up=mul(X1,W1,inv(Sp)),Vp=mul(X2,W2,inv(Sp));
 chk(equal(Up,mul(X1,U,inv(H)))&&equal(Vp,mul(X2,V,inv(H))));
 chk(equal(X1,mul(Up,H,inv(U)))&&equal(X2,mul(Vp,H,inv(V))));
 chk(energy(mul(Up,H,inv(U)))<=3*(energy(Up)+energy(H)+energy(U))+1e-12);
 const Sg=mul(gx,S,inv(gy)),W1g=mul(gx,W1,inv(gy));
 chk(equal(mul(W1g,inv(Sg)),mul(gx,U,inv(gx))));
}
function sc(a,b){return a.reduce((z,x,i)=>z+x*b[i],0);}
const add=(x,y)=>x.map((z,i)=>z+y[i]), mulv=(x,t)=>x.map(z=>z*t);
const scale=x=>mulv(x,1/Math.hypot(...x));
for(const r0 of [.1,.25,.5,.75]) for(const delta of [.005,.02,.1,.4])for(const v of [.2,.5,.7,.93]){
 const pi=[v,Math.sqrt(1-v*v)];
 const A=(x)=>add(mulv(x,r0),mulv(pi,(1-r0)*sc(pi,x)));
 const res=[pi[0],0], a=sc(res,A(res)), eps=a/4;
 for(let i=0;i<800;i++){
  const f=scale([unif(),unif()]),cut=[f[0],0], norm=Math.hypot(...f.map((z,k)=>z-pi[k]));
  const pred=sc(f,A(f))-delta*sc(cut,A(cut));
  if(norm<eps)chk(sc(cut,A(cut))>=a/2-1e-12);
  else chk(sc(f,A(f))<=1-(1-r0)*eps*eps/2+1e-12);
  chk(pred<=1-Math.min((1-r0)*eps*eps/2,delta*a/2)+1e-12);
 }
}
const sectors=[[0,0],[0,1],[1,0],[1,1]];
const tr=(u,k)=>((u[0]*k[0]+u[1]*k[1])%2?-1:1);
for(const beta of [16,32,64,128])for(const N of [32,64,128,256,512]){
 const q=1-.4/beta, l=[1,q,q*.8,q*q*.8],D=l.reduce((s,x)=>s+x*x,0);const e=D*q**(N-2);
 for(const b of [.03,.55,.97,.99998])for(const c of [.03,.55,.97,.99998]){
  const x=[1,c,b,b*c];
  const zLoc=sectors.map(u=>sectors.reduce((sum,s,i)=>sum+tr(u,s)*l[i]**N,0));
  const outer=sectors.map(u=>(1+((-1)**u[0])*b**N)*(1+((-1)**u[1])*c**N));
  chk(outer.every(y=>y>0)&&zLoc.every(z=>z>0));chk(zLoc.every(z=>Math.abs(z-1)<=e+1e-12));
  const z=zLoc.reduce((s,y,i)=>s+y*outer[i],0)/4;
  const bysector=l.reduce((s,y,i)=>s+(y*x[i])**N,0);
  chk(near(z,bysector));chk(4*z>=(1-e)*outer.reduce((a,b)=>a+b,0)-1e-12);
 }
}
console.log({pass:true,tests});
