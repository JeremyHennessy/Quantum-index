// Exact rational consistency checks; run with node.
let n=0;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const ad=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), ng=a=>q(-a[0],a[1]), su=(a,b)=>ad(a,ng(b)), mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]), di=(a,b)=>q(a[0]*b[1],a[1]*b[0]), pow=(a,k)=>k<0?pow(di(q(1),a),-k):q(a[0]**BigInt(k),a[1]**BigInt(k));
const sum=x=>x.reduce(ad,q(0)), lt=(a,b)=>a[0]*b[1]<b[0]*a[1], eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], T=(x,m)=>{if(!x)throw Error(m);n++};
const u=[1,1,1,1], g=[1,1,-1,-1], f=[1,-1,1,-1], k=[1,-1,-1,1];
for(let j=3;j<=36;j++) {
 const l=q(1,1n<<BigInt(j)), e=mu(q(2),l), d=ad(q(1),l), t=di(pow(l,3),q(32)), den=ad(q(1),pow(t,2)), s=di(mu(q(2),t),den), c=di(su(q(1),pow(t,2)),den);
 T(eq(ad(pow(s,2),pow(c,2)),q(1)),"rotation");
 const G=g.map((v,i)=>ad(mu(c,q(v)),mu(s,q(f[i])))), F=f.map((v,i)=>su(mu(c,q(v)),mu(s,q(g[i]))));
 const entry=(i,h,rot)=>di(sum([mu(l,mu(rot?G[i]:q(g[i]),rot?G[h]:q(g[h]))),mu(rot?F[i]:q(f[i]),rot?F[h]:q(f[h])),q(k[i]*k[h])]),q(4));
 for(let rot of [false,true]) for(let i=0;i<4;i++){
  const row=u.map((_,h)=>entry(i,h,rot));
  T(eq(sum(row),q(0)),"stationary");
  T(lt(row[i],q(1)),"diagonal supports native lazy transfer");
  for(let h=0;h<4;h++)if(h!==i)T(lt(row[h],q(0)),"positive Markov off diagonal");
 }
 const proj=di(sum(G.map((v,i)=>mu(v,q(f[i])))),q(4));T(eq(proj,s),"source unchanged");
 for(let m=1;m<=7;m++){
   const res=mu(s,sum(Array.from({length:m},(_,i)=>mu(pow(e,i),mu(su(d,e),pow(d,-i-1))))));
   T(eq(ad(res,mu(s,pow(di(e,d),m))),s),"telescope");
   T(lt(q(0),res)&&lt(res,s),"no accidental annihilation");
 }
 T(lt(q(0),s)&&lt(s,pow(e,3)),"gapless source soft order");
 const ratio=di(pow(s,2),pow(e,5));T(lt(ratio,l),"inverse fifth majorized by geometric tail");
}
// Direct rational matrix replay of a different positive transfer; not relying on the rotation fixture.
const I=N=>Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>q(i===j?1:0)));
const mv=(M,v)=>M.map(r=>sum(r.map((a,j)=>mu(a,v[j]))));
const vadd=(a,b)=>a.map((x,i)=>ad(x,b[i])), vsub=(a,b)=>a.map((x,i)=>su(x,b[i]));
for(let N=3;N<=13;N++){
 const U=I(N);
 for(let z=1;z<=30;z++){
  const w=Array.from({length:N},(_,i)=>q(((i+2)*z)%19-9));
  const A=U.map((r,i)=>r.map((a,j)=>mu(a,q(i+2))));
  const L=U.map((r,i)=>r.map((a,j)=>i===j?q(2,3):((i+1)%N===j||(j+1)%N===i)?q(-1,3):q(0)));
  T(L.every(r=>eq(sum(r),q(0))),"ring sum");
  const v=Array.from({length:3},(_,j)=>w.map((x,i)=>di(x,pow(A[i][i],j+1))));
  const d=v.map(x=>vsub(mv(A,x),mv(L,x)));
  const r=vadd(vadd(d[0],mv(L,d[1])),mv(L,mv(L,d[2])));
  const p=mv(L,mv(L,mv(L,v[2])));
  T(vadd(r,p).every((x,i)=>eq(x,w[i])),"ring polynomial vector identity");
 }
}
console.log(JSON.stringify({assertions:n,distinctBlockScales:34,ringVectors:330}));
