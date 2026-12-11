// Finite-matrix checks of the signed Wilson seam derivative; not a Yang–Mills simulation.
// Run: node verify-wilson-seam-response-spectator.mjs
const eps=1e-5, pi=Math.PI;
const mat=(m,n,f)=>Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const eye=n=>mat(n,n,(i,j)=>+(i===j));
const tr=a=>mat(a[0].length,a.length,(i,j)=>a[j][i]);
const add=(a,b,s=1)=>mat(a.length,a[0].length,(i,j)=>a[i][j]+s*b[i][j]);
const mul=(a,b)=>mat(a.length,b[0].length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0));
const sc=(a,s)=>a.map(row=>row.map(x=>x*s));
const inn=(a,b)=>a.flat().reduce((s,x,k)=>s+x*b.flat()[k],0);
const trace=a=>a.reduce((s,row,i)=>s+row[i],0);
const fro=a=>Math.sqrt(inn(a,a));
const kron=(a,b)=>mat(a.length*b.length,a[0].length*b[0].length,(i,j)=>a[Math.floor(i/b.length)][Math.floor(j/b[0].length)]*b[i%b.length][j%b[0].length]);
const diag=a=>mat(a.length,a.length,(i,j)=>i===j?a[i]:0);
function eig(a){
 let n=a.length,b=a.map(r=>r.slice()),u=eye(n);
 for(let k=0;k<500;k++){
   let i=0,j=0,largest=0;
   for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)if(Math.abs(b[p][q])>largest){largest=Math.abs(b[p][q]);i=p;j=q}
   if(largest<2e-14)break;
   let t=.5*Math.atan2(2*b[i][j],b[i][i]-b[j][j]),c=Math.cos(t),s=Math.sin(t),r=eye(n);
   r[i][i]=r[j][j]=c;r[j][i]=s;r[i][j]=-s;
   b=mul(tr(r),mul(b,r));u=mul(u,r);
 }
 return {v:b.map((r,i)=>r[i]),u};
}
function fun(a,f){const {v,u}=eig(a);return mul(u,mul(diag(v.map(f)),tr(u)))}
const ref=(u,x)=>mul(tr(u),mul(x,u));
const both=(u,x)=>mul(u,mul(x,tr(u)));
function failIf(ok,msg){if(!ok)throw Error(msg);}
function assertClose(a,b,tol,msg){failIf(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol*(1+Math.abs(a)+Math.abs(b)),msg+': '+a+' '+b)}
const g=w=>Math.exp(-((w-.68)**2)/.145),gp=w=>-2*(w-.68)/.145*g(w);
const phi=x=>Math.abs(x)<1e-7?1-x*x/24:x/(2*Math.sinh(x/2));
const dd=(x,y)=>Math.abs(x-y)<1e-9?gp((x+y)/2):(g(x)-g(y))/(x-y);
function model(C,W,D,l){
 const E=fun(W,w=>Math.exp(l*w)), T=mul(C,mul(E,C)), M=mul(C,mul(E,D)), p=mul(T,T), Z=inn(p,p);
 const z=sc(mul(T,M),1/Math.sqrt(Z)), {v,u}=eig(T), h=v.map(x=>-Math.log(x));
 failIf(v.every(x=>x>0),'positive T');
 const f=mat(v.length,v.length,(i,j)=>h[j]-h[i]), xe=ref(u,z), y=mat(v.length,v.length,(i,j)=>g(f[i][j])*xe[i][j]);
 return {T,M,z,Z,h,f,xe,y,u,v,J:inn(y,y),H:both(u,diag(h)),E}
}
function derivative(C,W,D,l){
 const a=model(C,W,D,l),{T,M,z,Z,h,f,xe,y,u,v,E}=a,n=v.length;
 const Tdot=mul(C,mul(mul(E,W),C)), Mdot=mul(C,mul(mul(E,W),D)), mu=trace(mul(Tdot,mul(T,mul(T,T))))/Z;
 const zdot=sc(add(mul(add(Tdot,T,-mu),M),mul(T,add(Mdot,M,-mu))),1/Math.sqrt(Z));
 const te=ref(u,Tdot);
 const Wt=mat(n,n,(i,j)=>te[i][j]/Math.sqrt(v[i]*v[j]));
 const hp=mat(n,n,(i,j)=>-phi(h[j]-h[i])*Wt[i][j]);
 const yn=ref(u,zdot);
 let marked=0,clock=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  marked+=2*y[i][j]*g(f[i][j])*yn[i][j];
  let ad=0;
  for(let k=0;k<n;k++){
   ad+=dd(f[i][j],f[i][k])*xe[i][k]*hp[k][j];
   ad-=dd(f[i][j],f[k][j])*hp[i][k]*xe[k][j];
  }
  clock+=2*y[i][j]*ad;
 }
 return {a,hp,Wt,marked,clock,zdot: ref(u,zdot),mu}
}
let commutation=0,division=0,logistic=0,nontrivial=0, crossedChecks=0;
function crossed(d,s,u,r){
 const {xe,y,f}=d.a, n=f.length; let re=0,im=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
  const t=(s-u+r)*f[i][j], t1=t+(u-r)*f[k][j], t2=t+(u-r)*f[i][k];
  const a=y[i][j]*d.Wt[i][k]*xe[k][j], b=y[i][j]*xe[i][k]*d.Wt[k][j];
  re+=a*Math.cos(t1)-b*Math.cos(t2); im+=a*Math.sin(t1)-b*Math.sin(t2);
 }
 return Math.hypot(re,im);
}
for(let i=0;i<=50;i++){
 let x=(i-25)*.45, s=0;
 for(let j=-600;j<600;j++){
  let t=(j+.5)*.0125;s+=.0125*(pi/2)*Math.cos(t*x)/Math.cosh(pi*t)**2;
 }
 assertClose(s,phi(x),2e-12,'Fourier square-sech'); logistic++;
}
for(let k=0;k<32;k++){
 const C=add(diag([.94,.72,.48,.28]),mat(4,4,(i,j)=>.026*Math.sin((i+j+1)*(k+1)))), 
 W=mat(4,4,(i,j)=>.35*Math.cos((i+j+1)*(k+2))),
 D=mat(4,4,(i,j)=>.34*Math.sin((1+i)*(2+j)+.119*k)),
 l=(k-15)*.018;
 const d=derivative(C,W,D,l),plus=model(C,W,D,l+eps),minus=model(C,W,D,l-eps);
 const numHp=ref(d.a.u,sc(add(plus.H,minus.H,-1),.5/eps));
 assertClose(fro(add(numHp,d.hp,-1)),0,2e-8,'actual log derivative');
 assertClose(fro(add(ref(d.a.u,sc(add(plus.z,minus.z,-1),.5/eps)),d.zdot,-1)),0,2e-8,'centered packet derivative');
 assertClose((plus.J-minus.J)*.5/eps,d.marked+d.clock,2e-8,'independent full shell derivative');
 if(Math.abs(d.clock)>1e-5)nontrivial++;
 division++;
}
for(let k=0;k<16;k++){
 const a=diag([.92,.67]),b=diag([.91,.43]),w=[[.8,.32],[.32,-.4]],
 D=[[.04,.24],[-.18,.12]], l=(k-8)*.08;
 const d=derivative(kron(a,b),kron(eye(2),w),kron(D,b),l);
 const A=model(a,diag([0,0]),D,0);
 assertClose(d.a.J,A.J,2e-12,'independent spectator leaves shell unchanged');
 assertClose(d.marked,0,2e-12,'spectator marked cancellation');
 assertClose(d.clock,0,2e-12,'spectator clock cancellation');
 failIf(fro(d.zdot)>.005,'spectator packet really changes');
 for(const [s,u,r] of [[-2,-1,.2],[1,.4,-.8],[.01,.003,2],[10,9,-5]]){assertClose(crossed(d,s,u,r),0,2e-12,'pointwise crossed spectator cancellation');crossedChecks++}
 const Wsharp=d.Wt;
 if(fro(add(mul(Wsharp,d.a.xe),mul(d.a.xe,Wsharp),-1))>.005) commutation++;
}
let weights=0;
for(let k=0;k<12;k++){
 const q=.21+k*.013, V=diag([.93,.64,.93,.64]), W=diag([1,1,-1,-1]);
 const D=mat(4,4,(i,j)=>+(i===0&&j===1)*.34);
 const lo=model(V,W,D,-q),hi=model(V,W,D,q),d=derivative(V,W,D,q);
 assertClose(hi.J/lo.J,Math.exp(8*q),3e-11,'central sector reweighting');
 assertClose(d.clock,0,2e-12,'same-sector clock unchanged');
 failIf(Math.abs(d.marked)>1e-6,'normalized signed mark term essential');
 weights++;
}
console.log(JSON.stringify({logistic,division,nontrivial,spectator:16,crossedChecks,spectator_uncancelled_vector_commutators:commutation,weights}));
