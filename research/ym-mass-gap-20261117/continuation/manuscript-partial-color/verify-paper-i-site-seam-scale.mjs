// Site split: exact ordered face arithmetic and independent cyclic operator checks.
// Run: node verify-paper-i-site-seam-scale.mjs
const ok=(p,m)=>{if(!p)throw Error(m);};
// Quaternion units represented by signed basis coordinate 1=1, 2=i, 3=j, 4=k.
const table=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
const qmul=(x,y)=>Math.sign(x)*Math.sign(y)*table[Math.abs(x)-1][Math.abs(y)-1];
const inv=x=>Math.abs(x)===1?x:-x, re=x=>Math.abs(x)===1?Math.sign(x):0;
const prod=(a)=>a.reduce(qmul,1);
const units=[1,-1,2,-2,3,-3,4,-4];
let squares=0, signCases=0, signTerms=0, capChecks=0, cancellations=0;
for(let seed=0;seed<29;seed++)for(let mask=0;mask<256;mask++){
 const a=Array.from({length:4},(_,i)=>units[(seed*(i+1)+i*i+Math.floor(seed/(i+1)))%8]);
 const g=Array.from({length:4},(_,i)=>units[(3*seed*(i+2)+5*i+Math.floor(seed/3))%8]);
 const left=Array.from({length:4},(_,i)=>!!(mask&(1<<i))),right=Array.from({length:4},(_,i)=>!!(mask&(1<<(4+i))));
 const k=Array.from({length:4},(_,i)=>Number(left[i])-Number(right[(i+3)%4]));
 const active=k.map((x,i)=>x?i:-1).filter(x=>x>=0);
 function path(u){return a.map((edge,i)=>qmul(qmul(left[i]?u[i]:1,edge),right[i]?inv(u[(i+1)%4]):1));}
 function reduced(u){return qmul(qmul(qmul(qmul(qmul(qmul(qmul(k[0]===1?u[0]:k[0]===-1?inv(u[0]):1,a[0]),k[1]===1?u[1]:k[1]===-1?inv(u[1]):1),a[1]),k[2]===1?u[2]:k[2]===-1?inv(u[2]):1),a[2]),k[3]===1?u[3]:k[3]===-1?inv(u[3]):1),a[3]);}
 const raw=prod(a), rot=prod(path(g));
 ok(re(rot)===re(reduced(g)),"wrong adjacent-site cancellation");
 squares++;
 if(left.some((x,i)=>x&&right[(i+3)%4]))cancellations++;
 if(active.length===1){
   const idx=active[0], lhs=2*(1-re(g[idx]));
   ok(lhs===2*(1-re(qmul(reduced(g),inv(raw)))),"spatial witness twist chord");
   ok(lhs<=4*((1-re(raw))+(1-re(rot))),"split witness cost");
   // For epsilon=1/8, removed weight is (h_-+h_+)/16;
   // its proposed guaranteed part is ell(g)^2/64.
   ok(4*((1-re(raw))+(1-re(rot)))>=lhs,"weakening exponent");
   capChecks++;
 }
 let acc=0;
 for(let j=0;j<(1<<active.length);j++){
   const gs=g.slice();for(let k=0;k<active.length;k++)if(j&(1<<k))gs[active[k]]=inv(gs[active[k]]);
   acc+=re(prod(path(gs)));signTerms++;
 }
 const reps=1<<active.length;
 const explicit=active.reduce((w,i)=>w*re(g[i]),re(raw))*reps;
 ok(acc===explicit,"independent inverse means not in actual factor order");
 const bound=active.reduce((v,i)=>v+1-re(g[i]),0);
 ok(reps*re(raw)-acc<=reps*bound,"site lower sign cost");
 signCases++;
}
const mm=(x,y)=>[x[0]*y[0]+x[1]*y[2],x[0]*y[1]+x[1]*y[3],x[2]*y[0]+x[3]*y[2],x[2]*y[1]+x[3]*y[3]];
const tr=x=>x[0]+x[3], tp=x=>[x[0],x[2],x[1],x[3]];
const det=x=>x[0]*x[3]-x[1]*x[2];
const powers=(x,m)=>Array.from({length:m}).reduce(a=>mm(a,x),I);
const I=[1n,0n,0n,1n], P=[1n,0n,0n,0n], Q=[0n,0n,0n,1n];
const masks=[P,Q,I], rots=[I,[0n,1n,-1n,0n],[0n,-1n,1n,0n],[-1n,0n,0n,1n]];
let wraps=0, saturation=0, regroups=0, costs=0, coordinateDiff=0;
for(let i=1n;i<=7n;i++)for(let j=1n;j<=5n;j++){
  const B=[i+1n,0n,0n,j+2n],M=[2n*i+1n,1n,1n,3n*j+1n],R=mm(B,M),T=mm(tp(R),R),A=mm(R,tp(R));
  ok(det(M)>0n&&det(T)>0n,"positive fixture");
  for(let n=1;n<=5;n++){
    ok(tr(powers(T,n))===tr(powers(A,n)),"unmarked clock mismatch");wraps++;
    const d=tr(mm(P,powers(T,n)))-tr(mm(P,powers(A,n)));
    if(d!==0n)coordinateDiff++;
    // Monotonicity only after replacing an entire homogeneous (positive) block.
    for(const p of [P,Q]){
      const X=mm(mm(R,p),tp(R));
      ok(tr(powers(X,n))<=tr(powers(A,n)),"homogeneous saturation order");saturation++;
    }
  }
  for(const p of masks)for(const q of masks)for(const b of masks){
    const actual=tr(mm(mm(mm(mm(mm(p,T),q),T),b),T));
    const siteK=x=>mm(mm(R,x),tp(R));
    const regroup=tr(mm(mm(siteK(p),siteK(q)),siteK(b)));
    ok(actual===regroup,"full chronological site regroup");regroups++;
  }
  for(const p of rots)for(const q of rots)for(const b of rots){
    const cyc=tr(mm(mm(mm(mm(mm(p,T),q),T),b),T));
    ok((cyc>=0n?cyc:-cyc)<=tr(powers(T,3)),"contractive twisted reference");
    costs++;
  }
}
ok(coordinateDiff>0,"distinct finite-spacing site/midpoint comparison");
let stars=0,coherentCancels=0;
for(let subset=1;subset<63;subset++){
  const included=i=>!!(subset&(1<<i));
  let witness=false;
  for(let v=0;v<6;v++)for(let w=0;w<6;w++)
    if(Math.floor(v/2)!==Math.floor(w/2)&&included(v)!==included(w))witness=true;
  ok(witness,"proper star has no nonparallel crossing spatial pair");stars++;
}
for(const g of units.slice(1)){
 const twistedConnectedEdge=qmul(qmul(g,1),inv(g));
 ok(twistedConnectedEdge===1&&(1-re(g))>0,"overlapping site twists can cancel their entire cost");coherentCancels++;
}
const B0=[2n,0n,0n,1n],M0=[3n,1n,1n,2n], R0=mm(B0,M0);
const site=mm(tp(R0),R0),mid=mm(R0,tp(R0));
ok(tr(site)===45n&&tr(mid)===45n&&tr(mm(P,site))===37n&&tr(mm(P,mid))===40n,"exact site/midpoint rational witness");
console.log(JSON.stringify({squares,signCases,signTerms,capChecks,cancellations,wraps,saturation,regroups,costs,coordinateDiff,stars,coherentCancels}));
