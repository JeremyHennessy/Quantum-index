// Exact normal-ordering fixtures and local scale checks; not Hamiltonian spectral simulations.
const ok=(c,m)=>{if(!c)throw Error(m)};
const fall=(i,j)=>{let x=1n;if(j>i||i<0)return 0n;for(let k=0;k<j;k++)x*=BigInt(i-k);return x};
const bin=(i,j)=>fall(i,j)/fall(j,j);
let words=0,margins=0,units=0;
for(let p=0;p<=13;p++)for(let q=0;q<=12;q++)for(let n=0;n<=20;n++){
 const direct=fall(n,q)*fall(n-q+p,q);
 const normal=Array.from({length:q+1},(_,j)=>bin(q,j)*fall(p,j)*fall(n,2*q-j)).reduce((a,b)=>a+b,0n);
 ok(direct===normal,"exact normal ordering");words++;
}
for(const b of [2,3,8,32,128,1024,16384]){
 for(let d=1;d<=18;d++){
  ok(b**((1-d)/2)<=1,"derivatives after first magnetic coefficient");
  if(d>=2)ok(b**(1-d/2)<=1,"second or higher h derivative");
  units++;
 }
}
const eta=x=>{const q=Math.abs(x);return q<=1?1:q>=2?0:2-q};
for(let i=-260;i<=260;i++)for(let j=-80;j<=80;j++){
 const x=i/64,y=(j/16)-x;if(Math.abs(x+y)>1/4+1e-10)continue;
 ok(Math.abs(1-eta(x)*eta(y)-((1-eta(x))*(1-eta(4*y))+eta(x)*(1-eta(4*x))*(1-eta(y))))<1e-10,"bounded external Bohr split");
 margins++;
}
console.log(JSON.stringify({exactNormalOrderWords:words,uniformScaleChecks:units,oppositeLegWindowChecks:margins}));
