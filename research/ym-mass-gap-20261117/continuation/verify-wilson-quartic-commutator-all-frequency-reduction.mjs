// Exact rational spectral weights, nonnegative-node comparison, and floating-point actual-node diagnostics. No Wilson simulation.
function verify() {
  const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
  const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
  const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
  const sub=(a,b)=>add(a,F(-b[0],b[1]));
  const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
  const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
  const pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));
  const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  const le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
  const sum=xs=>xs.reduce(add,F(0));
  let exact=0,numeric=0;
  const check=x=>{if(!x)throw Error("exact failure "+exact);exact++};
  const numcheck=x=>{if(!x)throw Error("numeric failure "+numeric);numeric++};
  for(const l of [F(1),F(4,5),F(2,3),F(1,5)])
  for(const q of [F(1),F(99,100),F(7,8),F(1,2),F(1,5),F(1,17)])
  for(const g of [1,2,4,7])for(const m of [9,12,20]){
    const h=2+2*g,N=m*h,lo=mul(l,q);
    const P=mul(mul(pow(l,g),pow(lo,g)),pow(sub(l,lo),2));
    const direct=mul(pow(l,N-2*h),pow(P,2));
    const reduced=mul(mul(pow(l,N),pow(q,2*g)),pow(sub(F(1),q),4));
    check(eq(direct,reduced));
    for(const ell of [0,1,g,2*g])check(le(reduced,mul(pow(l,N),pow(q,ell))));
  }
  for(const h of [2,4,6,8,12,20,40])
  for(const q of [F(999,1000),F(99,100),F(7,8),F(1,2),F(1,5),F(1,17)])
  for(const z3 of [F(0),F(1,1000),F(1,8),F(3),F(4)])
  for(const z4 of [F(0),F(1,400),F(1,4),F(2),F(4)]){
    const r=pow(q,h),s=sum(Array.from({length:h},(_,i)=>pow(q,i)));
    check(eq(sub(F(1),r),mul(sub(F(1),q),s)));
    check(le(mul(F(BigInt(h)**4n),pow(q,2*h-2)),pow(s,4)));
    const D=z=>add(pow(sub(F(1),r),2),mul(r,z));
    const ratio=div(mul(mul(F(BigInt(h)**4n),pow(q,2*h-2)),pow(sub(F(1),q),4)),mul(D(z3),D(z4)));
    check(le(ratio,F(1)));
  }
  const lam=[F(1),F(4,5),F(4,5),F(1,2)];
  for(let seed=0;seed<8;seed++)for(const g of [1,2,3])for(const m of [9,11]){
    const h=2+2*g,N=m*h,Z=sum(lam.map(x=>pow(x,N)));
    const s=(i,j)=>F(((Math.min(i,j)+2)*(Math.max(i,j)+3)*(seed+1))%13-6,7);
    const mean=div(sum(lam.map((x,i)=>mul(pow(x,N),s(i,i)))),Z);
    const sc=(i,j)=>i===j?sub(s(i,j),mean):s(i,j);
    const corr=ell=>div(sum(lam.flatMap((x,i)=>lam.map((y,j)=>mul(mul(pow(x,N-ell),pow(y,ell)),pow(sc(i,j),2))))),Z);
    for(const ell of [0,1,g,2*g]){
      const w=sum(lam.flatMap((x,i)=>lam.map((y,j)=>le(y,x)&&!eq(y,x)?div(mul(mul(pow(x,N-ell),pow(y,ell)),pow(sc(i,j),2)),Z):F(0))));
      check(le(w,corr(ell)));
      const err=sum(lam.flatMap((x,i)=>lam.map((y,j)=>le(y,x)&&!eq(y,x)?div(mul(mul(pow(x,N-2*h),pow(mul(mul(pow(x,g),pow(y,g)),pow(sub(x,y),2)),2)),pow(sc(i,j),2)),Z):F(0))));
      check(le(err,w));
    }
  }
  const k=(M,y)=>{
    const x=y/M,r=Math.exp(-x),z=-Math.expm1(-x);
    let p=1;
    for(let ell=1;ell<=4;ell++)p*=z*z+4*r*Math.sin(Math.PI*ell/M)**2;
    return (-Math.expm1(-y))*(-Math.expm1(-2*x))*r*r/(2*M**7*p);
  };
  let maxEnvelope=0,maxDefect=0,maxRatio=0;
  for(const M of [9,10,16,32,100,1000,10000])
  for(const g of [1,2,10,50])
  for(const y of [1e-7,1e-5,1e-3,.01,.1,.5,1,2,5,10,20,50,100,1000]){
    const h=2+2*g,N=M*h,v=k(M,y);
    const e=Math.min(y*y,y**(-7));
    const scaled=N**4*v*Math.exp(-2*g*y/N)*(-Math.expm1(-y/N))**4;
    const e2=Math.min(y**6,y**(-3));
    numcheck(Number.isFinite(v)&&v>=0&&v<=4096*e*(1+1e-12));
    numcheck(Number.isFinite(scaled)&&scaled>=0&&scaled<=4096*e2*(1+1e-12));
    const D=ell=>(-Math.expm1(-y/M))**2+4*Math.exp(-y/M)*Math.sin(Math.PI*ell/M)**2;
    const ratio=h**4*Math.exp(-2*(h-1)*y/N)*(-Math.expm1(-y/N))**4/(D(3)*D(4));
    numcheck(Number.isFinite(ratio)&&ratio>=0&&ratio<=1+1e-12);
    maxEnvelope=Math.max(maxEnvelope,v/e);
    maxDefect=Math.max(maxDefect,scaled/e2);
    maxRatio=Math.max(maxRatio,ratio);
  }
  const limit=(1-Math.exp(-1))/[1,2,3,4].reduce((p,l)=>p*(1+(2*Math.PI*l)**2),1);
  const sharp=[9,32,128,512,2048,8192].map(M=>{
    const N=4*M;
    return {M,ratio:N**4*k(M,1)*Math.exp(-2/N)*(-Math.expm1(-1/N))**4};
  });
  numcheck(sharp.every(x=>x.ratio>0));
  numcheck(Math.abs(sharp.at(-1).ratio/limit-1)<0.002);
  return {exact,numeric,maxEnvelope,maxDefect,maxRatio,sharp,limit};
}
console.log(JSON.stringify(verify(),null,2));
