import assert from 'node:assert/strict';
let checks=0;
function solve(k,L=110) {
 const a=1/(2*k), b=k/2, D=n=>4*a*n*(n+2)+k;
 const below=E=>{let p=D(0)-E,c=+(p<0);for(let n=1;n<=L;n++){p=D(n)-E-b*b/p;c+=+(p<0);}return c;};
 let lo=0,hi=k;
 for(let j=0;j<90;j++){const z=(lo+hi)/2;if(below(z))hi=z;else lo=z;}
 const E=(lo+hi)/2, r=[],logu=[0]; let G=0;
 for(let n=L;n>=1;n--){G=1/(D(n)-E-b*b*G);r[n]=b*G;}
 for(let n=1;n<=L;n++){logu[n]=logu[n-1]+Math.log(r[n]);}
 const lnorm=Math.log(logu.reduce((v,x)=>v+Math.exp(2*x),0));const p=q=> {
  const first=2*logu[q];let z=0;for(let i=q;i<=L;i++)z+=Math.exp(2*logu[i]-first);
  return first+Math.log(z)-lnorm;
 };
 return {a,b,E,r,logu,lnorm,p};
}
for(const k of [1,1.25,1.75,2,3,5,7,9,12,16,20]){
 const f=solve(k),g=solve(k,135),alpha=f.b/(4*f.a);
 assert(Math.abs(f.E-g.E)<1e-11);checks++;
 let min=Infinity,max=-Infinity,fac=0;
 for(let q=1;q<=90;q++){
  const d=4*f.a*q*(q+2)+k-f.E;
  assert(f.r[q]>=f.b/d*(1-2e-15));checks++;
  if(q>=26){assert(f.r[q]<=f.b/(d-f.b*f.b/(4*f.a*(q+1)*(q+3)+k-f.E-2*f.b))*(1+2e-15));checks++;}
  assert(Math.abs(f.p(q)-g.p(q))<1e-11);checks++;
  fac+=Math.log(q+1);
  if(q>=55){const z=f.p(q)-2*q*Math.log(alpha)+4*fac;min=Math.min(min,z);max=Math.max(max,z);}
 }
 assert(max-min<3);checks++;
}
const all=(n,L)=>Array.from({length:L**n},(_,i)=>Array.from({length:n},(_,j)=>Math.floor(i/L**j)%L));
for(const k of [1,2,5])for(let N=1;N<=5;N++)for(let q=1;q<=3;q++){
 const x=solve(k,4), u=x.logu.map(z=>Math.exp(z-x.lnorm/2));const L=u.length;
 let ps=0,cut=0,cross=0;
 const weight=v=>v.reduce((a,j)=>a*u[j],1);
 for(const v of all(N,L))if(v.every(i=>i<q)){
  const y=weight(v);ps+=y*y;
  let c=0;
  for(let i=0;i<N;i++)if(v[i]===q-1){const w=v.slice();w[i]++;cross+=x.b*weight(w)*y;c++;}
  cut=Math.max(c,cut);
 }
 const keep=1-Math.exp(x.p(q)), expected=N*x.b*u[q]*u[q-1]*keep**(N-1);
 assert(Math.abs(ps-keep**N)<2e-12);assert(Math.abs(cross-expected)<2e-12);assert.equal(cut,N);checks+=3;
}
console.log(JSON.stringify({checks}));
