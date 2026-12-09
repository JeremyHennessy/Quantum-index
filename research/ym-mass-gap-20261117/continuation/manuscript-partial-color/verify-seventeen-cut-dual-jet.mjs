import assert from "node:assert/strict";

const points = [[1n,-1n,0n],[1n,0n,-1n],[1n,0n,0n],[0n,1n,-1n],[0n,1n,0n]];
const forms = [[1n,0n,0n],[0n,0n,1n],[1n,1n,1n]];
const dot = (x,y)=>x.reduce((s,a,i)=>s+a*y[i],0n);
const ps = (p,k)=>p**BigInt(k);
const fact = n=>Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((x,y)=>x*y,1n);
const bin = (n,k)=>k<0||k>n?0n:fact(n)/(fact(k)*fact(n-k));
let pointJets=0, directions=0, inverseJets=0, budgets=0;
for(const p of points) assert(forms.some(v=>dot(v,p)===0n));
assert.deepEqual(forms.map(v=>dot(v,[0n,0n,1n])),[0n,1n,1n]);
assert.equal(dot([0n,1n,0n],[0n,0n,1n]),0n); // excluded endpoint 1
// Independently translate the product at the five points along several
// integer directions. All coefficients of order below rho must vanish.
const mul=(a,b,k)=>{
 const v=Array(k+1).fill(0n);
 for(let i=0;i<a.length&&i<=k;i++)for(let j=0;j<b.length&&i+j<=k;j++)v[i+j]+=a[i]*b[j];
 return v;
};
for(let rho=1;rho<=14;rho++)for(const p of points)for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)for(let w=-1;w<=1;w++){
 const delta=[BigInt(u),BigInt(v),BigInt(w)];
 const poly=forms.map(L=>Array.from({length:rho},(_,i)=>bin(rho,i)*ps(dot(L,p),rho-i)*ps(dot(L,delta),i)))
    .reduce((x,y)=>mul(x,y,rho-1),[1n]);
 assert(poly.every(x=>x===0n));
 pointJets++;
}
// Direct directional derivative of a monomial at y compared with the
// weighted dual multiplication. The implicit affine vertex 5 direction
// is minus the simultaneous shift of all three coordinates.
for(let i=0;i<=7;i++)for(let j=0;j<=7;j++)for(let k=0;k<=7;k++)
 for(let rho=1;rho<=4;rho++)for(const dir of [[1n,0n,0n],[0n,0n,1n],[-1n,-1n,-1n]]){
  const y=[2n,3n,5n], alpha=[i,j,k];
  const expansion=alpha.map((n,h)=>Array.from({length:rho+1},(_,r)=>
    r>n?0n:bin(n,r)*ps(y[h],n-r)*ps(dir[h],r)));
  const direct=expansion.reduce((a,b)=>mul(a,b,rho),[1n])[rho]*fact(rho);
  let dual=0n;
  for(let a=0;a<=rho;a++)for(let b=0;b<=rho-a;b++){
   const ex=[a,b,rho-a-b];
   if(ex.some((r,h)=>r>alpha[h]))continue;
   dual+=fact(rho)/ex.reduce((z,r)=>z*fact(r),1n)*
     ex.reduce((z,r,h)=>z*ps(dir[h],r)*fact(alpha[h])/fact(alpha[h]-r)*ps(y[h],alpha[h]-r),1n);
  }
  assert.equal(direct,dual);
  directions++;
 }
// In the c=1 chart, the non-a factors are the unit (1+a+b)^rho.
// Negative-binomial inverse uses exact integers prior to homogenizing.
for(let rho=1;rho<=22;rho++)for(let k=0;k<=36;k++){
 const direct=Array.from({length:k+1},(_,i)=>bin(rho,i));
 const inv=Array.from({length:k+1},(_,i)=>ps(-1n,i)*bin(rho+i-1,i));
 const identity=mul(direct,inv,k);
 assert.equal(identity[0],1n);
 assert(identity.slice(1).every(x=>x===0n));
 inverseJets+=k+1;
}
for(let q=10;q<=2000;q+=10){
 const m=20*q,h=q/10,n=32*m,p=28*m,R=2*m+q+2*h,L=19*m+q-h;
 for(const r of [0,1,m-1,m,m+1,R-1,R]){
  const d=n+r,rho=d-p+1,K=n-p+r;
  assert.equal(rho,K+1);
  assert(L>=2*rho);
  assert.equal((d-3*rho)-(d-L-rho),L-2*rho);
  assert(21*m+2*q+2*h<p);
  assert(2*m+3*h<p-L);
  budgets++;
 }
}
const pairs=new Set(["01","04","05","14","15","45","23","02","03","24","34","25","35"]);
assert.equal(pairs.size,13); assert(!pairs.has("12")&&!pairs.has("13"));
console.log(JSON.stringify({pointJets,directions,inverseJets,budgets,pairs:pairs.size,triples:4}));
