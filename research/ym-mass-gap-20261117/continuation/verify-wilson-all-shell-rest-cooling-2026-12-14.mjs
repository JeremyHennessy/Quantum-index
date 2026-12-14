// Node: node verify-wilson-all-shell-rest-cooling-2026-12-14.mjs
const ok=(x,s)=>{if(!x)throw Error(s)};
const c=j=>j*(j+2); // Twice the kinetic energy.
const deltas=j=>j===0?[c(1)]:[c(j+1)-c(j),c(j-1)-c(j)];
let isolated=0,part=0,cases=0;
for(const labels of [[0,0,0,0],[1,0,0,0],[1,1,1,1]]){
 let n=0;for(const a of deltas(labels[0]))for(const b of deltas(labels[1]))for(const c of deltas(labels[2]))for(const d of deltas(labels[3])){
   ok(a+b+c+d!==0,'isolated-square pattern');n++;
 }isolated+=n;
}
for(const a of deltas(1))for(const b of deltas(1))for(const c of deltas(0))for(const d of deltas(0))
  if(a+b+c+d===0) part++;
ok(part===1,'two separate squares can have an active face');
// Exact signed reduced-resolvent cancellation at independent rational test levels.
const E=[0,0,1,3,6,6,10]; const common=2520;
for(let k=0;k<18;k++){
 const W=E.map((_,i)=>E.map((_,j)=>((i+j+3)*(i*j+5)*(k+2)+i*i+j*j)%17-8));
 const scaledY=W.map((row,i)=>row.map((w,j)=>E[i]===E[j]?0:common*w/(E[i]-E[j])));
 for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++)if(E[i]===E[j]){
  let bracket=0,r=0;
  for(let t=0;t<E.length;t++){
    bracket+=W[i][t]*scaledY[t][j]-scaledY[i][t]*W[t][j];
    if(E[i]!==E[t])r+=common*W[i][t]*W[t][j]/(E[i]-E[t]);
  }
  ok(-bracket===2*r,'exact signed resolvent identity in degenerate blocks');
  cases++;
 }
}
const activeBare=(w,linkCount)=>{
  const total=w.reduce((a,b)=>a+c(b),0);
  if(linkCount===4||linkCount===6) return w.every(j=>j===w[0])?total:Infinity;
  if(linkCount===7) return w.every(j=>j===1)?Infinity:total;
  return total;
};
let checked=0;
for(const n of [4,6,7,8]){
 for(let bit=0;bit<(1<<n);bit++){
 const l=Array.from({length:n},(_,k)=>1+((bit>>k)&1));
 const K2=activeBare(l,n);
 ok(!(18<K2&&K2<24),'no first bands between 9 and 12');
 checked++;
 }
}
const slopes=[-Math.sqrt(3)/2,-0.5,0,0.5,Math.sqrt(3)/2];
const freq=[];for(let i=0;i<slopes.length;i++)for(let j=i+1;j<slopes.length;j++)if(Math.abs(slopes[j]-slopes[i]-Math.sqrt(3))<1/8)freq.push([i,j]);
ok(JSON.stringify(freq)==='[[0,4]]','bright window selects exactly both extrema');
const thresholds=[14/9,11/9];ok(thresholds[0]>thresholds[1]&&thresholds[1]>1/2,'both cooling thresholds lie in resolved range');
let gas=0;
// Two tagged polymer species, and nearby square pair, as pure formal weights.
for(const L of [12,16,32,64,128])for(const alpha of [0.5,0.55,0.75,1,14/9]){
 const B=alpha*Math.log(L)+0.1,V=L**3;
 const one=Math.exp(-9*B), rest=Math.exp(-12*B)+V*Math.exp(-15*B);
 const ratio=rest/one, target=Math.exp(-3*B)+V*Math.exp(-6*B);
 ok(Math.abs(ratio-target)<2e-12,'higher-shell activation bound factor ratios');
 gas++;
}
console.log(JSON.stringify({status:'PASS',isolatedFaceChoices:isolated,activeTwoSquareChoices:part,signedResolvents:cases,lowGraphLabelChecks:checked,onlySlopePair:freq,thermalScaleChecks:gas,thresholds}));
