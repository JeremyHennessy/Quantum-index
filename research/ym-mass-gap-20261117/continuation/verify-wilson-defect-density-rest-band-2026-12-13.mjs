import assert from "node:assert/strict";
// Independent coefficient products and concrete cubic face/root bookkeeping.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function r(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const z=r(0),one=r(1),plus=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const times=(a,b)=>r(a[0]*b[0],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];

let d=0;
const mat=f=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const Z=()=>mat(()=>z), I=()=>mat((i,j)=>i===j?one:z), tr=A=>mat((i,j)=>A[j][i]);
const ad=(A,B)=>mat((i,j)=>plus(A[i][j],B[i][j]));
const scl=(A,s)=>mat((i,j)=>times(A[i][j],s));
const mul=(A,B)=>mat((i,j)=>A[i].reduce((v,a,k)=>plus(v,times(a,B[k][j])),z));
const br=(A,B)=>ad(mul(A,B),scl(mul(B,A),r(-1)));
const eq=(A,B)=>A.every((a,i)=>a.every((v,j)=>same(v,B[i][j])));

const zero=n=>Array.from({length:n+1},Z);
const prod=(A,B,n,fn)=>Array.from({length:n+1},(_,k)=>A.slice(0,k+1).reduce((m,a,i)=>ad(m,fn(a,B[k-i])),Z()));
const addPoly=(A,B)=>A.map((a,j)=>ad(a,B[j]));
const scalePoly=(A,s)=>A.map(a=>scl(a,s));
const Lie=(A,H,n,sign)=>{
 let P=H,T=H;
 for(let r0=1;r0<=n;r0++){T=scalePoly(prod(A,T,n,br),r(sign,r0));P=addPoly(P,T);}
 return P;
};
const Exp=(A,n,sign)=>{
 let P=zero(n),T=zero(n);P[0]=I();T[0]=I();
 for(let r0=1;r0<=n;r0++){T=scalePoly(prod(A,T,n,mul),r(sign,r0));P=addPoly(P,T);}
 return P;
};

function expansion(k,V,n){
 d=k.length;
 const K=mat((i,j)=>i===j?r(k[i]):z), G=A=>mat((i,j)=>k[i]===k[j]?z:times(A[i][j],r(1,k[i]-k[j])));
 const H=zero(n), Kp=zero(n), A=zero(n);
 H[0]=K;H[1]=V;Kp[0]=K;
 for(let j=1;j<=n;j++)A[j]=G(Lie(A.slice(0,j+1),H.slice(0,j+1),j,1)[j]);
 const Q=prod(prod(Exp(A,n,-1),Kp,n,mul),Exp(A,n,1),n,mul);
 return {K,H,Q};
}
let coeffs=0,nonzero=0,localCross=0,leading=0,exactTheta0=0;
for(const k of [[0,3,3,8],[0,12,12,32,60]]){
 d=k.length;const n=6;
 const V=mat((i,j)=>i===j?r(i+1,5):((i>>1)===(j>>1)?r(-1,3):z));
 const W=mat((i,j)=>i===j?r(1,3):((i>>1)!==(j>>1)&&Math.abs(i-j)<3?r(i+j+1,7):z));
 const before=expansion(k,V,n);
 for(const t of [z,r(1,7),r(1,2),one]){
  const U=ad(V,scl(W,t)),live=expansion(k,U,n);
  for(let m=2;m<=n-2;m++){
   const Qs=live.Q.map((q,j)=>j<=m?q:before.Q[j]);
   const residual=prod(live.H,Qs,n,br);
   for(let j=0;j<=n;j++){
    let expected=Z();
    if(j>=m+2)expected=scl(br(W,before.Q[j-1]),t);
    if(j===m+1)expected=ad(expected,ad(br(U,live.Q[m]),scl(br(V,before.Q[m]),r(-1))));
    assert.ok(eq(residual[j],expected));coeffs++;
    if(same(t,z)) {assert.ok(eq(residual[j],Z()));exactTheta0++;}
    if(j===m+1&&!eq(expected,Z()))leading++;
    if(j>m+1&&!eq(br(W,before.Q[j-1]),Z()))localCross++;
    if(j>m&&!eq(expected,Z()))nonzero++;
   }
  }
 }
}
let geometry=0,minIsland=Infinity,maxBridgeFraction=0;
for(const dims of [[4,4,5],[7,6,13],[17,20,9],[24,23,13],[25,22,27],[45,17,11]])for(const L of [2,3,4,5,8,13]){
 const cuts=dims.map(n=>Math.ceil(n/L));
 const half=dims.map((n,k)=>Array.from({length:n},(_,j)=>Math.floor(j*cuts[k]/n)));
 const plus=(u,i)=>u.map((j,t)=>t===i?(j+1)%dims[t]:j), cube=u=>u.map((x,i)=>half[i][x]).join(",");
 const c=new Map(),N=3*dims.reduce((a,b)=>a*b);let M=0;
 for(let a=0;a<dims[0];a++)for(let b=0;b<dims[1];b++)for(let e=0;e<dims[2];e++){
  const u=[a,b,e],g=cube(u);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    if(cube(plus(u,i))!==g||cube(plus(u,j))!==g){M++;continue;}
    c.set(g,(c.get(g)||0)+1);
  }
 }
 assert.equal([...c.values()].reduce((a,b)=>a+b,0)+M,N);
 assert.ok([...c.values()].every(n=>n<=3*L**3)&&M/N<=4/L+1e-12);geometry++;
 if(M)minIsland=Math.min(minIsland,M);maxBridgeFraction=Math.max(maxBridgeFraction,M/N);
}
let scaleChecks=0;
for(const D of [2,5,15,40])for(const m of [32,100,220]) {
 const x=1/(4*D*m+.1), c0=5,eta=Math.min(1/(256*Math.PI),Math.log(8)/(16*D*(1+Math.log(c0))));
 const n=Math.floor(eta/x), gamma=Math.log(2)/(8*D);
 if(n>0)assert.ok(n*Math.log(c0)-(m+1)*Math.log(8)<=-gamma/x);
 for(const N of [1000,100000,10000000])for(const bridge of [1,100]) {
   for(const theta of [.001,.3,1]) {
    const f=bridge/N, floor=theta*Math.sqrt(f)*Math.exp(-gamma/(2*x));
    const paid=theta*Math.sqrt(f)*Math.exp(-gamma/x)/floor;
    assert.ok(floor>0&&Math.abs(paid/Math.exp(-gamma/(2*x))-1)<1e-12);scaleChecks++;
   }
 }
}
assert.ok(nonzero>10&&leading>5&&localCross>5);
console.log(JSON.stringify({coeffs,nonzero,localCross,leading,exactTheta0,geometry,minIsland,maxBridgeFraction,scaleChecks}));
