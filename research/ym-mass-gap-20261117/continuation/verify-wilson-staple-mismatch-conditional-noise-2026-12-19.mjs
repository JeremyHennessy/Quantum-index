import assert from 'node:assert/strict';
const sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),sub=(a,b)=>a.map((x,i)=>x-b[i]);let checks=0;const check=x=>{assert(x);checks++};
const rng=(()=>{let a=7123;return()=>((a=Math.imul(a,1664525)+1013904223|0)>>>0)/2**32})();
for(const N of [4,6])for(let trial=1;trial<=24;trial++){
 const s=Array.from({length:N},()=>{const v=[1,...[0,0,0].map(()=>0.018*trial*(rng()-0.5))],h=Math.sqrt(dot(v,v));return v.map(x=>x/h);});
 const S=[0,1,2,3].map(j=>sum(s.map(x=>x[j]))),r=Math.sqrt(dot(S,S)),n=S.map(x=>x/r);
 const T=Array.from(s, (a,i)=>s.slice(i+1).map(b=>sub(a,b))).flat(),E=sum(T.map(x=>dot(x,x))),P=sum(T.map(x=>dot(x,n)**2));
 check(Math.abs(E-(N*N-r*r))<1e-13);check(P<=(N-r)*E+1e-15);
 for(const t of [0,0.1,1,3,10,100,512,4096]){
  let z=0,mean=0,m2=0,trans=0,ex=0;
  for(let k=0;k<2048;k++){
   const th=Math.PI*(k+0.5)/2048,x=Math.cos(th),v=Math.sin(th),q=v*v*Math.exp(-t*(1-x));z+=q;mean+=q*x;m2+=q*x*x;trans+=q*v*v/3;ex+=v*v*Math.exp((-t+0.125*(1+t))*(1-x));
  }
  const m=mean/z, b=m2/z-m*m,c=trans/z,f=c*(E-P)+b*P;
  if(t>0)check(Math.abs(c-m/t)<5e-12);else check(Math.abs(c-0.25)<5e-12);
  check((1+t)*c>0.24);check((1+t)*c<2);check((1+t)**2*b<4);check(b>0);check(ex/z<2);
  check(f>0);check(f>=0.49*c*E);check(f<=(c+b)*E+1e-14);
 }
}
console.log(JSON.stringify({checks}));
