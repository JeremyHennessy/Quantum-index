import assert from 'node:assert/strict';
const opp=values=>values.reduce((a,n)=>a.flatMap(x=>Array.from({length:n},(_,i)=>[...x,i])),[[]]);
const states=opp([4,4,4,4]),weight=x=>1+x[0]*x[1]+x[2]*x[3]+x.filter(y=>y===3).length**2;
const Z=states.reduce((s,x)=>s+weight(x),0);
let orthant=0, tests=0;
for(let mask=1;mask<16;mask++){
 const idx=[0,1,2,3].filter(i=>mask>>i&1),th=opp(idx.map(()=>3)).map(x=>x.map(y=>y+1));
 for(const a of th){
  const n=states.filter(w=>idx.every((i,j)=>w[i]>=a[j])).reduce((s,x)=>s+weight(x),0);
  assert(n*2**a.reduce((s,x)=>s+x,0)<=8**idx.length*Z);++orthant;
 }
}
for(let seed=1;seed<=64;seed++){
 const f=(i,x)=>Array.from({length:x},(_,j)=>1+(seed+j*7+i*3)%4).reduce((a,b)=>a+b,0);
 for(let mask=1;mask<16;mask++){
  const idx=[0,1,2,3].filter(i=>mask>>i&1),th=opp(idx.map(()=>3)).map(x=>x.map(y=>y+1));
  let cake=0;
  for(const a of th){
   const n=states.filter(w=>idx.every((i,j)=>w[i]>=a[j])).reduce((s,x)=>s+weight(x),0);
   cake+=n*idx.reduce((s,i,j)=>s*(f(i,a[j])-f(i,a[j]-1)),1);
  }
  const direct=states.reduce((s,x)=>s+weight(x)*idx.reduce((w,i)=>w*f(i,x[i]),1),0);
  assert(cake===direct);++tests;
 }
}
const fact=n=>n===0?1:n*fact(n-1);
function zd(t,j){let v=1/(4**j*fact(j+1)),s=v;for(let k=0;k<150;k++){v*=t/(4*(k+1)*(k+j+2));s+=v;}return s;}
let radial=0;
for(const beta of [1,2,4,6,8,12]){
 const B=36*beta*beta,n=8,base=zd(B,0),P=Array.from({length:n+1},(_,j)=>zd(B,j)*(-B)**j/fact(j)/base);
 const L=[0];for(let k=1;k<=n;++k){
  L[k]=P[k]-L.slice(1).reduce((s,t,i)=>s+(i+1)*t*P[k-i-1]/k,0);
  assert(L[k]<0);
 }
 for(let J=1;J<=n;J++)for(let l=1;l<=12;l++){
  const x=l/12,V=Math.log(base)-Math.log(zd(B*(1-x),0));
  const tail=V+L.slice(1,J+1).reduce((s,c,i)=>s+c*x**(i+1),0);
  assert(tail>=-1e-10);
  assert(tail<=6*beta*x/((1-Math.exp(-1))*Math.sqrt(J))+1e-10);
  ++radial;
 }
}
console.log({orthant,tests,radial});
