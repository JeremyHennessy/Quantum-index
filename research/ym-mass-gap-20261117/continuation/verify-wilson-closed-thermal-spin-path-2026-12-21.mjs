let assertions=0;
const check=(p,m)=>{if(!p)throw Error(m);assertions++};
// Exact finite support test for maximum-label paths with one-shell transitions.
// Include simultaneous changes to both links, and zero moves.
let walks=0,pruned=0;
for(let a=0;a<3;a++)for(let b=0;b<3;b++){
 const n=Math.max(a,b);
 function visit(k,x,y,min){
  if(x===a&&y===b){check(min>=Math.max(0,n-Math.floor(k/2)),"closed path low intrusion");walks++;if(min===n-Math.floor(k/2))pruned++}
  if(k===5)return;
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
   const X=x+dx,Y=y+dy;if(X>=0&&Y>=0)visit(k+1,X,Y,Math.min(min,Math.max(X,Y)));
  }
 }
 visit(0,a,b,n);
}
check(pruned>0,"sharp path lengths");
// Matrix comparison uses actual physical energy weights and Q not commuting with K.
let seed=916241;
const next=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const times=(a,b)=>mat(a.length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0));
const sub=(a,b)=>mat(a.length,(i,j)=>a[i][j]-b[i][j]);
const hs=a=>Math.hypot(...a.flat());
let worst=0;
for(let k=0;k<512;k++){
 const n=5,E=Array.from({length:n},()=>3*next()).sort((a,b)=>a-b),B=.5+3*next(),eta=.02+1.4*next(),weights=E.map(x=>Math.exp(-B*x)),Z=weights.reduce((s,x)=>s+x,0),v=Array.from({length:n},()=>next()-.5),s=v.reduce((a,x)=>a+x*x,0);
 const Q=mat(n,(i,j)=>v[i]*v[j]/s),P=mat(n,(i,j)=>+(i===j)-Q[i][j]);
 const O=mat(n,()=>next()-.5);
 const filt=a=>Math.sqrt(a.flatMap((row,i)=>row.map((x,j)=>{const d=E[i]-E[j];return d>0&&d<=eta?x*x*weights[j]/Z:0})).reduce((s,x)=>s+x,0));
 const q=Q.reduce((a,row,i)=>a+row[i]*weights[i]/Z,0),T=times(P,times(O,P)),diff=sub(O,T);
 const correction=(1+Math.exp(B*eta/2))*hs(O)*Math.sqrt(q);
 check(filt(diff)<=correction+1e-12,"fixed Q frequency transport");
 check(Math.abs(filt(O)-filt(T))<=filt(diff)+1e-12,"direct-sum triangle");
 worst=Math.max(worst,filt(diff)/correction);
}
console.log(JSON.stringify({assertions,walks,sharpCount:pruned,matrixTrials:512,worst}));

