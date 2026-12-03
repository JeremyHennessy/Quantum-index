import assert from 'node:assert/strict';
let n=0;const ok=x=>{assert.ok(x);n++};
const dec=v=>v.join(',');
for(const m of [6,9,12,15]) {
 const all=new Set();const chosen=[];
 for(let x=0;x<m;x+=3)for(let y=0;y<m;y+=3)chosen.push([x,y]);
 for(const [x,y] of chosen)for(let j=0;j<m;j++)all.add(dec([0,j,x,y]));
 for(let j=0;j<m-1;j++)ok(!all.has(dec([0,j,1,1])));
 const used=new Set();
 for(const [x,y] of chosen){
  const face=[[0,0,x,y],[1,1,x,y],[0,0,(x+1)%m,y],[1,0,x,y]];
  ok(face.filter(e=>all.has(dec(e))).length===1);
  for(const e of face){ok(!used.has(dec(e)));used.add(dec(e));}
 }
}
// Nonabelian finite analogue: permutations on three letters and right bundle rotations.
const S=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const mul=(a,b)=>b.map(x=>a[x]), inv=a=>a.map((_,j)=>a.indexOf(j));
for(const v of S)for(const w of S)for(const p of S){
 const z=mul(w,inv(v));ok(dec(mul(z,v))===dec(w));
 ok(dec(mul(mul(w,p),inv(mul(v,p))))===dec(z));
 const conj=a=>mul(mul(p,a),inv(p));
 ok(dec(mul(conj(w),inv(conj(v))))===dec(conj(z)));
}
console.log(n+' collective rotor geometry and coordinate checks passed');
