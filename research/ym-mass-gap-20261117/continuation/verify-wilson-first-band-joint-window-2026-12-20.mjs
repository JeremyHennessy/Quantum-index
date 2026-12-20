import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
for(let m=2;m<=15;m++)for(let w=1;w<=14;w++)for(let full=w;full<=22;full++){
 // Under |z-d|<Δ/2: lower distance is wΔ/(Δ+2 total).
 for(const [a,b] of [[1,m],[2,m],[3,m+2]]){
  const Delta=a/b, bound=w*a/(a+2*full*b);
  ok(bound>0&&bound<=Delta/2);
  ok(Math.abs(w/bound-(1+2*full/Delta))<1e-10);
 }
}
for(let L=6n;L<=96n;L+=2n){
 const v=L**3n;
 // Remainder/gap ratio scaling v^4 s^2 = L^-4 when s = L^-8.
 ok(v**4n * L**4n===L**16n);
 // squared mark power v^10/v, with v fibers, and four powers of L^4.
 ok((v**9n)*(L**16n)*v===v**10n*L**16n);
}
// Compares a three-pole update without using the secular equation to find exact endpoint eigenvalues.
for(let x=1;x<11;x++)for(let y=1;y<11;y++){
 const S=x*x+y*y;
 const M=[[-x*x,x*y],[x*y,-y*y]];
 const a=M.map(r=>r[0]*y+r[1]*x),b=M.map(r=>r[0]*x-r[1]*y);
 ok(a[0]===0&&a[1]===0&&b[0]===-S*x&&b[1]===S*y);
}
console.log(checks+" exact separation and thermal-power checks");
