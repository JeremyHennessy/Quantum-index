import assert from "node:assert/strict";
let exact=0,numeric=0;
const yes=(b,m)=>{assert.ok(b,m);exact++};
function g(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const c=a%b;a=b;b=c}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const c=g(a,b);return [a/c,b/c]}
const z=q(0),one=q(1),add=(x,y)=>q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),sub=(x,y)=>q(x[0]*y[1]-x[1]*y[0],x[1]*y[1]),mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>q(x[0]*y[1],x[1]*y[0]);
const ineq=(a,b)=>b[0]*a[1]>=a[0]*b[1];
const apt=(a,b,f)=>a.map((r,i)=>r.map((v,j)=>f(v,b[i][j])));
const sum=(a,b)=>apt(a,b,add),minus=(a,b)=>apt(a,b,sub);
const scale=(a,x)=>a.map(r=>r.map(y=>mul(x,y)));
const prod=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>add(s,mul(v,b[i][j])),z)));
const diag=a=>a.map((v,i)=>a.map((_,j)=>i===j?v:z));
function eq(a,b){assert.deepEqual(a,b);exact++}
for(let t=1n;t<=9n;t++)for(let u=1n;u<=9n;u++){
 const Khalf=diag([q(1,2),q(2,t+5n),q(1,u+1n)]), inv=diag([q(2),q(t+5n,2),q(u+1n)]);
 const K=prod(Khalf,Khalf), R=[[q(t),q(1,2),q(-2)],[q(1,2),q(2),q(t,u)],[q(-2),q(t,u),q(u)]];
 const A=prod(inv,prod(R,Khalf)),B=prod(Khalf,prod(R,inv)),P=scale(sum(A,B),q(1,2)),Y=scale(minus(A,B),q(1,2));
 const left=prod(inv,prod(minus(sum(prod(R,prod(R,K)),prod(K,prod(R,R))),scale(prod(R,prod(K,R)),q(2))),inv));
 const right=sum(scale(prod(Y,Y),q(4)),scale(minus(prod(P,Y),prod(Y,P)),q(2)));
 eq(left,right);
}
for(let z=1n;z<=32n;z++)for(let m=1n;m<=83n;m++)for(const d of [-2n,-1n,0n,1n,2n]){
 if(m+d<1n)continue;
 // Majorant for up to 8 half-ratio factors and two incidence steps.
 const w=q((z+2n*(m+3n))**4n,z**4n), G=q(8n*z**4n+8n*(2n*(m+3n))**4n,z**4n);
 yes(ineq(w,G),"shift majorant");
 const near=q(z+m+3n),other=q(z+m+d+3n);
 yes(ineq(near,mul(q(2n),other))&&ineq(other,mul(q(2n),near)),"shifted energies comparable");
}
function logI(m,x){
 let l=0;for(let j=2;j<=m;j++)l+=Math.log(j);
 let v=0,peak=0,terms=[0];
 for(let k=1;k<4000;k++){
  v+=2*Math.log(x/2)-Math.log(k)-Math.log(m+k);peak=Math.max(peak,v);terms.push(v);
  if(k>x&&v<peak-65)break;
 }
 return m*Math.log(x/2)-l+peak+Math.log(terms.reduce((a,b)=>a+Math.exp(b-peak),0))
}
for(const t of [.25,1,2,4,8,16,32,64,128,256,512])for(const m of [1,2,3,8,16,32,64,128,256,512]){
 const r=Math.exp(logI(m,t)-logI(m+1,t));
 assert.ok(r>=1-1e-7 && r<=1+2*(m+1)/t+1e-7);
 const rp=Math.exp(logI(m+2,t)-logI(m+1,t));
 assert.ok(Math.abs(r-rp-2*(m+1)/t)<1e-6*Math.max(1,r));
 numeric+=2
}
console.log(exact+" exact conjugation and shift bounds; "+numeric+" independent floating Bessel checks");
