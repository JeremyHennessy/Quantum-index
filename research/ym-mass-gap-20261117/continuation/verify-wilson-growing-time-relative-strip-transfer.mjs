// Finite numerical diagnostics only; no fitting or lattice simulation.
import assert from "node:assert/strict";
const norm=x=>Math.hypot(...x),dot=(a,b)=>a.reduce((u,x,j)=>u+x*b[j],0);
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const exp=x=>{const l=norm(x);return [Math.cos(l),...x.map(y=>y*(l?Math.sin(l)/l:1))];};
let series=0, density=0, exponents=0, overlaps=0;
for(let seed=1;seed<=60;seed++)for(let length=1;length<=73;length++) for(const R of [1e-4,0.003,0.047,0.19]){
 let P=[1,0,0,0],sum=[0,0,0],S=0;
 for(let j=1;j<=length;j++){
  const x=[Math.sin(seed+j*1.93),Math.cos(seed*j*0.61),Math.sin(seed*0.71-j)].map(z=>z*R/length);
  S+=norm(x);sum=sum.map((v,i)=>v+x[i]);P=mul(P,exp(x));
 }
 assert.ok(Math.abs(1-P[0]-dot(sum,sum)/2)<=Math.exp(S)*S**3/6+5e-14);
 series++;
}
for(const beta of [16,100,500,1000,4000,65536,1e6])for(let j=0;j<=300;j++){
 const R=beta**(1/24),x=R*j/300,y=x/Math.sqrt(beta);
 const logRatio=y===0?0:-2*beta*Math.sin(y/2)**2+x*x/2+2*Math.log(Math.sin(y)/y);
 assert.ok(Math.abs(logRatio)<=(x**4/24+x*x)/beta+1e-14);
 density++;
}
for(let k=16;k<=1024;k++){
 // in units log_2 beta, 4η+3α−1/2 = −1/8, 2α−η=1/48
 assert.equal(16*(4/16+3/24-1/2),-2);
 assert.ok(k*(2/24-1/16)>0);
 exponents++;
}
for(let seed=1;seed<=1100;seed++){
 // Strictly positive kernel with entries <=1 on a uniform reference space.
 const m=5, K=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>
  0.15+0.08*Math.cos(seed*(i-j)) + 0.6*(i===j)));
 let v=Array.from({length:m},(_,i)=>1+i/m);
 const mv=x=>K.map(row=>dot(row,x)/m);
 for(let it=0;it<90;it++){v=mv(v);const l=norm(v)/Math.sqrt(m);v=v.map(y=>y/l);}
 const Kv=mv(v),L=dot(v,Kv)/m,b=v.reduce((s,x)=>s+x,0)/m;
 assert.ok(b*b>=L-1e-12);
 overlaps++;
}
console.log(JSON.stringify({series,density,exponents,overlaps}));
