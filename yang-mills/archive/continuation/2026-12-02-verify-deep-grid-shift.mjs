import assert from "node:assert/strict";
let count=0;const eq=(a,b)=>{assert.equal(a,b);count++};
for(let z=0;z<768;z++){
 const L=[3,5,7,3,5].slice(0,1+z%5),k=z%L.length;
 const ds=L.map((l,j)=>j<k?0:((31*z+17*j)%l)-(l-1)/2);
 const D=L.reduce((p,g)=>p*g,1), dk=L.slice(0,k).reduce((p,g)=>p*g,1);
 const mixed=ds.reduce((q,d,j)=>q+d*L.slice(j+1).reduce((p,g)=>p*g,1),0);
 for(let x=-3;x<=3;x++)eq(L.reduce((q,l,j)=>l*q+ds[j],x),D*x+mixed);
 assert.ok(2*Math.abs(mixed)<=D/dk-1);count++;
}
console.log(count+" exact mixed-radix checks passed");
