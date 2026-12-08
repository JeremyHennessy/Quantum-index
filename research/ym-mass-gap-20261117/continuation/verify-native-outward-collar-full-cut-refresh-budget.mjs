// Exact finite periodic transfer control of the two-cut exterior martingale.
const check=(v,tag)=>{if(!v)throw Error(tag)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const t=a%b;a=b;b=t;}return a;}
function R(a,b=1n){if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const z=R(0n);
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const sq=a=>mul(a,a);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
const round=(a,n)=>((a%n)+n)%n;
let checks={towers:0,markov_projections:0,losses:0,gram:0,collar_averages:0,balance:0,unequal:0,remote:0,hidden:0,gapped_product:0,splits:0};
const spin=(i,t)=>(i>>t)&1;
const ss=(i,t)=>spin(i,t)?1n:-1n;
function total(X,p,w){let r=z;for(let i=0;i<X.length;i++)r=add(r,mul(X[i],mul(p[i],R(w[i]))));return r;}
function tables(q){return Array.from({length:q},(_,j)=>j);}
const mask=inds=>inds.reduce((m,j)=>m|(1<<j),0);
function cond(f,k,w){
 const v=new Map();
 for(let i=0;i<w.length;i++){
  const a=i&k,p=v.get(a)||[z,0n];v.set(a,[add(p[0],mul(f[i],R(w[i]))),p[1]+w[i]]);
 }
 for(const[a,p]of v)v.set(a,p[1]===0n?z:mul(p[0],R(1n,p[1])));
 return w.map((_,i)=>v.get(i&k));
}
const same=(f,g)=>f.every((x,i)=>eq(x,g[i]));
function setArc(l,r,N){const I=[];for(let t=l;t<=r;t++)I.push(round(t,N));return I;}
function fixture(N,want) {
 const n=N/2, J=Math.floor((n-2)/2), wave=tables(1<<N);
 const w=wave.map(i=>tables(N).reduce((u,t)=>u*(spin(i,t)===spin(i,(t+1)%N)?BigInt(want):1n),1n));
 const Z=w.reduce((x,y)=>x+y,0n), norm=(f,g=f)=>mul(total(f,g,w),R(1n,Z));
 const F0=wave.map(i=>R(ss(i,1)+3n*ss(i,2)*ss(i,3)));
 const F1=wave.map(i=>R(2n*ss(i,1)-ss(i,n-1)+ss(i,2)*ss(i,n-1)));
 const Fn=[F0,F1,F0.map((x,i)=>sub(x,F1[i]))];
 const bounds=tables(J+1).map(j=>({B:mask([round(-j,N),n+j]),E:mask(setArc(n+j,N-j,N)),R:mask(setArc(n+j+1,N-j-1,N)),L:mask(setArc(-j+1,n+j-1,N))}));
 const all=Fn.map(f=>bounds.map(o=>cond(f,o.B,w)));
 
  function calc(hs){return hs.map((h,j)=>{const o=bounds[j],k=cond(h,o.R,w),r=h.map((v,i)=>sub(v,k[i]));return {k,r,loss:norm(r),size:norm(h)};});}

 const dat=all.map(calc);
 const G=wave.map(i=>R(ss(i,n+J)+2n*ss(i,round(-J,N))));
 for(const [fIndex,hs]of all.entries()){
  const f=Fn[fIndex],ds=dat[fIndex];
  for(let j=0;j<=J;j++){
   const o=bounds[j],h=hs[j];
   check(same(h,cond(f,o.E,w)),'projection on full exterior exactly shell function');checks.markov_projections++;
   check(eq(norm(h,G),norm(f,G)),'retained remote covariance exact');checks.remote++;
   const L=cond(h,o.L,w);
   const DL=norm(h.map((x,i)=>sub(x,L[i])));
   if(j===0){check(eq(DL,ds[j].loss),'antipodal reflection comparison');checks.balance++;}
   else if(!eq(DL,ds[j].loss))checks.unequal++;
  }
  for(let q=1;q<=J;q++){
   let sum=z;
   for(let j=0;j+q<=J;j++){
    const a=hs[j],b=hs[j+q];
    check((bounds[j+q].E&bounds[j].R)===bounds[j+q].E,'strict outside contains enlarged retained field');
    check(same(cond(a,bounds[j+q].E,w),b),'exact tower');
    check(eq(norm(a.map((x,i)=>sub(x,b[i]))),sub(ds[j].size,ds[j+q].size)),'Pythagoras');checks.towers++;
    check(le(ds[j].loss,sub(ds[j].size,ds[j+q].size)),'complete cut refresh bounded by window debit');checks.losses++;
    const rem=ds[j].k.map((x,i)=>sub(x,b[i]));
    check(eq(norm(ds[j].r,rem),z)&&eq(add(ds[j].loss,norm(rem)),sub(ds[j].size,ds[j+q].size)),'exact exterior loss split');checks.splits++;
    sum=add(sum,ds[j].loss);
   }
   check(le(sum,mul(R(BigInt(q)),ds[0].size)),'whole-collar normalized amplitude budget');checks.collar_averages++;
  }
 }
 // Verify the full simultaneous 2x2 signed Gram inequality including off diagonal.
 const [f,g]=all,[u,v]=dat;
 let cross=z,suf=z,sug=z;
 for(let j=0;j<J;j++){
  cross=add(cross,norm(u[j].r,v[j].r));
  suf=add(suf,u[j].loss);sug=add(sug,v[j].loss);
 }
 const a=sub(u[0].size,suf),b=sub(v[0].size,sug),c=sub(norm(f[0],g[0]),cross);
 check(le(z,a)&&le(z,b)&&le(sq(c),mul(a,b)),'whole signed Gram PSD');checks.gram++;
 const L=cond(all[0][1],bounds[1].L,w), kR=dat[0][1].loss,kL=norm(all[0][1].map((x,i)=>sub(x,L[i])));
 console.log({N,coupling:want,relative_imbalance_example:[kR.map(String),kL.map(String)]});
}
for(const N of [10,12])for(const w of [2,3,5])fixture(N,w);
check(checks.unequal>0,'the unequal claims have a counterexample');
const hidden=[R(-1n),R(1n)], hw=[1n,1n];
check(same(cond(hidden,1,hw),hidden)&&eq(mul(total(hidden,hidden,hw),R(1n,2n)),R(1n)),'perfect neutral transmission zero ambient refresh loss');checks.hidden++;
// If every independent spin thermal trace is 5/4 with a nonzero one-spin gap,
// the extensive heat trace can grow without changing any of the probability algebra.
for(const m of [1,2,8,32,128]){
 check(le(R(1n),R(5n**BigInt(m),4n**BigInt(m))),'extensive nontrivial heat trace');checks.gapped_product++;
}
console.log(JSON.stringify(checks));

function forcedControl(M){
 const N=12, powerful=new Set([1,4,7,10]), wave=tables(1<<N);
 const w=wave.map(i=>tables(N).reduce((v,t)=>{const e=spin(i,t)===spin(i,(t+1)%N);
   if(powerful.has(t))return v*(M!==null?(e?M:1n):(e?1n:0n));
   return v*(e?2n:1n);
 },1n));
 const Z=w.reduce((a,b)=>a+b,0n), F=wave.map(i=>R(ss(i,5))), B=mask([11,7]), LR=[mask([0,1,2,3,4,5,6]),mask([8,9,10])];
 const h=cond(F,B,w);
 const losses=LR.map(k=>{const p=cond(h,k,w),r=h.map((x,i)=>sub(x,p[i]));return mul(total(r,r,w),R(1n,Z));});
 if(M===null){check(eq(losses[1],z)&&!eq(losses[0],z),'right-zero left-positive under exact enforced edges');}
 return losses;
}
const forced=[4n,100n,null].map(x=>forcedControl(x));
console.log({asymmetric_left_right:forced.map(u=>u.map(v=>v.map(String)))});

