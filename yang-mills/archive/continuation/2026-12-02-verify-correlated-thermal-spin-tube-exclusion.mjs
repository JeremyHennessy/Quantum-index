import assert from "node:assert/strict";
let trials=0;
for(const B of [1,2,3])for(const beta of [16,64,256,1024,4096]){
 const U=Math.floor(B*Math.sqrt(beta));
 for(const R of [0,1,3,7])for(const dz of [-U,-5,0,7,U]){
 let count=0,diag=0;
 for(let n=0;n<=U;n++)for(let m=0;m<=U;m++)if(Math.abs(n-m-dz)<=R){
  count++;diag+=(n+1)**2*(m+1)**2;
 }
 assert.ok(count<=(U+1)*(2*R+1));
 assert.ok(diag<=(U+1)**5*(2*R+1));
 if(dz===0)assert.ok(diag>= (U+1)**5/16);
 trials++;
 }
}
// A declared two-constraint triangular chart: conditional choices count exactly on a small integer cube.
for(const U of [3,5,8,15])for(const R of [0,1,2])for(let x=0;x<=U;x++){
 let m=0;
 for(let y=0;y<=U;y++)for(let z=0;z<=U;z++)if(Math.abs(2*y-z+x)<=R&&Math.abs(y+z-1)<=R)m++;
 assert.ok(m<=(2*R+1)**2); trials++;
}
console.log("PASS: "+trials+" correlated-shell dimension and conditional-choice controls.");
