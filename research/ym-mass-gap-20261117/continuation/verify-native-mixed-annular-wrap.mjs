import assert from 'node:assert/strict';

let exact = 0, numeric = 0;
const eq = (x,y) => { assert.equal(x,y); exact++; };
const ck = (x) => { assert.ok(x); numeric++; };
const near = (x,y,tol=2e-12) => ck(Math.abs(x-y) <= tol*Math.max(1,Math.abs(x),Math.abs(y)));
function choose(n,k) {
  if(k<0 || k>n) return 0n;
  let v=1n; for(let i=1;i<=k;i++) v=v*BigInt(n+1-i)/BigInt(i); return v;
}
function power(a,k){return a**BigInt(k);}
function mul(u,v){
  const z=Array(u.length+v.length-1).fill(0n);
  for(let i=0;i<u.length;i++) for(let j=0;j<v.length;j++) z[i+j]+=u[i]*v[j];
  return z;
}
function numer(p,a,b,d=p.length-1) {
  return p.reduce((s,z,j)=>s+z*power(a,j)*power(b,d-j),0n);
}
function filter(n,cut){
  const v=Array(n+1).fill(0n);
  for(let k=0;k<=cut;k++) for(let l=0;l<=n-k;l++)
    v[k+l]+=choose(n,k)*choose(n-k,l)*((-1n)**BigInt(l));
  return v;
}
const sumabs = p => p.reduce((s,x)=>s+(x<0n?-x:x),0n);
function majorityPoly(m) {
  const q=filter(m,(m-1)/2); q[0]=1n-q[0]; for(let i=1;i<=m;i++) q[i]=-q[i]; return q;
}
// Exact polynomial expansion vs direct homogeneous Bernstein evaluations.
for(let n=1;n<=21;n++) for(let cut=0;cut<n;cut++){
  const b=filter(n,cut);
  eq(sumabs(b) <= power(3n,n), true);
  for(let u=0;u<n-cut;u++){
    const at1=b.reduce((v,x,k)=>v+x*choose(k,u),0n);
    eq(at1,0n);
  }
  for(let den=2;den<=11;den++) for(let num=0;num<=den;num++){
    const x=BigInt(num), y=BigInt(den), base=BigInt(den-num);
    let fwd=0n,rev=0n;
    for(let k=0;k<=cut;k++){
      fwd+=choose(n,k)*power(x,k)*power(base,n-k);
      rev+=choose(n,k)*power(y,k)*power(-base,n-k);
    }
    eq(numer(b,x,y),fwd);
    eq(numer(b,y,x),rev);
  }
}
// Independent exact check of the native signed accounting. The state labels are
// finite rational surrogates only; this tests trace bookkeeping, not a Wilson model.
const a=[6n,4n,4n,3n,1n], momentum=[0,1,1,0,1];
const X=[[4n,-2n,1n,0n,3n],[-2n,3n,2n,1n,-4n],[1n,2n,3n,5n,0n],[0n,1n,5n,4n,-6n],[3n,-4n,0n,-6n,9n]];
const Y=[[8n,3n,2n,-1n,2n],[3n,-7n,5n,4n,1n],[2n,5n,1n,-2n,0n],[-1n,4n,-2n,8n,2n],[2n,1n,0n,2n,3n]];
const phase=(i,j,x)=>x*(momentum[i]-momentum[j])%2 ? -1n:1n;
for(let n=1;n<=9;n++) for(let cut=0;cut<n;cut++){
  const q=mul(filter(n,cut),majorityPoly(3)); // arbitrary signed monomial coefficients
  const k=q.length-1; eq(q.reduce((s,z)=>s+z,0n),0n);
  for(let M=k+3;M<=4*k+9;M++) for(const x of [0,1]){
    let trace=0n;
    for(let l=0;l<=k;l++) for(let i=0;i<a.length;i++) for(let j=0;j<a.length;j++)
      trace+=q[l]*power(a[i],M-2-l)*power(a[j],l)*X[i][j]*Y[j][i]*phase(i,j,x);
    let direct=0n;
    for(let i=0;i<a.length;i++) for(let j=i+1;j<a.length;j++) if(a[i]>a[j])
      direct+=X[i][j]*Y[j][i]*phase(i,j,x)*
        (power(a[i],M-2-k)*numer(q,a[j],a[i])+power(a[j],M-2-k)*numer(q,a[i],a[j]));
    eq(trace,direct);
  }
}
function fejer(n,r,l,u) {
  const lo=Math.acos(2*u-1), hi=Math.acos(2*l-1), t=Math.acos(2*r-1);
  let z=(hi-lo)/Math.PI;
  for(let k=1;k<n;k++) z+=2/Math.PI*(1-k/n)*(Math.sin(k*hi)-Math.sin(k*lo))/k*Math.cos(k*t);
  return z;
}
function upperTail(m,p) {
  let z=0; for(let j=(m+1)/2;j<=m;j++) z+=Number(choose(m,j))*p**j*(1-p)**(m-j);
  return z;
}
// Trigonometric formula independently checked by limits/range and the uniform
// Fejer-tail margin. Binomial amplification tested against its proved budget.
for(const [l,u] of [[.05,.29],[.29,.45],[.438,.474],[.67,.83]]){
  for(const h of [.008,.017,.027]) {
    let n=Math.ceil(4*Math.PI/h);
    for(let k=0;k<=160;k++) {
      const r=k/160, z=fejer(n,r,l,u);
      ck(z>=-2e-12 && z<=1+2e-12);
      if(r>=l+h && r<=u-h){ck(z>=.875-2e-12);ck(1-upperTail(17,z)<=Math.exp(-9*17/32)+2e-12);}
      if(r<=l-h || r>=u+h){ck(z<=.125+2e-12);ck(upperTail(17,z)<=Math.exp(-9*17/32)+2e-12);}
    }
  }
}
// Isolated fixed-endpoint wrap upper bound; checked via direct log calculus.
for(const b of [.25,.5,.75,.9]){
  const d=(1-b)/2, c=d*(16**(1/d)-1);
  const peakD=c/(c+d);
  const logCost=Math.log(8)+c*Math.log1p(-d/(c+d))+d*Math.log(d/(c+d));
  ck(peakD>0 && peakD<=1);
  ck(logCost <= -Math.log(2)+2e-12);
  near(d*Math.log(d/(c+d)),-Math.log(16));
}
console.log(JSON.stringify({exact,numeric}));
