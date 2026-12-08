// Research-only finite witnesses: exact reversible balance + smooth signed surrogate.
const ck=(b,s)=>{if(!b)throw Error(s);};
const mod=(k,n)=>(k%n+n)%n;
let balance=0,jensen=0;
for(let n=3;n<=31;n++) for(let e=0;e<7;e++){
 const p=Array.from({length:n},(_,i)=>BigInt(1+(i*(e+3)+i*i*2+7*e)%61)**2n);
 const F=Array.from({length:n},(_,i)=>BigInt((13*i+e*i*i+3*e)%43-21));
 for(let t=0;t<n;t++){
  const m=p.map((pi,i)=>[-t,t].map(d=>{const j=mod(i+d,n);return pi<p[j]?pi:p[j]}));
  for(let i=0;i<n;i++){
   const a=m[i][0],b=m[i][1],z=2n*p[i]-a-b;
   ck(z>=0n,"nonnegative holding probability");
   ck(a===m[mod(i-t,n)][1]&&b===m[mod(i+t,n)][0],"edge reversal");
   const l=F[mod(i-t,n)],r=F[mod(i+t,n)],w=F[i];
   const m1=a*l+b*r+z*w,m2=a*l*l+b*r*r+z*w*w;
   ck(m1*m1<=2n*p[i]*m2,"weighted Jensen");
   balance++;jensen++;
  }
 }
}
const avg=x=>x.reduce((s,v)=>s+v,0);
const N=720,dx=2*Math.PI/N;
let ratio=0,mgf=0,order=0,composition=0;
for(const B of [1,5,17,38,70])for(let e=0;e<5;e++){
 const weights=[],m=[],unmarked=[],H=[];
 const w=[-2,1+e,-1-e,3,2-e];
 for(let j=0;j<N;j++){
  const x=j*dx;
  const row=Array.from({length:5},(_,k)=>{
   const y=k*1.03+e*.9;
   const act=B*(.27*Math.cos(x)+.31*Math.cos(x+y)+.21/4*Math.sin(2*x+2*y));
   const score=B*(-.27*Math.sin(x)-.31*Math.sin(x+y)+.21/2*Math.cos(2*x+2*y));
   return [Math.exp(act),score];
  });
  weights.push(row);const K=avg(row.map(x=>x[0]));unmarked.push(K);
  H.push(avg(row.map(([q],i)=>q*w[i]))/K);
  m.push(avg(row.map(([q,y])=>q*y))/K);
 }
 const P=unmarked.map(k=>k*k),Z=avg(P),norm=x=>Math.sqrt(avg(x.map((v,i)=>P[i]*v*v))/Z);
 const base=norm(H),amp=Math.max(...w.map(Math.abs));
 const square=(x)=>x*x;
 const R=(i,k)=>unmarked[mod(i+k,N)]/unmarked[i];
 const Ptrans=(f,k)=>f.map((v,i)=>f[mod(i+k,N)]);
 const MH=(f,k)=>f.map((v,i)=>v+.5*[-k,k].reduce((d,t)=>d+Math.min(1,square(R(i,t)))*(f[mod(i+t,N)]-v),0));
 for(const k of [1,2,4,8,16]){
   const t=k*dx,v=t*Math.sqrt(B);
   const lp=avg(P.map((p,i)=>p*square(R(i,k))))/Z;
   ck(Math.abs(lp-1)<2e-12,"true Haar shift at finite cut");ratio++;
   for(const sign of [-1,1]){
    const h=sign*t;
    const raw=avg(P.map((p,i)=>p*avg(weights[i].map(([q,c])=>q*Math.exp(h*c)))/unmarked[i]))/Z;
    const cut=avg(P.map((p,i)=>p*Math.exp(h*m[i])))/Z;
    ck(cut<=raw+3e-12&&raw<=Math.exp(B*h*h/2)+3e-12,"score Jensen and exponential cap");mgf++;
    const U=H.map((_,i)=>R(i,sign*k)*H[mod(i+sign*k,N)]);
    const a=norm(Ptrans(H,sign*k).map((x,i)=>x-U[i]));
    const b=norm(H.map((x,i)=>x*(R(i,-sign*k)-1)));
    ck(Math.abs(a-b)<1e-11*Math.max(1,amp),"reverse ratio identity");ratio++;
   }
   const pH=H.map((h,i)=>(H[mod(i+k,N)]+H[mod(i-k,N)])/2-h);
   const f=MH(H,k); const mH=f.map((v,i)=>v-H[i]);
   ck(norm(pH)<=20*amp*v*v+1e-10,"centered raw motion at quadratic scale");
   ck(norm(mH)<=30*amp*v*v+1e-10,"reversible centered motion at quadratic scale");order+=2;
   ck(norm(f)<=base+1e-11,"reversible contraction");
   const g=MH(f,k+1),d=norm(g.map((x,i)=>x-H[i]));
   const extra=norm(MH(H,k+1).map((x,i)=>x-H[i]));
   ck(d<=norm(mH)+extra+1e-11,"noncommutative-form telescope estimate");composition+=2;
 }
}
console.log({exact_edge_balances:balance,exact_jensen:jensen,numeric_ratio_identities:ratio,numeric_score_inequalities:mgf,numeric_centered_scales:order,numeric_contraction_telescope:composition});

