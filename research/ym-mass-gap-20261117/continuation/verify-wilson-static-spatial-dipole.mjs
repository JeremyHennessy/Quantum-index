// Signed static difference identity on a positive two-branch transfer kernel.
const ok=(x,m)=>{if(!x)throw Error(m)};
const bin=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r*=((n-i+1)/i);return Math.round(r)};
let identities=0,powers=0,plateaus=0;
for(const m of [1,2,3,4,5])for(const h of [1,2,4])for(const N of [24,48,85,128])for(const r of [8,14,20,25,40,60]){
 if(!(m*h<r&&r<N-m*h))continue;
 const p=Array.from({length:m+1},(_,j)=>bin(m,j)*(-1)**j);
 const df=f=>p.reduce((a,c,i)=>a+c*p.reduce((b,d,j)=>b+d*f(r+(j-i)*h),0),0);
 ok(Math.abs(df(()=>1))<1e-12,"exact plateau cancellation");plateaus++;
 for(const w of [0,.0001,.02,.3,.7,1]){
  const d=Math.min(r,N-r)-m*h,val=df(x=>Math.exp(-w*x)+Math.exp(-w*(N-x)));
  const rhs=(-1)**m*(Math.exp(-w*(r-m*h))+Math.exp(-w*(N-r-m*h)))*(-Math.expm1(-w*h))**(2*m);
  ok(Math.abs(val-rhs)<3e-11,"periodic spectral sign");identities++;
  ok(Math.abs(rhs)<=2*(2*m/Math.E)**(2*m)*(h/d)**(2*m)+1e-12,"distance power");powers++;
 }
}
console.log(JSON.stringify({signedPeriodicIdentities:identities,spatialDerivativeBounds:powers,plateauCancellations:plateaus}));
