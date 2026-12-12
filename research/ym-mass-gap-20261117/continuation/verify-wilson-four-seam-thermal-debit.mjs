import assert from 'node:assert/strict';
// Finite real positive-kernel fixtures. Not an approximation to a large Wilson page.
const n=3,eye=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const at=(f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const trans=A=>at((i,j)=>A[j][i]);
const mul=(A,B)=>at((i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0));
const add=(A,B)=>at((i,j)=>A[i][j]+B[i][j]);
const sc=(x,A)=>at((i,j)=>x*A[i][j]), diff=(A,B)=>add(A,sc(-1,B));
const diag=z=>at((i,j)=>i===j?z[i]:0);
const trace=A=>A.reduce((s,r,i)=>s+r[i],0);
const norm=A=>Math.sqrt(A.reduce((s,r)=>s+r.reduce((a,x)=>a+x*x,0),0));
function eig(A) {
 A=A.map(r=>r.slice());let U=eye();
 for(let j=0;j<90;j++){
  let p=0,q=1;
  for(let i=0;i<n;i++)for(let k=i+1;k<n;k++)if(Math.abs(A[i][k])>Math.abs(A[p][q])){p=i;q=k;}
  if(Math.abs(A[p][q])<1e-14)return [A.map((r,i)=>r[i]),U];
  const th=0.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(th),s=Math.sin(th);
  const R=eye();R[p][p]=R[q][q]=c;R[p][q]=s;R[q][p]=-s;
  A=mul(mul(trans(R),A),R);U=mul(U,R);
 }
 throw Error('Jacobi convergence');
}
const func=(A,f)=>{const [v,U]=eig(A);return mul(mul(U,diag(v.map(f))),trans(U));};
const power=(A,b)=>func(A,v=>v**b);
const Sp=(A,p)=>trace(power(mul(trans(A),A),p/2))**(1/p);
const phi=x=>Math.abs(x)<1e-8?1:x/(2*Math.sinh(x/2));
function data(C,D,w,t,theta,L,d,q) {
 const S0=diag(w.map(x=>Math.exp(theta*x/2))), T=mul(mul(C,mul(S0,S0)),C), R=t-L;
 const [v,U]=eig(T), Z=v.reduce((s,x)=>s+x**4,0),log=func(T,Math.log);
 const J=mul(mul(S0,C),power(T,-0.5)), traceState=mul(mul(J,power(T,4)),trans(J));
 const marg=traceState.map((r,i)=>r[i]/Z), mean=marg.reduce((s,x,i)=>s+x*w[i],0);
 const b=sc(Z**(-0.25),mul(mul(C,mul(S0,S0)),D));
 const Dhalf=sc(Z**(-1/8),mul(S0,D)), S=Sp(Dhalf,8);
 const z0=sc(Z**(-0.25),mul(mul(power(T,L/t),b),power(T,R/t)));
 const zhat=mul(mul(trans(U),z0),U);
 const read=mul(mul(U,at((i,j)=>zhat[i][j]*Math.exp(-0.5*((Math.log(v[i]/v[j])/t-q)/d)**2))),trans(U));
 return {S0,T,Z,log,J,v,U,marg,mean,b,Dhalf,S,read};
}
let counts={log:0,partition:0,mark:0,amplitude:0,thermalMargins:0,rare:0,logistic:0};
for(let i=0;i<45;i++){
 const rr=i/45;
 const C=[[0.85,0.14+rr/12,0.10],[0.14+rr/12,0.47,0.04+rr/20],[0.10,0.04+rr/20,0.31]];
 const w=[-0.3-rr/4,0.01+rr/3,0.35+rr/5],D=[[0.1,-0.26,0.71],[0.2+rr,-0.16,0.42],[-0.31,0.07,0.15]];
 const tau=1+rr,R=tau*(0.17+0.3*rr),L=tau-R,delta=0.2+rr/4,q=0.37+rr/4, th=0.12+rr*0.74,h=2e-6;
 const a=data(C,D,w,tau,th,L,delta,q),minus=data(C,D,w,tau,th-h,L,delta,q),plus=data(C,D,w,tau,th+h,L,delta,q);
 const W=mul(trans(a.J),mul(diag(w),a.J)); // normalized seam operator
 const vv=mul(mul(trans(a.U),W),a.U);
 const dlog=mul(mul(a.U,at((i,j)=>vv[i][j]*phi(Math.log(a.v[i]/a.v[j])))),trans(a.U));
 assert(norm(diff(sc(1/(2*h),diff(plus.log,minus.log)),dlog))<2e-7);counts.log++;
 assert(Math.abs((Math.log(plus.Z)-Math.log(minus.Z))/(2*h)-4*a.mean)<2e-7);counts.partition++;
 assert(Math.abs(a.marg.reduce((x,y)=>x+y,0)-1)<2e-12);counts.thermalMargins++;
 const V=diag(w.map(x=>x-a.mean)), bprime=sc(a.Z**(-1/4),mul(mul(C,mul(a.S0,a.S0)),mul(V,D)));
 assert(norm(diff(sc(1/(2*h),diff(plus.b,minus.b)),bprime))<2e-7);counts.mark++;
 const B=4*tau,M=p=>a.marg.reduce((s,x,i)=>s+x*Math.abs(w[i]-a.mean)**p,0)**(1/p);
 const bound=a.S*(M(8)+L/tau*M(B/L)+R/tau*M(B/R)+Math.sqrt(2/Math.PI)/(tau*delta)*(M(B/L)+M(B/R)));
 assert(norm(sc(1/(2*h),diff(plus.read,minus.read)))<=bound+1e-7);counts.amplitude++;
}
for(const x of [0,0.1,1,2,5,10]){
 let ref=0,h=0.002;
 for(let i=-6000;i<=6000;i++)ref+=h*Math.PI/2/Math.cosh(Math.PI*i*h)**2*Math.cos(x*i*h);
 assert(Math.abs(ref-phi(x))<2e-12);counts.logistic++;
}
for(const r of [1/16,1/10,1/8]) {
 const p0=1/(2*r);
 const ratio=x=>(1-x)**(1-r)*x**r/((1-x)*x**p0+x*(1-x)**p0)**(1/p0);
 assert(ratio(1e-12)>3*ratio(1e-4));counts.rare++;
}
console.log(JSON.stringify(counts));
