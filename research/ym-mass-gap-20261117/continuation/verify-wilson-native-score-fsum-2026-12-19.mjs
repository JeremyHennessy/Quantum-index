import assert from "node:assert/strict";
let exact=0,floating=0;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const c=a%b;a=b;b=c}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const c=gcd(a,b);return [a/c,b/c]}
const z=q(0),one=q(1),add=(x,y)=>q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),sub=(x,y)=>q(x[0]*y[1]-x[1]*y[0],x[1]*y[1]),mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>q(x[0]*y[1],x[1]*y[0]);
const apt=(a,b,f)=>a.map((r,i)=>r.map((v,j)=>f(v,b[i][j])));
const sum=(a,b)=>apt(a,b,add),minus=(a,b)=>apt(a,b,sub);
const scale=(a,x)=>a.map(r=>r.map(y=>mul(x,y)));
const prod=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>add(s,mul(v,b[i][j])),z)));
const diag=a=>a.map((v,i)=>a.map((_,j)=>i===j?v:z));
const tx=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const eq=(a,b)=>{assert.deepEqual(a,b);exact++};
for (let a=1n;a<=9n;a++)for(let b=1n;b<=9n;b++){
 const R=[[q(a),q(b,3),q(-1,4)],[q(b,3),q(a+b,2),q(3,5)],[q(-1,4),q(3,5),q(b)]];
 const ms=[q(1,a+1n),q(2,b+3n),q(3,a+b+5n)],M=diag(ms),I=diag(ms.map(x=>div(one,x))),M2=prod(M,M);
 const P=prod(I,prod(R,M)),Q=prod(M,prod(R,I));
 eq(Q,tx(P));
 const E=scale(sum(P,Q),q(1,2)),Z=scale(minus(P,Q),q(1,2)), br=minus(prod(E,Z),prod(Z,E));
 const direct=prod(I,prod(minus(sum(prod(R,prod(R,M2)),prod(M2,prod(R,R))),scale(prod(R,prod(M2,R)),q(2))),I));
 eq(direct,sum(scale(prod(Z,Z),q(4)),scale(br,q(2))));
}
for(let a=0;a<30;a++)for(const masks of [[1,2,4],[1,2,3],[3,4,8],[3,8,9],[1,2,4,8,16,32]]){
 // A plaquette-type sparse shift and two diagonal operators on bit labels.
 const n=2**masks.length, S=n-1;
 const D=(v,k)=>(k+3)*((v>>k)&1);
 for(let p=0;p<n;p++)for(let k=0;k<masks.length;k++)for(let l=0;l<masks.length;l++){
  const f=(p^(a&S))&S,d=D(f,k)-D(p,k),e=D(f,l)-D(p,l), entry=((p+f)%5)-2;
  const first=(D(f,k)*entry-entry*D(p,k));
  const double=D(f,l)*first-first*D(p,l);
  eq(double,d*e*entry);
 }
}
function score(m,t){
 let x=0,log=[0],peak=0;
 for(let k=1;k<2600;k++){x+=2*Math.log(t/2)-Math.log(k)-Math.log(m+k);peak=Math.max(x,peak);log.push(x);if(k>t&&x<peak-65)break}
 let a=0,b=0;
 for(let k=0;k<log.length;k++){let y=Math.exp(log[k]-peak);a+=y;b+=k*y}
 return m+2*b/a
}
for(const t of [.001,.1,.5,1,2,4,8,16,32,64,128,256,512]){
  for(const m of [1,2,3,4,8,16,32,64,128,256,512,850]){
   const d=score(m+1,t)-score(m,t);
   assert.ok(d>=-1e-9&&d<=1+1e-9);
   floating++;
  }
}
console.log(exact+" exact matrix/shift checks; "+floating+" floating direct-series checks");
