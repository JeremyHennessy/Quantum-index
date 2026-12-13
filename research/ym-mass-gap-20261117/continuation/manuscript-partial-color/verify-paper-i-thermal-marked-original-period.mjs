// Deterministic controls; not a finite-volume proof or a production artifact.
const check=(x,msg)=>{if(!x)throw Error(msg)};
let fourier=0, derivative=0, counter=0, chain=0;
const L=140;
function bessel(n,t) {
  n=Math.abs(n);
  let z=Math.exp(-t);
  for(let i=1;i<=n;i++) z*=t/(2*i);
  let s=z;
  for(let k=1;k<=260;k++){
    z*=t*t/(4*k*(k+n)); s+=z;
    if(k>t && z<=1e-17*Math.max(1e-300,s))break;
  }
  return s;
}
const N=192, tau=2*Math.PI/N;
for(const [b,c,phase] of [[1,2,.2],[4,5,.73],[8,16,1.1],[24,32,.47],[48,60,1.37],[64,64,.92]]) {
  const X=Array.from({length:2*L+25},(_,i)=>bessel(i-L-12,b));
  const C=Array.from({length:2*L+25},(_,i)=>bessel(i-L-12,c));
  let raw0=0, mark0=0;
  for (const p of [0,1,2]) {
    for (const [n,m] of [[0,0],[1,0],[1,-1],[2,2],[5,-4],[-7,6],[11,-11]]) {
      let a=0, ai=0, d=0, di=0;
      for(let ell=-L;ell<=L;ell++){
        const i=ell+L+12;
        let w=C[i];
        if(p===1)w=c*(w-.5*(C[i-1]+C[i+1]));
        if(p===2)w=c*c*(1.5*w-C[i-1]-C[i+1]+.25*(C[i-2]+C[i+2]));
        const v=X[n-ell+L+12]*X[m+ell+L+12]*w;
        a+=v*Math.cos(ell*phase); ai-=v*Math.sin(ell*phase);
      }
      for(let i=0;i<N;i++)for(let j=0;j<N;j++){
        const x=i*tau,y=j*tau, v=1-Math.cos(x-y-phase);
        const u=Math.exp(-b*(2-Math.cos(x)-Math.cos(y))-c*v)*(c*v)**p/(N*N);
        d+=u*Math.cos(n*x+m*y); di-=u*Math.sin(n*x+m*y);
      }
      check(Math.hypot(a-d,ai-di)<1.1e-12,"two-coordinate Fourier law");
      if(n===0&&m===0&&p===0)raw0=d;
      if(n===0&&m===0&&p===1)mark0=d;
      fourier++;
    }
  }
  const Z=t=>{let z=0;for(let l=-L;l<=L;l++)z+=X[l+L+12]**2*bessel(l,t)*Math.cos(l*phase);return z;};
  const h=1e-4, md=-c*(Z(c-2*h)-8*Z(c-h)+8*Z(c+h)-Z(c+2*h))/(12*h);
  check(Math.abs(md-mark0)<4e-10,"actual marked coupling derivative");
  check(raw0>0 && mark0>0 && Math.abs(mark0/raw0-c)>1e-6,"nonconstant marked observable");
  derivative++;
}
for(const b of [2,4,8,16,64,256]) {
  let u=0,v=0;
  for(let i=0;i<N;i++){
    const p=1-Math.cos(i*tau), q=1+Math.cos(i*tau);
    check(Math.abs(p+q-2)<1e-14,"exact cancellation");
    u+=b*p/N; v+=(b*p)**2/N;
  }
  check(Math.abs(u-b)<2e-12 && Math.abs(v-1.5*b*b)<1e-8,"no fixed-exterior action budget");
  counter++;
}
for(const b of [1,2,8,31,256,4096])for(const H of [1,2.5,13])for(let i=0;i<=256;i++){
  const x=i*Math.PI/256, a=b*(1-Math.cos(x))/H;
  check((b/H)*Math.abs(Math.sin(x))<=Math.sqrt(2*b*a)+2e-12,"chord first derivative");
  check((b/H)*Math.abs(Math.cos(x))<=b,"second derivative");
  for(const q of [1,2,4]){
    const rhs=b**.5*(1+a)**q;
    const lhs=q*a**(q-1)*(b/H)*Math.sin(x);
    check(Math.abs(lhs)<=q*2**.5*rhs*(1+1e-12),"marked chain power");
    chain++;
  }
}
// Exact integer whole-step controls for asymmetric endpoint factors.
const I=[[1n,0n],[0n,1n]], J=[[0n,1n],[1n,0n]];
const tr=A=>A[0][0]+A[1][1];
const mm=(A,B)=>A.map(row=>[0,1].map(j=>row[0]*B[0][j]+row[1]*B[1][j]));
const T=A=>[[A[0][0],A[1][0]],[A[0][1],A[1][1]]];
const pow=(A,n)=>{let z=I;for(let h=0;h<n;h++)z=mm(z,A);return z};
let endpoint=0;
for(let trial=0;trial<12;trial++)for(let n=1;n<=12;n++){
  let P=I, debit=1n;
  for(let t=0;t<n;t++){
    const k=BigInt(4+(trial+t)%6), l=BigInt(1+(trial+2*t)%3);
    const S=[[k,l],[l,k]], K=mm(S,S), U=((trial+t)%3===0?I:J);
    const Dm=[[BigInt(2+(trial+3*t)%6),0n],[0n,BigInt(2+(2*trial+t)%7)]];
    const Dp=[[BigInt(3+(trial+2*t)%5),0n],[0n,BigInt(2+(trial+t)%4)]];
    const Rm=mm(S,Dm), Rp=mm(S,Dp);
    const W=mm(mm(T(Rm),U),Rp);
    const literal=mm(mm(mm(Dm,K),U),Dp);
    check(JSON.stringify(W.map(r=>r.map(String)))===JSON.stringify(literal.map(r=>r.map(String))),"literal split");
    P=mm(P,W);
    debit*=tr(pow(mm(T(Rm),Rm),n))*tr(pow(mm(T(Rp),Rp),n));
  }
  check(tr(P)**BigInt(2*n)<=debit,"same-period asymmetric Schatten bound");
  endpoint++;
}
console.log(JSON.stringify({fourier,derivative,counter,chain,endpoint}));

