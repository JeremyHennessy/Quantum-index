import assert from 'node:assert/strict';
const abs=x=>x<0n?-x:x,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const g=(x,m,R)=>max(0n,min(x+R,2n*m)-abs(x-R));
let normalizations=0,parity=0,degree=0,cables=0;
for(let m=1n;m<=128n;m++){
 for(let d=0n;d<=m/4n;d++){
  const breaks=[0n,m-d,m,m+d,3n*m];
  let J24=0n;
  for(let i=1;i<breaks.length;i++){
   const a=breaks[i-1],b=breaks[i];
   const p=z=>g(z,2n*m,2n*m)*g(z,2n*m,2n*(m+d));
   J24+=(b-a)*(p(2n*a)+4n*p(a+b)+p(2n*b));
  }
  // Exact Simpson on every quadratic interval. Denominator 24*m^3.
  assert.equal(J24,96n*m**3n+48n*d*m*m-72n*d*d*m+16n*d**3n);
  normalizations++;
 }
}
for(let m=8;m<=140;m++){
 const ell=[m,m,m,m,m,m+2],sum=ell.reduce((s,l)=>s+l,0);
 assert(sum%2===0&&Math.max(...ell)*2<sum);
 for(let mask=0;mask<64;mask++){
  assert.notEqual(ell.reduce((s,l,i)=>s+((mask>>i)&1?l:-l),0),0);parity++;
 }
 for(let k=1;k<=460;k++){
  const n=k*m-1,K=Math.floor(k*m/4),q=Math.floor(K/2);
  assert.equal(ell.reduce((s,l)=>s+k*l-1,0)%2,0);
  assert(K<n&&2*(n-q)>n);
  degree++;
 }
}
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
for(let L=6;L<=24;L++)for(let s=2;s<=L-2;s++){
 const v=[0,0,0],w=[s,0,0];
 const paths=[seq(s+1,i=>[i,0,0]),seq(L-s+1,i=>[(L-i)%L,0,0])];
 for(const [y,z] of [[0,1],[0,-1],[1,0],[-1,0]])paths.push([v,...seq(s+1,i=>[i,y,z]),w]);
 const seen=new Set(),val=p=>p.map((x,i)=>(x+[L,5,5][i])%[L,5,5][i]);
 for(const path of paths){
  assert.deepEqual(path[0],v);assert.deepEqual(path.at(-1),w);
  for(const p of path.slice(1,-1)){const key=val(p).join(',');assert(!seen.has(key));seen.add(key)}
  for(let i=1;i<path.length;i++)assert.equal(path[i].reduce((r,x,j)=>{const a=Math.abs(x-path[i-1][j]);return r+Math.min(a,[L,5,5][j]-a)},0),1);
 }
 cables++;
}
const J=R=>{const t=R-1;return 4+2*t-3*t*t+2*t*t*t/3};
const densityRatio=(s,R)=>4*Math.max(0,Math.min(s+R,2)-Math.abs(s-R))/(s*J(R));
function quadrature(R,n){
 const alpha=.25,capEdge=alpha*alpha/2;
 const cs=seq(n,i=>Math.cos(2*Math.PI*(i+.5)/n));
 const ts=seq(n,i=>capEdge*(i+.5)/n),ss=ts.map(t=>Math.sqrt(t*(2-t)));
 let total=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(const c of cs){
  const s=Math.sqrt(1+2*(ts[i]*ts[j]+ss[i]*ss[j]*c));total+=densityRatio(s,R);
 }
 return total/(n**3*4096);
}
const estimates=[1,1.01,1.05,1.125,1.25].map(R=>{
 const a=quadrature(R,32),b=quadrature(R,72),c=quadrature(R,128);
 for(const p of [a,b,c])assert(p>=31/101376&&p<.001);
 if(R===1)assert(c>=(2*Math.SQRT2-1)/4096&&c<=1/2048);
 assert(Math.abs(b-c)<1e-8);
 return {R,low:a,medium:b,high:c};
});
console.log(JSON.stringify({normalizations,parity,degree,cables,estimates}));
