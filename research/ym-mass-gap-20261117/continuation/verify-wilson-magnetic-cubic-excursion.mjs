// Exact cubic structure, positive difference identity, and deterministic numerical smoke tests.
const midpoint=(fn,n=2048)=>{let s=0;for(let i=0;i<n;i++)s+=fn((i+.5)/n);return s/n;};
const J=(u,x)=>{const q=Math.exp(x);return q*u/(1+(q-1)*u);};
const R=(u,x)=>Math.exp(x/2)/(1+(Math.exp(x)-1)*u);
let checks=0;
const ok=b=>{if(!b)throw Error("math fixture at "+checks);++checks;};
for(const g of [.01,.03,.1,.2,.5,1,2])for(const h of [.01,.05,.2,.6,1,2])
  for(const a of [-1,-.4,0,.6,1])for(const b of [-1,-.3,0,.5,1]){
    const f=midpoint(u=>R(u,g*a)*((J(u,h*a)-.5)*(J(u,h*b)-.5)-1/12));
    const bd=Math.exp(g/2)*(g*g/12+g*h/8+3*h*h/16);
    ok(Math.abs(f)<=bd+1e-7);
  }
const gapped=[0,.5,1.5,2,4], collapsing=[0,.001,.002,.75,3];
const m=[[.3,.2,-.1,.8,.42],[.2,.5,.19,-.4,.1],[-.1,.19,.27,.31,.6],[.8,-.4,.31,.02,.4],[.42,.1,.6,.4,.22]];
for(const E of [gapped,collapsing])for(const N of [4,6,10,30])for(let k=1;k<N;k++)
  for(const a of [.05,.2,1])for(const h of [.01,.3,1.1]){
    const lam=E.map(e=>Math.exp(-a*e)), Z=lam.reduce((s,l)=>s+l**N,0);
    let D1=0,D2=0,T=0;
    for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){
      const v=m[j][i]**2/Z;
      D1+=(lam[i]**N-lam[i]**(N-k)*lam[j]**k)*v;
      if(j>i) D2+=(lam[i]**k-lam[j]**k)*(lam[i]**(N-k)-lam[j]**(N-k))*v;
      if(Math.abs(E[i]-E[j])>h)T+=lam[i]**N*v;
    }
    const den=-Math.expm1(-k*a*h)*(-Math.expm1(-(N-k)*a*h));
    ok(Math.abs(D1-D2)<1e-13 && D2>=0);
    ok(T<=2*D2/den+1e-13);
  }
// Exact partner windows: every i→j in the target lies in a same/next-bin
// region, and each exit index is counted by no more than two bins.
for(const E of [gapped,collapsing])for(const d of [.001,.27,.51,1])for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
    if(E[j]-E[i]<=d-1e-14)ok(Math.floor(E[j]/d)-Math.floor(E[i]/d)<=1);
}
console.log(checks+" scalar-curvature, original-period tail, and edge-window assertions passed");
