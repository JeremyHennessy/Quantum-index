import assert from "node:assert/strict";
const m=5,R=82,k2=2*Math.PI;
const choose=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x;};
const coeff=Array.from({length:m},(_,i)=>{const k=i+1;return 2*((-1)**k)*choose(2*m,m-k)*(2*k)**4/(2**(2*m));});
assert.equal(coeff.reduce((a,b)=>a+b,0),0);
const int=-coeff.reduce((s,c,i)=>s+c*Math.log(2*(i+1)),0)/24;
const continuum=10**6*int/Math.PI**2;
assert(continuum>0);
const samples=[];
for(const gamma of [.125,.25,.5,1,2,4,8,12,16]){
 let sum=0;
 for(let x=0;x<=R;x++)for(let y=x;y<=R;y++)for(let z=y;z<=R;z++){
  const r=k2/gamma*Math.hypot(x,y,z);if(r===0)continue;
  const perm=x===z?1:(x===y||y===z)?3:6,sign=(x?2:1)*(y?2:1)*(z?2:1);
  sum+=perm*sign*2*r**3*(Math.sin(r/10)/(r/10))**10;
 }
 sum/=gamma**3;
 const tail=52*(2*m)**(2*m)*(2*Math.PI)**(3-2*m)/(2*m-6)*gamma**(2*m-6)*R**(6-2*m);
 samples.push({gamma,ratio:sum/continuum,truncationUpper:tail/continuum});
}
for(const x of samples.slice(0,2))assert(x.ratio+x.truncationUpper<.005);
const fac=Array.from({length:2*m+1},(_,k)=>Array.from({length:k},(_,i)=>i+1).reduce((a,b)=>a*b,1));
function yDensity(y){const t=m*(1-Math.abs(y));let z=0;for(let k=0;k<=Math.floor(t);k++)z+=((-1)**k)*choose(2*m,k)*(t-k)**(2*m-1);return m*z/fac[2*m-1];}
function simp(f,a,b,n){let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+(b-a)*i/n);return s*(b-a)/(3*n);}
const gaussianBin=simp(yDensity,-1,1,1024),variance=simp(y=>y*y*yDensity(y),-1,1,1024);
assert(Math.abs(gaussianBin-1)<1e-12);assert(Math.abs(variance-1/(6*m))<1e-12);
const g=r=>r===0?0:2*r**4*(Math.sin(r/(2*m))/(r/(2*m)))**(2*m);
const fourier=[];
for(const rho of [1.15,1.4,2,3,4]){
 const finite=4*Math.PI/rho*simp(r=>g(r)*Math.sin(rho*r),0,600,120000);
 const pos=192*Math.PI/rho*simp(y=>yDensity(y)*(rho+y)**-5,-1,1,2048);
 const tail=4*Math.PI/rho*2*(2*m)**(2*m)*600**(5-2*m)/(2*m-5);
 assert(Math.abs(finite-pos)<tail+1e-8);
 assert(pos>=192*Math.PI/rho**6);
 fourier.push({rho,formula:pos,oscillatoryError:Math.abs(finite-pos),tail});
}
const theta=8,lambda=2*Math.PI/theta,res=4*lambda**4*(Math.sinh(lambda/(2*m))/(lambda/(2*m)))**(2*m)/theta;
const thermal=[];
for(const rho of [10,12,14]){
 const fhat=4*Math.PI/rho*simp(r=>r===0?0:g(r)/Math.tanh(theta*r/2)*Math.sin(rho*r),0,400,240000);
 const dominant=4*Math.PI**2*res/rho*Math.exp(-lambda*rho);
 thermal.push({rho,ratio:fhat/dominant});
 assert(Math.abs(fhat/dominant-1)<.03);
}
for(let n=4;n<=256;n++){
 const gamma=n/512,eta=gamma/n;
 assert(4*Math.sin(Math.PI/n)>2*eta);
}
const lattice=[];
for(const gamma of [.5,1,2]){
 const cmp=samples.find(x=>x.gamma===gamma);
 for(const L of [16,24,32,48]){
  const eta=gamma/L;let val=0;
  for(let x=-L/2;x<L/2;x++)for(let y=-L/2;y<L/2;y++)for(let z=-L/2;z<L/2;z++){
   const w=2/eta*Math.hypot(Math.sin(Math.PI*x/L),Math.sin(Math.PI*y/L),Math.sin(Math.PI*z/L));
   if(w)val+=2*w**3*(Math.sin(w/10)/(w/10))**10;
  }
  const ratio=val/gamma**3/continuum;
  assert(Math.abs(ratio-cmp.ratio)<40*eta**2+cmp.truncationUpper);
  lattice.push({gamma,L,scaledError:(ratio-cmp.ratio)/eta**2});
 }
}
let ss=0;
for(let x=-16;x<=16;x++)for(let y=-16;y<=16;y++)for(let z=-16;z<=16;z++)if(x||y||z)ss+=(x*x+y*y+z*z)**-3;
console.log(JSON.stringify({m,R,continuum,samples,c6Partial:24/Math.PI**2*ss,sharpEmptyChecks:253,fourier,thermal,lattice}));
