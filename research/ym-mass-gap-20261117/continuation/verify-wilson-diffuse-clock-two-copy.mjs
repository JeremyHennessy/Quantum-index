// Node >=18. Exact weighted pressure and common-hot rare-sector controls.
import assert from 'node:assert/strict';
const bit=(m,j)=>(m>>j)&1, pop=m=>m.toString(2).replaceAll('0','').length;
let setTests=0,fractional=0,pressureTight=0,oneOnly=0,allJoint=0,clock=0,alloc=0;
for(let trial=0;trial<9;trial++){
 const n=5,full=1<<n;
 // Integer laws with extensive dependence; not Wilson simulations.
 const w=Array.from({length:full},(_,m)=>BigInt(1+((trial*7+m*13+pop(m)**2)%19)**2+(m===full-1?(trial+1)*211:0)));
 const den=w.reduce((s,x)=>s+x,0n);
 const expect=e=>w.reduce((s,x,m)=>s+(x<<BigInt(e(m))),0n);
 const mgf=Array.from({length:full},(_,S)=>expect(m=>4*pop(m&S)));
 let bits=1;
 while(mgf.some((x,S)=>x>(den<<BigInt(bits*pop(S)))))bits++;
 for(let S=0;S<full;S++){
  assert(mgf[S]<=(den<<BigInt(bits*pop(S))));setTests++;
 }
 if(bits>1){assert(mgf.some((x,S)=>x>(den<<BigInt((bits-1)*pop(S)))));pressureTight++;}
 for(let j=0;j<5**n;j++){
  const a=Array.from({length:n},(_,i)=>Math.floor(j/5**i)%5);
  const sum=a.reduce((s,x)=>s+x,0);
  const num=expect(m=>a.reduce((s,x,i)=>s+x*bit(m,i),0));
  assert(num**4n <= (den**4n<<BigInt(bits*sum)), 'fractional joint pressure');
  fractional++;
 }
}
for(const n of [8,12,24,48,64]) for(const k of [4,5,7]) for(const j of [1,4,16,64]){
 const two=1n<<BigInt(j), alpha=two-1n;
 for(const permitted of [false,true]){
  const m=permitted?2*k*n:2*k;
  // H=(0,M,M+epsilon), exp(-B*M)=2^-m, exp(-B*epsilon)=alpha/2^j.
  // W is the indicator of the rare last state, copied as H_p for n weighted marks.
  const Zden=1n<<BigInt(m+j),Znum=Zden+two+alpha;
  const e=r=>Znum+((1n<<BigInt(k*r))-1n)*alpha;
  assert(e(1)<=2n*Znum);
  if(permitted){
   for(let r=0;r<=n;r++)assert(e(r)<=2n*Znum);
   // hence all subset joint bounds hold with constant 2, despite exact correlation on the rare event.
   allJoint++;
  }else{
   assert(e(n)>(Znum<<BigInt(n)));
   oneOnly++;
  }
  const invZ=Number(Zden)/Number(Znum);
  const B=8, tau=B/4,delta=.125,eps=(j<=16?-Math.log1p(-(2**(-j))):2**(-j))/B;
  assert(eps>0&&invZ>.98);
  // The clock perturbation lowers E_2 by theta/tau.
  // On the support where g^2(x)=1+x, two symmetric samples have this exact derivative.
  const e0=eps, h=delta*tau/16;
  const J=theta=>(1+(e0-theta/tau-eps)/delta)*invZ;
  assert(Math.abs((J(h)-J(-h))/(2*h)+invZ/(tau*delta))<1e-12);
  clock++;
 }
}
for(const B of [.1,1,4,19,100])for(const rhoScale of [.01,.1,.2,.25])
for(const ell of [0,.02,.5,1,10,100,1000,10000]){
 const rho=B*rhoScale,d=Math.min(rho/2,B/(4*(1+ell))), theta=4*d/B;
 assert(d>0&&d<=rho/2&&theta*ell<=1+1e-13);
 assert(B/d<=2*B/rho+4*(1+ell)+1e-9);
 alloc++;
}
let c1Fits=0,altOrigin=0;
for(let j=0;j<80;j++)for(const period of [8,12,24,32]){
 const L=period/2-1,e=[0,1+j%2,2+j%3,3+j%4],max=Math.max(...e);
 const P=Array.from({length:4},(_,i)=>Array.from({length:4},(_,k)=>BigInt((j+Math.min(i,k)*31+Math.max(i,k)*7)%11-5)));
 const cell=(i,k,t)=>(P[i][k]*P[i][k]) << BigInt(2*L*max-2*t*e[i]-2*(L-t)*e[k]);
 const val=t=>P.reduce((z,row,i)=>z+row.reduce((x,_,k)=>x+cell(i,k,t),0n),0n);
 const c1=P.reduce((z,row,i)=>z+(row.reduce((x,p)=>x+p*p,0n)<<BigInt(2*L*(max-e[i]))),0n);
 assert(val(0)===c1&&val(L)===c1);altOrigin++;
 for(let t=0;t<=L;t++){
  assert(val(t)<=c1);
  if(t>0&&t<L)assert(2n*val(t)<=val(t-1)+val(t+1));
  c1Fits++;
 }
}
console.log(JSON.stringify({setTests,fractional,pressureTight,oneOnly,allJoint,clock,alloc,c1Fits,altOrigin}));
