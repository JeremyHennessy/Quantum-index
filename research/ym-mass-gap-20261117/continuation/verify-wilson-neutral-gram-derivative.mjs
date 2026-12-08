// Exact consistency checks. Complex root convergence is proved in the report.
const eq=(a,b)=>{if(a!==b)throw Error(String(a)+" != "+String(b))};
const ok=(x,msg)=>{if(!x)throw Error(msg)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]}
function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}
function neg(a){return q(-a[0],a[1])}
function div(a,b){return q(a[0]*b[1],a[1]*b[0])}
function check(a,b){eq(a[0],b[0]);eq(a[1],b[1])}
const Z=q(0),O=q(1);
function sum(xs){return xs.reduce(add,Z)}
function fact(n){let r=1n;for(let j=2;j<=n;j++)r*=BigInt(j);return r}
function binom(n,k){return fact(n)/(fact(k)*fact(n-k))}
const catalan=b=>binom(2*b,b)/BigInt(b+1);
const oddF=b=>{let v=1n;for(let i=1;i<=2*b-1;i+=2)v*=BigInt(i);return v};
function s3moment(a,b){return q(oddF(a)*oddF(b),2n**BigInt(a+b)*fact(a+b+1))}
const two=q(2),four=q(4);
const sq=x=>mul(x,x);
const dot=(v,w)=>sum(v.map((u,i)=>mul(u,w[i])));
const normSq=v=>dot(v,v);
const times=(v,x)=>v.map(a=>mul(a,x));
const plus=(a,b)=>a.map((v,i)=>add(v,b[i]));
const minus=(a,b)=>plus(a,times(b,q(-1)));
const unit=(x,y,z)=>{
 let m=x*x+y*y+z*z;
 return [q(1-m,1+m),q(2*x,1+m),q(2*y,1+m),q(2*z,1+m)];
};
const e=i=>Array.from({length:4},(_,j)=>q(Number(i===j)));
function geometry(A,B,X){
 const y=dot(A,B),a=dot(A,X),b=dot(B,X),D=add(O,neg(sq(y)));
 if(D[0]===0n)return undefined;
 const R=minus(B,times(A,y)),N=add(b,neg(mul(y,a)));
 const Z=plus(times(A,a),times(R,div(N,D)));
 return {y,a,b,D,N,R,T:add(sq(a),div(sq(N),D)),Z};
}
let projector=0,polar=0,discontinuity=0,derivative=0,tradeoff=0;
let grid=[];
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-1;c<=1;c++)grid.push(unit(a,b,c));
for(let i=0;i<grid.length;i++)for(let j=0;j<grid.length;j+=3){
 const A=grid[i],B=grid[j],X=grid[(i*i+j*7)%grid.length],p=geometry(A,B,X);
 if(!p)continue;
 check(dot(p.R,A),Z);check(normSq(p.R),p.D);
 check(p.T,normSq(p.Z));check(dot(minus(X,p.Z),A),Z);check(dot(minus(X,p.Z),B),Z);
 ok(p.T[0]>=0n&&p.T[0]<=p.T[1],"projection exceeds unit norm");
 check(geometry(A,B,p.Z).T,p.T);projector+=7;
}
for(let m=0;m<=80;m++){
 const M=sum(Array.from({length:m+1},(_,i)=>mul(q(binom(m,i)),s3moment(i,m-i))));
 check(M,q(1,m+1));polar++;
}
for(let k=2;k<=72;k++){
 const g=q(k*k-1,k*k+1),h=q(2*k,k*k+1);
 const A=e(0),X=e(1);
 const B2=[g,h,Z,Z],B3=[g,Z,h,Z];
 check(geometry(A,B2,X).T,O);check(geometry(A,B3,X).T,Z);discontinuity+=2;
 for(let j=0;j<grid.length;j+=8){
  const xx=grid[j],E=e(2),Be=geometry(A,B2,xx),w=dot(xx,E);
  const plusT=geometry(A,plus(times(B2,g),times(E,h)),xx);
  const minusT=geometry(A,minus(times(B2,g),times(E,h)),xx);
  // Exact normalized numerator identity for an angular deformation.
  const cross=mul(four,mul(mul(g,h),mul(Be.N,w)));
  check(mul(minusT.D,add(plusT.T,neg(minusT.T))),cross);derivative++;
 }
 // R=k^-4, delta=k^-8, value error scale k^-3 and derivative scale k:
 // match exact powers without any fractional-power arithmetic.
 const R=q(1,BigInt(k)**4n),d=q(1,BigInt(k)**8n),err=q(1,BigInt(k)**3n);
 check(sq(R),d);check(sq(sq(err)),mul(R,sq(R)));
 check(mul(q(k),R),err);
 tradeoff+=3;
}
console.log({projector,polar,discontinuity,derivative,tradeoff});
