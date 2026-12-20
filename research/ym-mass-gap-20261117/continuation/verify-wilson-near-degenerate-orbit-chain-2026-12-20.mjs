// Exact finite binary transfer controls; no numerical Wilson spectral claim.
let checks=0;
function eq(a,b,label){ if(a!==b) throw Error(label+": "+a+" != "+b); checks++; }
function p(x,n){return x**BigInt(n);}
for(let n=3;n<=10;n++) for(const [A,B] of [[2n,1n],[3n,1n],[5n,2n],[9n,1n]]) {
 const D=A+B,N=A-B;
 let Z=0n,b=0n,bb=0n,ss=Array(n).fill(0n),sb=0n,local=0n,rest=0n;
 for(let k=0;k<1<<n;k++){
  const s=Array.from({length:n},(_,i)=>k>>i&1?-1n:1n);
  const a=s.map((x,i)=>x*s[(i+1)%n]),w=a.reduce((q,x)=>q*(x===1n?A:B),1n);
  Z+=w;b+=w*a[0];bb+=w*a[0]*a[1];sb+=w*s[0]*a[1];
  local+=w*(2n*s[0])*(-2n*s[1]);rest+=w*(2n*s[0]-2n*s[0])**2n;
  for(let d=0;d<n;d++)ss[d]+=w*s[0]*s[d];
  checks++;
 }
 eq(Z,p(D,n)+p(N,n),"partition");
 eq(b,N*p(D,n-1)+D*p(N,n-1),"bond mean");
 eq(bb,N*N*p(D,n-2)+D*D*p(N,n-2),"bond pair");
 eq(bb*Z-b*b,(D*D-N*N)**2n*p(D*N,n-2),"bond connected");
 eq(sb,0n,"odd-even"); eq(rest,0n,"homogeneous mark");
 eq(local,-4n*ss[1],"opposite signed seam marks");
 for(let d=0;d<n;d++)eq(ss[d],p(N,d)*p(D,n-d)+p(D,d)*p(N,n-d),"spin d");
}
console.log(checks+" exact checks");
