// Run: node verify-wilson-planar-strip-bridge-weight.mjs
const I=[1,0,0,0];
const m=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const eq=(a,b)=>a.every((x,i)=>x===b[i]);
const q=[0,1,2,3].flatMap(i=>[1,-1].map(s=>I.map((_,j)=>i===j?s:0)));
let state=13;
const rnd=()=>q[(state=(Math.imul(state,1664525)+1013904223)>>>0)>>>29];
let chartChecks=0, rewrites=0;
for(let k=0;k<200;k++){
 const a=2+k%9,b=2+Math.floor(k/9)%9;
 const H=Array.from({length:a},()=>[I]);
 for(let x=0;x<a;x++)for(let y=0;y<b;y++){
  const P=rnd();
  H[x].push(m(inv(P),H[x][y]));
  if(!eq(m(H[x][y],inv(H[x][y+1])),P))throw Error("axial reconstruction");
  chartChecks++;
 }
}
for(let k=0;k<10000;k++){
 const U=[rnd(),rnd(),rnd(),rnd()], E=[rnd(),rnd(),rnd(),rnd()];
 let u=I,v=I, rhs=I;
 for(let j=0;j<4;j++){
  rhs=m(rhs,m(m(u,E[j]),inv(u)));
  u=m(u,U[j]);v=m(v,m(E[j],U[j]));
 }
 if(!eq(rhs,m(v,inv(u))))throw Error("transported increment identity");
 rewrites++;
}
console.log(JSON.stringify({chartChecks,rewrites}));
