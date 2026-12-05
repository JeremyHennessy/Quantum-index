// Run: node verify-wilson-single-square-bridge-price.mjs
const f=(r,s)=>r*(1-Math.cos(s))+3*(1-Math.cos((Math.PI-s)/3));
const exact=r=>r<=1/3?2*r:r+3-(r+1)*Math.sqrt(1+1/r);
let minima=0, inequalities=0, rasterChecks=0;
for(let i=1;i<=600;i++){
  const r=i/600, s=r<=1/3?Math.PI:Math.PI-3*Math.acos(.5*Math.sqrt(1+1/r));
  if(Math.abs(f(r,s)-exact(r))>3e-14)throw Error("price conversion");
  minima++;
  for(let j=0;j<=1000;j++){
    if(f(r,Math.PI*j/1000)<exact(r)-2e-14)throw Error("grid below minimum");
    rasterChecks++;
  }
  if(exact(1)-exact(r)<(1-r)*(1-Math.SQRT1_2)-3e-14)throw Error("strict rate lower bound");
  inequalities++;
}
console.log(JSON.stringify({minima,inequalities,rasterChecks}));
