// Exact separate checks: finite-group six-face geometry and gauge-compressed
// repeated trace contraction. They are algebraic fixtures, not Wilson samples.
function check(ok,msg){if(!ok)throw Error(msg);}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const e=perms[0], mul=(a,b)=>b.map(i=>a[i]), inv=a=>e.map(i=>a.indexOf(i));
const mov=a=>a.filter((x,i)=>x!==i).length;
const fold=a=>a.reduce(mul,e);
let rng=0x6f539777;
const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return perms[rng%6]};
let cube=0,nulls=0,malicious=0;
for(let t=0;t<4096;t++){
 const a=Array.from({length:4},random), b=Array.from({length:4},random),
       v=Array.from({length:4},random);
 for(let j=0;j<4;j++) for(const g of perms){
  const c=b.map((h,i)=>mul(mul(v[i],i===j?mul(g,h):h),inv(v[(i+1)%4])));
  const charge=mov(fold(a))+mov(fold(b))+a.reduce((s,h,i)=>s+mov(mul(h,inv(c[i]))),0);
  check(mov(g)<=6*charge,"twisted cube");
  if(!charge){check(mov(g)===0,"flat single defect");nulls++;}
  cube++;
 }
}
for(let j=0;j<4;j++)for(const g of perms){
 const faces=Array.from({length:4},(_,i)=>i===j?g:e);
 const charge=faces.reduce((p,x)=>p+mov(x),0);
 check(charge===mov(g),"flat base, single prescribed defect");
 if(!charge)nulls++;
 cube++;
}
for(const g of perms.slice(1)){
 const b=[g,e,e,inv(g)],v=[inv(g),e,e,e];
 const c=b.map((h,i)=>mul(mul(v[i],h),inv(v[(i+1)%4])));
 check(c.every(h=>mov(h)===0)&&mov(g)>0,"two twists may cancel on all faces");
 malicious++;
}
const I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
const mat=p=>I.map((_,i)=>I[p[i]]);
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
const transpose=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const product=(a,b)=>a.map(r=>b[0].map((_,i)=>r.reduce((s,v,j)=>s+v*b[j][i],0n)));
const abs=x=>x<0n?-x:x;
const P=add(I,mat(perms[2])); // Pi=P/2, swaps first two
const examples=[
 [[1n,2n,0n],[2n,0n,3n],[1n,-1n,2n]],
 [[3n,5n,-1n],[-2n,2n,1n],[0n,3n,4n]],
 [[0n,4n,2n],[1n,0n,3n],[-2n,1n,0n]],
];
let trace=0, overlap=0;
for (const raw of examples){
 const B=product(product(P,raw),P), Bt=transpose(B), G=product(B,Bt);
 check(JSON.stringify(product(P,B),(_,v)=>typeof v==="bigint"?Number(v):v)===
       JSON.stringify(B.map(r=>r.map(x=>Number(x*2n)))),"physical range");
 const Us=perms.map(p=>product(product(P,mat(p)),P));
 const all=Us.flatMap(u=>Us.map(v=>product(product(product(u,B),v),Bt)));
 for(const M of all){
   check(abs(tr(M))<=16n*tr(G),"one reflected pair");trace++;
   for(const N of all){check(abs(tr(product(M,N)))<=256n*tr(product(G,G)),"repeated pair");trace++;}
 }
 // At r=1 two seam endpoint deformations share one spatial slice.
 // Opposite half factors multiply them without dropping or duplicating an endpoint.
 const R1=[[2n,0n,0n],[0n,3n,0n],[0n,0n,5n]];
 const R2=[[7n,0n,0n],[0n,11n,0n],[0n,0n,13n]];
 const U=mat(perms[4]), W=mat(perms[3]), B0=product(R1,R2);
 const S1=product(product(R1,U),R1), S2=product(product(R2,W),R2);
 check(tr(product(S1,S2))===tr(product(product(product(U,B0),W),transpose(B0))),"r=1 endpoint factors");
 overlap++;
}
const result={cube,singleFlatCases:nulls,cancelledDoubleDefects:malicious,exactTraceComparisons:trace,r1EndpointFactors:overlap};
if(typeof console!=="undefined")console.log(JSON.stringify(result));
