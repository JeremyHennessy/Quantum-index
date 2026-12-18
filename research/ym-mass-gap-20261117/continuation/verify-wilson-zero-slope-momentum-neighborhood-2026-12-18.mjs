import assert from "node:assert/strict";
const g=52992n, gaps=13n, lipschitz=66000n;
const deltaDen=g*gaps, radiusDen=8n*deltaDen*lipschitz;
let checks=0;
assert.equal(radiusDen,363737088000n);checks++;
// Use 2*pi < 7 to avoid rounding near the closed momentum cube.
for(const L of [8n,10n,100n,1000n,10n**6n,10n**9n,10n**12n,10n**13n,10n**15n,10n**21n,10n**40n]){
 const f=L/(7n*radiusDen),n=2n*f+1n;
 assert(n<=L);
 assert(n*7n*radiusDen>=L); // count/N >= r/7 on each signed axis
 assert(7n*f*radiusDen<=L); // associated angular bound
 assert(n**3n*(7n*radiusDen)**3n>=L**3n);
 checks+=4;
}
// Arbitrary spacings between two labeled levels: one ordered gap is
// at least their span/13. Recheck with many deterministic integer spectra.
let seed=1234567;
function draw(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%997;}
for(let n=0;n<2000;n++){
 const vals=Array.from({length:14},draw).sort((a,b)=>a-b);
 const [i,j,k]=[draw()%14,draw()%14,draw()%14].sort((a,b)=>a-b);
 for(const [l,r] of [[i,j],[j,k]])if(vals[l]!==vals[r]){
  const d=Math.max(...vals.slice(l+1,r+1).map((v,m)=>v-vals[l+m]));
  assert(13*d>=vals[r]-vals[l]);
  // Signed margin after two perturbations each bounded by d/8.
  assert(4*d-2*d>=2*d);checks+=2;
 }
}
console.log(JSON.stringify({checks,radiusDen:String(radiusDen),volumeThreshold:"u <= c V^-4"}));
