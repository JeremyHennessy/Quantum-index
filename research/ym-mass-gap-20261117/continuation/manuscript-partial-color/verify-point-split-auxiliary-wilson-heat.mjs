// Exact controls for periodic point-split auxiliary heat obstruction; run with Node.
function verify(out=console.log){
 const require=(p,msg)=>{if(!p)throw Error(msg)};
 let gauge=0,correlated=0,step=0,trace=0,schedule=0,bessel=0,scaling=0;
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 const inv=a=>[a[0],-a[1],-a[2],-a[3]],same=(x,y)=>x.every((z,i)=>z===y[i]);
 const G=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===i%4?(i<4?1:-1):0));
 for(const w of G)for(const u of G)for(const a of G)for(const b of G)for(const g of G){
  const ww=mul(mul(b,w),inv(a)),uu=mul(mul(a,u),inv(g));
  require(same(mul(ww,uu),mul(mul(b,mul(w,u)),inv(g))),"oriented pullback");
  require(same(mul(mul(inv(a),a),u),u),"quaternion control");
  gauge+=2;
 }
 const pop=i=>i?1+pop(i&(i-1)):0;
 for(let m=1;m<=9;m++){
  const A=1<<m,all=A-1,den=10n**BigInt(m),weights=Array.from({length:A},(_,i)=>9n**BigInt(m-pop(i)));
  weights[0]--;weights[all]++;  
  for(let S=1;S<A;S++){
   let W=0n;for(let i=0;i<A;i++)if((i&S)===S)W+=weights[i];
   require(W*5n**BigInt(pop(S))<=den,"joint low-label probability");correlated++;
  }
  for(const b of [3n,5n,13n])for(let a=1n;a<b;a++)for(const N of [1n,2n,3n,8n]){
   const af=a**N,bf=b**N,n=BigInt(m);
   const actual=weights.reduce((s,v,i)=>s+v*af**BigInt(m-pop(i))*bf**BigInt(pop(i)),0n);
   require(actual*5n**n<=den*(bf+4n*af)**n,"no assumed independence");correlated++;
  }
 }
 const A=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(f(i,j))));
 const I=n=>A(n,(i,j)=>i===j?1:0), tt=a=>A(a.length,(i,j)=>a[j][i]),
       mm=(a,b)=>A(a.length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0n)),
       tr=a=>a.reduce((s,r,i)=>s+r[i],0n), pw=(a,n)=>n===0?I(a.length):mm(a,pw(a,n-1));
 for(let i=1;i<=100;i++){
  const n=2+i%3,R=A(n,(j,k)=>j===k?4+(i+j)%8:1+(i+3*j+5*k)%6),
      H=A(n,(j,k)=>j===k?1+(i+j)%5:0),
      K=A(n,(j,k)=>j===k?1+(3*i+3*j)%7:0);
  const T=mm(tt(R),R),M=mm(R,tt(R)),TH=mm(mm(tt(R),H),R),TK=mm(mm(tt(R),K),R);
  for(const N of [2,4,6,8]){
   require(tr(mm(TH,pw(T,N-1)))===tr(mm(H,pw(M,N))),"marked original-period trace equality");step++;
   require(tr(pw(TH,N))<=tr(mm(pw(H,N),pw(M,N))),"every-step tilt inequality");trace++;
   const word=mm(mm(TH,pw(T,N-2)),TK), lhs=tr(word)**BigInt(N);
   require(lhs<=tr(pw(TH,N))*tr(pw(T,N))**BigInt(N-2)*tr(pw(TK,N)),"time schedule Schatten inequality");schedule++;
  }
 }
 function logI(j,b){
  let k=0,s=j*Math.log(b/2);
  for(let i=1;i<=j;i++)s-=Math.log(i);
  let acc=s;
  for(let k=1;k<Math.max(100,4*b);k++){
   s+=2*Math.log(b/2)-Math.log(k)-Math.log(k+j);
   const m=Math.max(s,acc);acc=m+Math.log1p(Math.exp(Math.min(s,acc)-m));
   if(k>b&&s<acc-45)break;
  }
  return acc;
 }
 for(const x of [1,2,5,9,20,60,120,400,800,1600]){
  const base=logI(1,x);let last=0;
  for(let j=1;j<=90;j++){
   const d=logI(j+1,x)-base,kappa=j*(j+2)/(2*(x+j+.5));
   require(d<=-kappa+1e-9&&d<last,"native Bessel ratio bound");last=d;bessel++;
  }
 }
 for(const beta of [1000,10000,1e6,1e8])for(const m of [1,5,21])for(const N of [4,24,200]){
  const j=Math.floor(.18*Math.sqrt(beta)),k=x=>j*(j+2)/(2*(x+j+.5));
  const B=x=>m*Math.log1p(-.75*(-Math.expm1(-N*k(x))));
  require(B(beta)<0&&B(m*N*beta)<0&&Math.abs(B(m*N*beta*1e4))<Math.abs(B(m*N*beta))/1000,"necessary uniform weakening scale");scaling++;
 }
 out(JSON.stringify({quaternion_controls:gauge,correlated_joint_controls:correlated,one_step_trace_identities:step,whole_period_ideal_checks:trace,mixed_step_schedules:schedule,bessel_comparisons:bessel,scaling_checks:scaling}));
}
verify();
