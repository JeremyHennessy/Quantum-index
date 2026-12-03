// Exact checks of the source spectral spectator cancellation and bipartite sign averaging.
let spectral=0, signs=0;
for(let k=1;k<=361;k++){
 const L=[12n,BigInt(2+k%7),BigInt(1+k%5)], R=[12n,BigInt(1+k%9),BigInt(2+k%4),BigInt(1+k%3)];
 const d=BigInt(1+k%5), g=BigInt(1+(k*3)%8), h=BigInt(1+(k*7)%11), N=2n*d+g+h;
 let factor=R.reduce((s,v)=>s+v**N,0n), two=0n, one=0n;
 for(let i=0;i<L.length;i++)for(let j=0;j<L.length;j++)if(i!==j&&((i+j+k)%3)>0){ // exact dimensionless gap filter; R index is spectator
  const a=BigInt((i+3*j+k)%7-3), u=L[i]**g*L[j]**h*a*a;
  one+=u;
  for(const v of R)two+=u*v**(g+h)*(v**d)**2n;
 }
 if(two!==factor*one)throw Error("spectator");
 spectral++;
}
for(let k=1;k<=200;k++){
 const f=Array.from({length:9},(_,i)=>(1+((k+4*i)%11))/13);
 const e=Array.from({length:9},(_,i)=>(i%2?-1:1)*f[i]);
 let all=0, bip=0;
 for(let mask=0;mask<64;mask++){
  let sum=0;
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){const a=mask&(1<<j)?1:-1,b=mask&(1<<(i+3))?1:-1;sum+=e[3*j+i]*a*b;}
  all+=Math.exp(sum)/64;
 }
 for(let mask=0;mask<8;mask++){
  let v=1;
  for(let j=0;j<3;j++){let s=0;for(let i=0;i<3;i++)s+=e[3*j+i]*(mask&(1<<i)?1:-1);v*=Math.cosh(s);}
  bip+=v/8;
 }
 if(Math.abs(all-bip)>1e-10||bip<1||bip>Math.exp(1.5*e.reduce((s,x)=>s+x*x,0)))throw Error("sign");
 signs++;
}
console.log({spectral,signs});
