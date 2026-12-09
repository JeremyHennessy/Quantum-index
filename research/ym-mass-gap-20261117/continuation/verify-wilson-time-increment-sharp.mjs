let n=0;const ok=x=>{if(!x)throw Error("fixture "+n);++n;};
const d=t=>-Math.expm1(-t),f=(k,t)=>k/d(k*t);
for(const N of [2,3,4,7,9,33,120,1000])for(const theta of [1e-9,1e-6,.0001,.004,.2,1,8,40]){
 const low=f(1,theta)*f(N-1,theta);
 for(let k=1;k<N;k++){
  const rho=d(theta*k)*d(theta*(N-k))/(d(theta)*d(theta*(N-1)));
  ok(rho<=k*(N-k)/(N-1)+1e-9);
  ok(f(k,theta)*f(N-k,theta)>=low*(1-1e-13));
 }
}
for(const N of [2,3,7,32,120])for(const theta of [.0001,.01,.2,1,8])
 for(const scale of [1,1.00001,1.1,2,10]){
 const ratio=t=>(1+Math.exp(-t*N))/(d(t)*d(t*(N-1)));
 ok(ratio(theta*scale)<=ratio(theta)*(1+1e-13));
}
console.log(n+" sharp growth, lag optimization and cutoff checks passed");
