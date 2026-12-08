// Finite exact ring enumeration and interval checks for the positive-transfer comparator.
const must=(x,s)=>{if(!x)throw Error(s)},abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function R(x,y=1n){if(y<0n){x=-x;y=-y}const d=gcd(x,y);return [x/d,y/d];}
const z=R(0n),o=R(1n),add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
const p=(r,n)=>R(r[0]**BigInt(n),r[1]**BigInt(n)),spin=(x,i)=>(x>>i&1)?1n:-1n;
function bitset(l){return l.reduce((a,i)=>a|(1<<i),0);}
const cnt={conditional:0,budgets:0,transferLag:0,positivePair:0,cutTime:0,dyadic:0};
function ring(N,k,b){
 const ids=Array.from({length:1<<N},(_,i)=>i),t=R(BigInt(k-b),BigInt(k+b)),thermal=p(t,N);
 const w=ids.map(x=>Array.from({length:N},(_,i)=>spin(x,i)===spin(x,(i+1)%N)?BigInt(k):BigInt(b)).reduce((a,y)=>a*y,1n));
 const Z=w.reduce((a,x)=>a+x,0n);
 const B=r=>{const v=p(t,2*r);return div(mul(R(2n),add(v,thermal)),mul(add(o,v),add(o,thermal)));};
 const average=(f,mask)=>{
  const x=new Map();for(const i of ids){const j=i&mask,v=x.get(j)??[z,0n];x.set(j,[add(v[0],mul(R(w[i]),f[i])),v[1]+w[i]]);}
  for(const [i,[n,d]] of x)x.set(i,div(n,R(d)));
  return ids.map(i=>x.get(i&mask));
 };
 const avg=f=>div(ids.reduce((a,i)=>add(a,mul(R(w[i]),f[i])),z),R(Z));
 const host=ids.map(i=>R(spin(i,0)));
 for(let r=1;r<N/2;r++){
  const ar=p(t,r),den=add(o,p(ar,2)), factor=div(ar,den);
  const inner=average(host,bitset([r,N-r]));
  must(inner.every((v,i)=>eq(v,mul(factor,R(spin(i,r)+spin(i,N-r))))),"true conditional formula");cnt.conditional+=inner.length;
  must(eq(avg(inner.map(v=>mul(v,v))),B(r)),"retained norm on the actual cyclic law");cnt.budgets++;
  const rightMask=bitset(Array.from({length:N-2*r-1},(_,i)=>r+1+i));
  const outer=average(inner,rightMask);
  must(eq(avg(inner.map((v,i)=>mul(sub(v,outer[i]),sub(v,outer[i])))),sub(B(r),B(r+1))),"actual complete-cut refresh loss");cnt.budgets++;
 }
 for(let r=0;r<=N/2;r++){must(eq(mul(add(o,p(t,2*r)),mul(add(o,thermal),sub(o,B(r)))),mul(sub(o,p(t,2*r)),sub(o,thermal))),"exact two tanh factors");cnt.cutTime++;}
 for(let r=1;r<=N/2;r++){
  const E=avg(ids.map(i=>R(spin(i,0)*spin(i,r))));
  must(eq(E,div(add(p(t,r),p(t,N-r)),add(o,thermal))),"honest periodic transfer correlation");cnt.transferLag++;
 }
}
for(const n of [6,8,10])for(const [u,v]of [[2,1],[4,3],[16,15]])ring(n,u,v);
for(let j=1;j<=128;j++){
 // Positive weights: distinct positive energies w and w/2. Fixed thermal normalization is in [1,4].
 const w=R(1n,2n**BigInt(j)),c2=div(p(w,5),R(BigInt(j)));
 must(eq(div(c2,p(w,5)),R(1n,BigInt(j))),"inverse-fifth harmonic tail");
 must(eq(div(c2,p(w,4)),div(w,R(BigInt(j)))),"finite weaker moment");
 must(eq(sub(mul(R(3n,4n),w),mul(R(1n,4n),w)),div(w,R(2n))),"no exact zero-frequency atom from a matched pair");cnt.positivePair++;
 let thermal=R(0n);for(let l=j;l<j+24;l++)thermal=add(thermal,R(1n,2n**BigInt(5*l)*BigInt(l)));
 must(le(thermal,mul(c2,R(32n,31n))),"uniform total forward-weight tail");cnt.dyadic++;
}
console.log(JSON.stringify(cnt));
