// Independent algebra for the compact weak-limit slab generator.
// Real time-axis wedge check, exact rational hyperplane determinant,
// exact rational angular moments, and formal mixed cumulants.
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>y===0n?abs(x):gcd(y,x%y);
const q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];};
const add=([a,b],[c,d])=>q(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b];
const sub=(a,b)=>add(a,neg(b));
const mul=([a,b],[c,d])=>q(a*c,b*d);
const div=([a,b],[c,d])=>q(a*d,b*c);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const one=q(1),z=q(0),pow=(x,n)=>Array.from({length:n},()=>x).reduce(mul,one);
const ok=(x,s)=>{if(!x)throw Error(s)};
const check=(a,b,s)=>ok(eq(a,b),s+" got "+a+" expected "+b);
const fact=n=>Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
const C=(n,k)=>q(fact(n),fact(k)*fact(n-k));
const det=(x)=>{
 const a=x.map(r=>r.map(v=>v));let d=one;
 for(let j=0;j<a.length;j++){
  let p=j;
  while(p<a.length&&a[p][j][0]===0n)p++;
  if(p===a.length)return z;
  if(p!==j){[a[p],a[j]]=[a[j],a[p]];d=neg(d);}
  const v=a[j][j];d=mul(d,v);
  for(let i=j+1;i<a.length;i++){
    const h=div(a[i][j],v);
    for(let k=j+1;k<a.length;k++)a[i][k]=sub(a[i][k],mul(h,a[j][k]));
  }
 }
 return d;
};
let hyperplane=0,fourier=0,angular=0,wedge=0,mixed=0,finiteTilts=0,allDistinct=0;
for(let n=3;n<=14;n++){
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){
  const b=Array.from({length:n-1},(_,i)=>Math.cos((2*Math.PI/n)*(i+1)*(j-k))).reduce((s,v)=>s+v,0)/n;
  ok(Math.abs(b-(Number(j===k)-1/n))<1e-12,"all nonconstant temporal frequencies");fourier++;
 }
 for(let s=0;s<21;s++){
  const D=Array.from({length:n},(_,j)=>q(12+((j*j+13*s*j+5*s)%23),25));
  const m=n-1,c=div(D.reduce((a,x)=>add(a,div(one,x)),z),q(n));
  // Independent basis e_i-e_last of the zero-sum subspace.
  const gram=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>add(D[m],i===j?D[i]:z)));
  check(det(gram),mul(q(n),mul(D.reduce(mul,one),c)),"affine Gaussian determinant");
  // Independent affine constraint and minimized energy for unit normalized mean.
  const x=D.map(d=>div(one,mul(d,c)));
  check(x.reduce(add,z),q(n),"affine constraint");
  check(div(x.reduce((t,y,j)=>add(t,mul(D[j],mul(y,y))),z),q(n)),div(one,c),"affine energy");
  hyperplane+=3;
 }
}
const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
for(let s=0;s<64;s++){
 const u=[(2*s)%11-5,(3*s+1)%13-6,(5*s+2)%17-8,(7*s+1)%19-9].map(BigInt);
 const d=u.reduce((x,y)=>x+y*y,0n);if(d===0n)continue;
 // Compute the projection as sum over all four wedges of coordinate vectors.
 const A=pairs.map(([i,j])=>u.map((_,k)=>(j===k?u[i]:0n)-(i===k?u[j]:0n)));
 const P=A.slice(0,3).map(a=>A.slice(0,3).map(b=>q(a.reduce((sum,x,k)=>sum+x*b[k],0n),d)));
 let X=P,U=q(u[0]**2n,d);
 for(let k=1;k<=4;k++){
  check(X.reduce((t,a,i)=>add(t,a[i]),z),add(one,mul(q(2),pow(U,k))),"electric compression eigenvalues");
  X=X.map((row,i)=>row.map((_,j)=>X[i].reduce((t,v,k)=>add(t,mul(v,P[k][j])),z)));wedge++;
 }
}
const rising=(x,n)=>Array.from({length:n},(_,i)=>add(x,q(i))).reduce(mul,one);
const sphere=n=>div(rising(q(1,2),n),rising(q(2),n));
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let n=0;n<=8;n++){
 // Integrate angular powers first, independent of the polar determinant.
 const A=q(a,7),B=q(b,7);
 let x=z,y=z;
 for(let j=0;j<=n;j++){
  let uj=z;
  for(let i=0;i<=j;i++)uj=add(uj,mul(C(j,i),mul(pow(add(A,B),i),mul(pow(neg(B),j-i),sphere(i)))));
  x=add(x,mul(q(j+1),mul(pow(A,n-j),uj)));
  const p=div(rising(q(3,2),j),q(fact(j))),r=div(rising(q(3,2),n-j),q(fact(n-j)));
  y=add(y,mul(p,mul(r,mul(pow(A,j),pow(neg(B),n-j)))));
 }
 check(x,y,"angular hypergeometric form vs determinant");angular++;
}
const dim=5;
const P=fn=>Array.from({length:dim},(_,i)=>Array.from({length:dim},(_,j)=>fn(i,j)));
const pm=(a,b)=>P((i,j)=>{
 let r=z;
 for(let u=0;u<=i;u++)for(let v=0;v<=j;v++)r=add(r,mul(a[u][v],b[i-u][j-v]));
 return r;
});
const plog=x=>{
 let y=x, out=P(()=>z);
 for(let n=1;n<=8;n++){
  out=P((i,j)=>add(out[i][j],mul(q(n%2?1:-1,n),y[i][j])));
  y=pm(y,x);
 }
 return out;
};
const asL=(a,b)=>P((i,j)=>i>0&&j===0?a:j>0&&i===0?b:z);
for(let n=3;n<=25;n++)for(let u=1;u<n;u++)for(let v=1;u+v<=n;v++){
 const a=q(u,n),b=q(v,n),ab=mul(a,b);
 const x=plog(asL(a,b)),y=plog(P((i,j)=>i===1&&j===0?a:i===0&&j===1?b:z));
 const d=(i,j)=>mul(q(3,2),sub(x[i][j],y[i][j]));
 check(d(1,1),z,"pair contact");check(mul(q(2),d(2,1)),mul(q(-3),ab),"cubic mixed");
 check(mul(q(2),d(1,2)),mul(q(-3),ab),"cubic transpose");
 check(mul(q(4),d(2,2)),mul(q(-6),mul(ab,sub(one,add(a,b)))),"fourth derivative");mixed+=4;
}
const f1=plog(asL(q(1,4),q(1,4))),f2=plog(P((i,j)=>i+j===1?q(1,4):z));
check(mul(q(6),sub(f1[2][2],f2[2][2])),q(-3,16),"two quarter slabs");mixed++;
// Mixed derivatives in pairwise disjoint anchor-time supports.
// A square-free ring retains the all-distinct connected coefficient directly.
for(let n=2;n<=8;n++)for(let seed=0;seed<17;seed++){
 const w=Array.from({length:n},(_,i)=>q(1+((i+1)*(seed+3))%11,17+i));
 // Build the two analytic inputs by separate set-union and geometric-series operations.
 const N=1<<n,G=Array.from({length:N},()=>z),B=Array.from({length:N},()=>z);
 for(let i=0;i<n;i++){
  let v=Array.from({length:N},()=>z);v[1<<i]=w[i];B[1<<i]=w[i];
  let p=v;
  for(let j=1;j<=n;j++){
   for(let m=0;m<N;m++)G[m]=add(G[m],p[m]);
   p=sqm(p,v);
  }
 }
 function sqm(a,b){
  const r=Array.from({length:N},()=>z);
  for(let i=0;i<N;i++)if(a[i][0])for(let j=0;j<N;j++)if(b[j][0]&&!(i&j))r[i|j]=add(r[i|j],mul(a[i],b[j]));
  return r;
 }
 function ln(a){
  let x=a,t=z;
  for(let j=1;j<=n;j++){t=add(t,mul(q(j%2?1:-1,j),x[N-1]));x=sqm(x,a);}
  return t;
 }
 check(ln(G),ln(B),"all disjoint derivatives cancel");allDistinct++;
}
for(let a=1;a<=8;a++)for(let b=1;b<=9-a;b++)for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
 const A=a/10,B=b/10,s=i/20,t=j/20;
 const L=(s,t)=>1.5*(Math.log(1+A*s/(1-s)+B*t/(1-t))-Math.log(1+A*s+B*t));
 ok(Math.abs(L(s,t)-L(s,0)-L(0,t))<=6*A*B*Math.abs(s*t)*(Math.abs(s)+Math.abs(t))+1e-14,"finite tilt sanity");finiteTilts++;
}
console.log(JSON.stringify({hyperplane,fourier,wedge,angular,mixed,allDistinct,finiteTilts}));
