import assert from 'node:assert/strict';
let count=0;const ck=x=>{assert.ok(x);count++;};
function z(k){
 let a=0,b=0;const N=12000;
 for(let i=0;i<N;i++){const q=-1+2*(i+.5)/N,h=Math.sqrt(1-q*q)*Math.exp(k*(q-1));a+=h;b+=q*h;}
 return [k+Math.log(2*a/N),b/a];
}
for(const l of [1,2,4,8,16]){
 const [v,r]=z(l);
 for(const u of [0,.02,.10,.5,.9,1,1.5,2,5]){
  const w=z(l*Math.sqrt(u))[0];
  ck(w-v<=l*r*(u-1)/2+2e-6);
 }
}
for(const d of [1,3,5,7,9])for(const L of [.05,.2,.4]){
 let E=1, rhs=1;
 for(let j=0;j<d;j++){
  const v=L*(1+j/d)/2,m=.03*(j+1);
  E*=Math.exp(m*m)*(.25*Math.exp(v+2*m*Math.sqrt(v))+.25*Math.exp(v-2*m*Math.sqrt(v))+.5*Math.exp(-v));
  rhs*=Math.exp(m*m/(1-v))/Math.sqrt(1-v*v);
 }
 ck(E<=rhs+1e-12);
}
for(const a of [.01,.004,.001]){
 const M=a**-4, l=Math.log(1/a), al=a**1.25;
 const tr=M*l*Math.sin(al)**2, hs=M*(l*Math.sin(al)**2)**2;
 ck(tr>1 && hs<100*a*l*l);
}
console.log(count+" compact overlap and diffuse-proxy checks passed");
