// Independent finite checks for the signed Wilson bridge variation.
// Run: node verify-wilson-bridge-matched-signed-scale.mjs
const pi=Math.PI;
const mat=(n,m,f)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>f(i,j)));
const eye=n=>mat(n,n,(i,j)=>+(i===j));
const tr=a=>mat(a[0].length,a.length,(i,j)=>a[j][i]);
const add=(a,b,v=1)=>mat(a.length,a[0].length,(i,j)=>a[i][j]+v*b[i][j]);
const mul=(a,b)=>mat(a.length,b[0].length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0));
const sc=(a,v)=>a.map(r=>r.map(x=>x*v));
const diag=v=>mat(v.length,v.length,(i,j)=>i===j?v[i]:0);
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
const col=(u,i)=>u.map(r=>r[i]);
function eq(x,y,t,msg){
 if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x-y)>t*(1+Math.abs(x)+Math.abs(y))) throw Error(msg+': '+x+', '+y);
}
function eig(a){
 const n=a.length;let b=a.map(r=>r.slice()),u=eye(n);
 for(let h=0;h<1000;h++){
   let i=0,j=0,max=0;
   for(let r=0;r<n;r++)for(let q=r+1;q<n;q++)if(Math.abs(b[r][q])>max){max=Math.abs(b[r][q]);i=r;j=q}
   if(max<1e-14)break;
   const t=.5*Math.atan2(2*b[i][j],b[i][i]-b[j][j]),c=Math.cos(t),s=Math.sin(t),R=eye(n);
   R[i][i]=R[j][j]=c;R[j][i]=s;R[i][j]=-s;
   b=mul(tr(R),mul(b,R));u=mul(u,R);
 }
 const idx=b.map((r,i)=>i).sort((x,y)=>b[y][y]-b[x][x]);
 return {v:idx.map(i=>b[i][i]),u:u.map(r=>idx.map(i=>r[i]))};
}
function I(k,b){
 let t=1;for(let j=1;j<=k;j++)t*=b/(2*j);
 let sum=t;for(let l=1;l<300;l++){t*=b*b/(4*l*(k+l));sum+=t;if(t<=1e-17*sum)break;}return sum;
}
const r=(k,b)=>I(k+1,b)/I(1,b);
function rprime(k,b){
 const d=(I(k,b)+I(k+2,b))/2,base=(I(0,b)+I(2,b))/2,n=I(k+1,b),m=I(1,b);
 return (d-n/m*base)/m;
}
let ratios=0,weights=0,coefficients=0,emergingHeat=0;
for(const b of [.64,1.1,2.8,5,11,18,29])for(let i=0;i<25;i++){
 const x=r(i,b),y=r(i+2,b),z=r(i+1,b),d=y-x,dp=rprime(i+2,b)-rprime(i,b);
 eq(z/d,-b/(2*(i+2)),2e-12,'positive Bessel sum ratio');
 eq((rprime(i+1,b)*d-z*dp)/(d*d),-1/(2*(i+2)),2e-12,'differentiated Wilson ratio'); ratios++;
}
function setup(b,k,u,n=5){
 const angle=.38+.16*k,ca=Math.cos(angle),sa=Math.sin(angle),alpha=ca*ca,da=-.32*ca*sa;
 const V=mat(2*n,n,(i,j)=>i===j?ca:i===j+n?sa:0),Vp=mat(2*n,n,(i,j)=>i===j?-.16*sa:i===j+n?.16*ca:0);
 const C=mat(n,n,(i,j)=>+(Math.abs(i-j)===1)),A=mat(2*n,2*n,(i,j)=>i<n&&j<n?C[i][j]:0);
 const R=diag(Array.from({length:n},(_,j)=>r(j,b))),Rb=diag(Array.from({length:n},(_,j)=>rprime(j,b)));
 const S0=mul(V,mul(R,tr(V)));
 const M=mul(A,mul(S0,A)),S=add(S0,M,u),B0=mul(V,mul(Rb,tr(V)));
 const K0=add(mul(Vp,mul(R,tr(V))),mul(V,mul(R,tr(Vp))));
 const clock=(eta,matched)=>add(add(sc(add(B0,mul(A,mul(B0,A)),u),-b),add(K0,mul(A,mul(K0,A)),u),eta*k),M,u*(matched?(1-2*eta*k*da/alpha):1));
 return {S,alpha,da,clock,n,V};
}
function spectrum(x,eta,matched,u){
 const E=eig(x.S),D=x.clock(eta,matched);
 // Keep signs aligned with the zero-coupling physical modes.
 for(let i=0;i<x.n;i++){
   const z=dot(col(E.u,i),col(x.V,i)); if(z<0)for(const row of E.u)row[i]*=-1;
   if(Math.abs(z)<.99)throw Error('unmatched cluster at '+u);
 }
 return {m:mul(tr(E.u),mul(D,E.u)),v:E.v};
}
for(const b of [3,6,10,18])for(const k of [.3,1.1,1.7]){
 const u=8e-8,x=setup(b,k,u),minus=setup(b,k,-u);
 for(const eta of [0,1]){
  for(const matched of [true,false]){
   const a=spectrum(x,eta,matched,u),z=spectrum(minus,eta,matched,-u),N=14,L=4,Q=N/2-1-L;
   for(let i=0;i<3;i++){
    const h=i+2,denom=Math.log(r(i,b)/r(h,b)),mp=2*x.alpha*x.da*r(i+1,b);
    const expected=eta*k*mp*(Math.sinh(denom/2)**2+(matched?0:1));
    eq((a.m[i][h]-z.m[i][h])/(2*u),expected,7e-8,'direct re-diagonalization');
    coefficients++;
   }
   if(matched){
    const trace=a.v.reduce((s,v)=>s+Math.max(0,v)**N,0);
    // Heat and a bounded log-ratio filter retain all positive finite-model levels.
    let leftover=0;
    for(let i=0;i<a.v.length;i++)for(let j=i+1;j<a.v.length;j++){
       const p=a.v[i],q=a.v[j];
       if(j<x.n||q<=0||p<=0||Math.log(p/q)>1.4)continue;
       leftover+=(p**L*q**Q*a.m[i][j])**2/trace;
    }
    if(leftover>u**5)throw Error('new thermal levels not paid');
    emergingHeat++;
   }
  }
 }
}
for(const b of [.6,1.5,4,10,30])for(const k of [.2,.7,2.1])for(const delta of [.03,.17,.8,1.2]){
 const a=0.8,N=16,H=4,L=N/2-1-H,alpha=.5*r(1,k),ap=.5*rprime(1,k);
 const v=Array.from({length:60},(_,j)=>r(j,b)),Z=v.reduce((s,x)=>s+x**N,0);
 let value=0;
 for(let i=0;i+2<v.length;i++){
   const om=Math.log(v[i]/v[i+2])/a;
   if(om>=delta||om<=0)continue;
   value+=(v[i]**L*v[i+2]**H*k*2*alpha*ap*v[i+1]*Math.sinh(a*om/2)**2/a)**2/Z;
 }
 const lim=(Math.abs(k*2*alpha*ap)/a)**2*Math.sinh(a*delta/2)**4;
 if(value>lim*(1+1e-12))throw Error('same-period shell upper bound');
 weights++;
}
console.log(JSON.stringify({ratios,coefficients,emergingHeat,weights}));
