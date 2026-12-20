import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++;};
for(let N=3n;N<=14n;N++)for(let i=2n;i<=30n;i++)for(let j=1n;j<i;j++){
 const lhs=i**N-j**N;
 ok(lhs<=N*i**(N-1n)*(i-j));
 let s=0n;for(let l=0n;l<N;l++)s+=i**(N-1n-l)*j**l;
 ok(lhs===s*(i-j));
}
for(let k=4n;k<=100n;k++)for(let c=1n;c<=21n;c++){
 // Sample selection with c_k=2^(-k²), low-window mass bound c*s, beta=3k.
 const skden=1n<<(k*k+2n*c+24n);
 ok(c*k<=skden);
 ok(3n*k*k<=skden&&3n*k*35n*8192n<=skden);
 ok((skden**4n)>=(k<<(k*k)));
}
console.log(checks+' exact arithmetic checks');
