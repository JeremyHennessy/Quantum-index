// Node or any JS runtime with console; exact integer consistency fixtures, not a Wilson simulation.
let checks=0;
function ck(x){if(!x) throw Error("fixture failure at "+checks); checks++}
const fac=n=>{let t=1n;for(let i=2n;i<=n;i++)t*=i;return t};
for(let a=1n;a<=5n;a++)for(let c=0n;c<=12n;c++)for(let b=0n;b<=12n;b++){
 let K=1n; while(a*K*(K+2n)<2n*(c+b))K++;
 let p=1n, d=1n, g=1n;
 for(let k=K;k<K+17n;k++){
  const x=a*k*(k+2n), gap=x-c-b;
  ck(gap>0n && 2n*gap>=x);
  p*=k*(k+2n); d*=gap;g*=x;
  ck(p*fac(K-1n)*fac(K+1n)===fac(k)*fac(k+2n));
  ck(d*(2n**(k-K+1n))>=g);
 }
}
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0n);
const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
const u=[1n,0n,0n],v=[1n,1n,0n];
for(const [w,det] of [[[1n,2n,0n],0n],[[1n,2n,1n],1n]]){
 ck(dot(cross(u,v),cross(u,v))>0n);ck(dot(cross(u,v),w)===det);
 for(const [p,q] of [[u,v],[u,w],[v,w]]){ck(dot(p,q)!==0n);ck(dot(cross(p,q),cross(p,q))>0n)}
}
console.log(checks+" exact consistency checks passed");
