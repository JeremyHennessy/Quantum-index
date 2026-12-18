import assert from 'node:assert/strict';
let count=0;function equal(a,b){assert.equal(a,b);++count;}
const sign=(i,x)=>x.slice(0,i).reduce((a,b)=>a+b,0)%2;
for(let x=0;x<12;x++)for(let y=0;y<12;y++)for(let z=0;z<12;z++){
 const v=[x,y,z];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const vi=v.map((a,k)=>a+(k===i)),vj=v.map((a,k)=>a+(k===j));
  equal((sign(i,v)+sign(j,vi)+sign(i,vj)+sign(j,v))%2,1);
 }
}
for(let p=1n;p<=96n;p++)for(let q=p+1n;q<=128n;q++){
 // Exact scaled Pauli coefficients on common q^4 denominator.
 const z=p*p*q*q,x=p**4n,dz=2n*z,dx=4n*x;
 equal(z*dx-x*dz,2n*z*x); // perpendicular offdiagonal component nonzero
 equal(dz-2n*z,0n);       // second order term cancels in the unscaled derivative
 equal(dx-2n*x,2n*x);
 equal(q**4n*(z*dx-x*dz)**2n,4n*p**8n*z*z*q**4n);
}
console.log(count+' assertions');
