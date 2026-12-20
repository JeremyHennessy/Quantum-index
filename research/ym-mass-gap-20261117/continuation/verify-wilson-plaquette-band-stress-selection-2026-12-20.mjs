// Check even-torus center transformation and exact rational leading source algebra.
let n=0;const ok=x=>{if(!x)throw Error("check "+n);n++};
const mk=(a,b=1n)=>b<0n?[-a,-b]:[a,b];
const add=(a,b)=>mk(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>mk(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mk(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
const gt=(a,b)=>a[0]*b[1]>b[0]*a[1];
const one=mk(1n), two=mk(2n);
for(const L of [[6,6,6],[6,8,10],[12,14,8],[20,10,12]]){
 const epsilon=(x,i)=>((x.slice(0,i).reduce((a,b)=>a+b,0))%2)?-1:1;
 for(let a=0;a<L[0];a++)for(let b=0;b<L[1];b++)for(let c=0;c<L[2];c++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const x=[a,b,c],y=x.slice(),z=x.slice();y[i]=(y[i]+1)%L[i];z[j]=(z[j]+1)%L[j];
  ok(epsilon(x,i)*epsilon(y,j)*epsilon(z,i)*epsilon(x,j)===-1);
 }
}
for(let d=3n;d<=30n;d++)for(let a=1n;a<d;a++)for(let j=1n;j<=12n;j++){
 const l=mk(a,d), betaLp=mk(j,31n);
 const mid=div(add(one,l),two),v1=div(mid,sub(one,l));
 const direct=add(mid,div(betaLp,two));
 const basis=mul(betaLp,v1);
 const scalar=add(mid,div(betaLp,sub(one,l)));
 ok(eq(add(direct,basis),scalar));ok(gt(scalar,mid));
 // For arbitrary chosen band diagonal/hop and their beta derivatives,
 // matching the single adjacency coefficient leaves a scalar through s^2.
 const d0=mk(4n*j,17n), h=mk(a,12n), d1=mk(3n,7n), h1=mk(a+j,39n);
 const dh=add(mul(two,h),h1), dd=add(mul(two,d0),d1);
 const fit=div(dh,h);
 for(const mu of [mk(-4n),mk(0n),mk(12n),mk(7n,3n)]){
  const t=add(d0,mul(h,mu)),derivative=add(dd,mul(dh,mu));
  ok(eq(sub(derivative,mul(fit,t)),sub(dd,mul(fit,d0))));
 }
}
console.log(JSON.stringify({checks:n}));
