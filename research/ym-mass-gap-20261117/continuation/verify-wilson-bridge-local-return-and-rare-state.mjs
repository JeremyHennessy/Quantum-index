// Exact finite enumeration, independent of the asymptotic derivation.
let checks=0;
function ok(x){if(!x)throw Error("check "+checks);checks++}
for(let d=2n;d<=401n;d++){
 const M=6n*d**4n,v=[3n,3n,...Array(3).fill(2n*(d**4n-1n))],N=8n,m=2n;
 const p=(h,i,j)=>((i===j?M:0n)+(2n**h-1n)*v[j]);
 const w=[1n,1n,-2n];
 const R=(i,j)=>i<2&&j>=2?(i===0?d:-d)*w[j-2]:
                        j<2&&i>=2?(j===0?d:-d)*w[i-2]:0n;
 let z=0n,L=0n,B=0n,Q=0n;
 for(let i=0;i<5;i++){
   let balance=0n,tail=0n;
   z+=p(N,i,i);
   for(let j=0;j<5;j++){
     const r=R(i,j),a=p(m,i,j);
     balance+=a*r;
     L+=a*p(N-m,j,i)*r**4n;
     B+=p(N,i,i)*a*r**4n;
     if(r>d||r< -d)tail+=a*r;
   }
   ok(balance===0n);
   Q+=p(N,i,i)*tail**2n;
 }
 ok(L<32n*z*M);
 ok(32n*B>=z*M*d**4n);
 ok(1024n*Q>=z*(2n**m*M)**2n*d**2n);
}
for(let k=1n;k<=256n;k++){
 const q=64n*k;
 ok(q*(q*q*(q+1n)-(q-1n)**3n)<=8n*(q-1n)**3n);
 ok((8n*k+1n)**k < 2n*(8n*k-1n)**k);
}
console.log(checks+" exact checks passed");
