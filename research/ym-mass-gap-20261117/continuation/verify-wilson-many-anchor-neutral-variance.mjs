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
const sq=x=>mul(x,x);
const dot=(u,v)=>sum(u.map((a,k)=>mul(a,v[k])));
const unit=(x,y,z)=>{
 const m=x*x+y*y+z*z;
 return [q(1-m,1+m),q(2*x,1+m),q(2*y,1+m),q(2*z,1+m)];
};
const drop=a=>a.slice(1);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let radial=0,structures=0,isotropy=0,deriv=0,scale=0;
for(let n=0;n<=80;n++){
 const raw=sum(Array.from({length:n+1},(_,j)=>mul(q(binom(n,j)*(-1n)**BigInt(j)),q(catalan(j),4n**BigInt(j)))));
 let theo=O;for(let j=0;j<n;j++)theo=mul(theo,q(2*j+3,2*j+4));
 check(raw,theo);radial++;
}
check(sum([O,q(-1,2),q(1,8)]),q(5,8));
const Z3=[Z,Z,Z];
let tests=[];
for(let a=-2;a<=2;a++)for(let b0=-2;b0<=2;b0++)for(let c=-1;c<=1;c++)tests.push(unit(a,b0,c));
for(let k=1;k<=20;k++)for(let tag=0;tag<tests.length;tag++){
 const all=Array.from({length:k},(_,j)=>drop(tests[(tag+j*13)%tests.length])),ds=all.map(y=>dot(y,y)),S=sum(ds);
 if(!S[0])continue;
 const M=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>div(sum(all.map(y=>mul(y[i],y[j]))),S)));
 check(sum(M.map((v,i)=>v[i])),O);
 const H=M.map((v,i)=>v.map((x,j)=>i===j?add(x,q(-1,3)):x));
 check(sum(H.map((v,i)=>v[i])),Z);
 const Frobs=sum(H.flatMap(x=>x.map(sq)));
 // Independent explicit E u_a u_b u_c u_d on S².
 let moment=Z;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){
  const pair=Number(a===b&&c===d)+Number(a===c&&b===d)+Number(a===d&&b===c);
  if(pair)moment=add(moment,mul(q(pair,15),mul(H[a][b],H[c][d])));
 }
 check(moment,mul(q(2,15),Frobs));
 check(mul(q(5,8),moment),mul(q(1,12),Frobs));isotropy+=2;
 const W2=sum(ds.map(d=>sq(div(d,S))));
 ok(cmp(W2,q(1,k))>=0n&&cmp(W2,div(O,S))<=0n,"normalized K-weight budget");
 structures+=3;
 const x=drop(tests[(tag*4+8)%tests.length]),ratio=div(sum(all.map(y=>sq(dot(x,y)))),S);
 ok(cmp(ratio,Z)>=0n&&cmp(ratio,dot(x,x))<=0n,"invalid projected value");
 let accum=Z;
 for(let j=0;j<k;j++){
  const y=all[j],gradient=y.map((coord,i)=>div(mul(q(2),add(mul(dot(x,y),x[i]),neg(mul(ratio,coord)))),S));
  const norm=dot(gradient,gradient);
  ok(cmp(norm,div(mul(q(16),ds[j]),sq(S)))<=0n,"private derivative");
  accum=add(accum,norm);deriv++;
 }
 ok(cmp(accum,div(q(16),S))<=0n,"collective derivative budget");
 scale++;
}
console.log({radial,structures,isotropy,deriv,scale});
