#!/usr/bin/env node
"use strict";
const assert=(c,m)=>{if(!c)throw Error(m)};
const near=(a,b,e,m)=>assert(Math.abs(a-b)<=e,m+": "+a+" vs "+b);
let seed=0x64223ad7;
const d=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const rand=()=>2*d()-1;
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
  a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
  a[0]*b[2]+a[2]*b[0]+a[3]*b[1]-a[1]*b[3],
  a[0]*b[3]+a[3]*b[0]+a[1]*b[2]-a[2]*b[1]];
const qinv=a=>[a[0],-a[1],-a[2],-a[3]];
const normalized=z=>{const n=Math.hypot(...z);return z.map(x=>x/n)};
const rnd=()=>normalized(Array.from({length:4},rand));
const rot=(t,v)=>[Math.cos(t),...v.map(x=>x*Math.sin(t))];
const sqsum=a=>a.flat().reduce((x,y)=>x+y*y,0);
let wilsonSigns=0;
for(let c=0;c<160;c++){
  // The same stars on three links need not be independent on the original path.
  const beta=2+3*d(), t=Array.from({length:4},()=>Math.PI*d()), angles=t.map(x=>normalized([rand(),rand(),rand()]).map(y=>y*x));
  const links=[[0,1,rnd(),rnd()],[0,2,rnd(),rnd()],[1,2,rnd(),rnd()],[2,3,rnd(),rnd()],[0,3,rnd(),rnd()]];
  const base=links.map(v=>qmul(v[2],v[3])[0]);
  const pairAvg=links.map(()=>0);
  let z=0;
  for(let mask=0;mask<16;mask++){
    const g=angles.map((v,i)=>rot(((mask>>i)&1?1:-1)*t[i],normalized(v)));
    const paths=links.map(([i,j,a,b])=>qmul(qmul(qmul(g[i],a),qinv(g[j])),b)[0]);
    paths.forEach((w,i)=>pairAvg[i]+=w/16);
    z+=Math.exp(beta*paths.reduce((a,x,i)=>a+x-base[i],0))/16;
  }
  links.forEach(([i,j],k)=>near(pairAvg[k],base[k]*Math.cos(t[i])*Math.cos(t[j]),4e-15,"independent end rotations"));
  const cost=links.reduce((s,[i,j])=>s+2-Math.cos(t[i])-Math.cos(t[j]),0);
  assert(z>=Math.exp(-beta*cost)*(1-1e-12),"pointwise Jensen with shared stars");
  wilsonSigns++
}
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,k)=>s+v*B[k][j],0)));
const trans=A=>A[0].map((_,j)=>A.map(row=>row[j]));
const diag=v=>v.map((x,i)=>v.map((_,j)=>i===j?x:0));
const tr=A=>A.reduce((x,row,i)=>x+row[i],0);
let hs=0;
for(let c=0;c<90;c++){
 const L=Array.from({length:5},()=>Array.from({length:4},rand)),Lstar=trans(L);
 const p=[1,c%2,0,1,0], q=[1,0,c%2,1],a=p.map(i=>i*d()),b=q.map(i=>i*d());
 const P=diag(p),Q=diag(q),S=diag(a),U=diag(b);
 const hard=tr(mul(mul(mul(P,L),Q),Lstar));
 const soft=tr(mul(mul(mul(S,L),U),Lstar));
 near(hard,sqsum(mul(mul(P,L),Q)),2e-14,"hard double-cut trace is squared norm");
 near(soft,sqsum(mul(mul(diag(a.map(Math.sqrt)),L),diag(b.map(Math.sqrt)))),2e-14,"soft double-cut trace is squared norm");
 assert(soft>=0&&soft<=hard+1e-14,"two-sided positive minorant");
 hs++;
}
const v=[Math.SQRT1_2,-Math.SQRT1_2,0], K13=[[2,1,1],[1,2,1],[1,1,2]];
const P13=v.map(x=>v.map(y=>x*y));
near(sqsum(mul(P13,K13).map((r,i)=>r.map((x,j)=>x-P13[i][j]))),0,1e-14,"three-state P commutes with a positive kinetic");
const root=K13.map((r,i)=>r.map((_,j)=>i===j?4/3:1/3)), f3=diag([0,0,1]);
const mark3=mul(mul(root,f3),root);
assert(sqsum(mark3)>0,"nontrivial nonnegative mark in three-state control");
near(sqsum(mul(mul(P13,mark3),P13)),0,1e-15,"unweighted positive discarded mass does not imply reflected-source floor");
near(tr(mul(mul(P13,K13),K13))/tr(mul(K13,K13)),1/18,1e-15,"unweighted exact positive mass");
const L=[[1,2],[0,1]], G=[[1,-2],[0,1]], P=diag([1,0]), Q=diag([0,1]);
assert(tr(mul(mul(mul(P,L),Q),trans(G)))===-4,"different halves do not define a positive compression");
const K=[[2,1],[1,2]], M=diag([1,0]), U=mul(K,M);
assert(U[0][0]+U[1][1]>0 && (U[0][0])*U[1][1]-((U[0][1]+U[1][0])/2)**2<0,"unpaired insertion not PSD");
let gauge=0;
for(const N of [3,4,6])for(let j=0;j<12;j++){
  const x=Array.from({length:N},rnd),flip=x.map((z,k)=>k===j%N?z.map(t=>-t):z), prod=w=>w.reduce(qmul,[1,0,0,0]);
  near(prod(x)[0],-prod(flip)[0],2e-14,"winding single center intersection");
  const [a,b,c,d]=[rnd(),rnd(),rnd(),rnd()];
  near(prod([a,b,qinv(c),qinv(d)])[0],prod([a.map(t=>-t),b,qinv(c.map(t=>-t)),qinv(d)])[0],2e-14,"local Wilson plaquette center invariance");
  gauge++
}
console.log(JSON.stringify({wilsonSigns,twoSidedHS:hs,centerParity:gauge,sourceBlindOrAsymmetricControls:3}));
