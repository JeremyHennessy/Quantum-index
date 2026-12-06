// Finite diagnostics for the algebra, cycle budget and spectator control.
const assert=(b,msg)=>{if(!b)throw Error(msg);};
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],sc=([a,b],s)=>[a*s,b*s];
const phase=t=>[Math.cos(t),Math.sin(t)];
const pow=(x,p,u)=>x===0?[0,0]:sc(phase(u*Math.log(x)),x**p);
const dist=(a,b)=>Math.hypot(...sub(a,b));
let div=0,cyc=0,mix=0,guards=0;
const ev=[0,1e-7,0.001,0.04,0.11,0.5,1,1.4,4,11,77,150];
for(const x of ev)for(const y of ev)for(let r=-50;r<=50;r++){
  const u=r/7;
  const target=x===y?(x===0?[0,0]:mul([2,u],pow(x,1,u))):sc(sub(pow(x,2,u),pow(y,2,u)),1/(x-y));
  const s=x&&y?Math.log(x/y):0;
  const h=!x||!y?[0,0]:s===0?[0,u]:sc(sub([1,0],phase(-u*s)),1/(2*Math.sinh(s/2)));
  const rhs=add(add(pow(x,1,u),pow(y,1,u)),x&&y?sc(mul(phase(u*Math.log(x)),h),Math.sqrt(x*y)):[0,0]);
  assert(dist(rhs,target)<2e-11*(1+Math.hypot(...target)),'divided difference');div++;
}
const tr=A=>A[0]+A[3],ad=A=>[A[0],A[2],A[1],A[3]];
const mat=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const mp=(A,n)=>{let R=[1n,0n,0n,1n];while(n--)R=mat(R,A);return R};
for(let a=2n;a<=8n;a++)for(let b=1n;b<a;b++)for(let d=a;d<10n;d++){
  const A=[a,b,b,d];
  for(let ell=1;ell<=4;ell++)for(let p=2;p<=8;p+=2){
    const D=mp(A,ell), C=tr(mp(A,p*ell));
    for(let mask=0;mask<16;mask++){
      let H=D.map((v,i)=>((mask>>i)&1)?-v:v);H[1]/=2n;H[3]/=3n;
      const norm=tr(mp(mat(ad(H),H),p/2));
      assert(norm>=0n&&norm<=C,'alternating exact cycle');cyc++;
    }
  }
}
for(let N=4;N<=144;N+=2)for(let ell=1;ell<N/2-1;ell++){
  if(N%(2*ell)!==0)continue;
  for(let L=1;L<N/2-ell;L++){
    const R=N/2-ell-L;
    assert(2*ell+2*L+2*R===N && L>0&&R>0,'exact original period');guards++;
    for(const v of [-3,0,2])for(const a of [0.01,0.2]){
      const x=0.37,y=0.91;const G=0.71,m=Math.min(L,R),u=v/(a*m);
      const got=sc(mul(pow(x**m,2*L/m,u),pow(y**m,2*R/m,-u)),G*G);
      const want=sc(phase(-v*(-Math.log(x)/a+Math.log(y)/a)),(G*x**L*y**R)**2);
      assert(dist(got,want)<2e-13*(1+Math.hypot(...want)),'paired sign and weights');mix++;
    }
  }
}
const N=16,ell=4,q=0.91,
 oldRatio=(1+q**(2*ell))/(1+q**N);
assert(oldRatio>1.18&&oldRatio**64>1e5,'short heat spectator grows');
const G=[0.4,-0.8,0.1,0.2],s=[1,0.62],k=N/8;
function line(freq,K){
  let n=0;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let b=0;b<=K;b++){
    // Binomial trace multiplicity for spectator strings of Hamming weight b.
    let w=1;for(let t=1;t<=b;t++)w*=((K-t+1)/t);
    n+=w*q**(b*N)*(G[2*i+j]*s[i]**k*s[j]**k)**2*freq(Math.log(s[j]/s[i]));
  }
  return n/((1+s[1]**N)*(1+q**N)**K);
}
for(let K=0;K<=64;K++)assert(Math.abs(line(x=>Math.exp(-x*x),K)-line(x=>Math.exp(-x*x),0))<1e-14,'spectator cancels from actual measure');
console.log({dividedDifferences:div,exactAlternatingCycles:cyc,guardBudgets:guards,complexFrequencyChecks:mix,spectatorChecks:66});
