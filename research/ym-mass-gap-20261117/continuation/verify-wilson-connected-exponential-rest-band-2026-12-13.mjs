import assert from "node:assert/strict";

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
const models=[
 {k:[0,0,3,8],V:(i,j)=>r([[1,2,3,0],[2,-1,0,4],[3,0,3,1],[0,4,1,0]][i][j],4),n:7},
 {k:[0,3,3,8,15],V:(i,j)=>r([[1,-2,0,1,0],[-2,2,3,1,-1],[0,3,0,1,2],[1,1,1,-1,2],[0,-1,2,2,4]][i][j],5),n:7},
 {k:[0,12,32,60,96,140],V:(i,j)=>r(i===j?2:Math.abs(i-j)===1?-1:0,2),n:8}
];
let blockChecks=0, coefficientChecks=0, residualChecks=0, independentProducts=0;
for(const {k,V:at,n} of models){
 d=k.length;
 const K=mat((i,j)=>i===j?r(k[i]):z),V=mat(at),Ek=A=>mat((i,j)=>k[i]===k[j]?A[i][j]:z);
 const G=A=>mat((i,j)=>k[i]===k[j]?z:times(A[i][j],r(1,k[i]-k[j])));
 const H=zero(n),Kp=zero(n);H[0]=K;H[1]=V;Kp[0]=K;
 const A=zero(n);
 for(let j=1;j<=n;j++)A[j]=G(Lie(A.slice(0,j+1),H.slice(0,j+1),j,1)[j]);
 const Y=Exp(A,n,1),Yi=Exp(A,n,-1);
 const D=Lie(A,H,n,1),Q=Lie(A,Kp,n,-1);
 const Dp=prod(prod(Y,H,n,mul),Yi,n,mul),Qp=prod(prod(Yi,Kp,n,mul),Y,n,mul);
 for(let j=0;j<=n;j++){
   assert.ok(eq(D[j],Dp[j])&&eq(Q[j],Qp[j]));independentProducts+=2;
   assert.ok(eq(D[j],Ek(D[j]))&&eq(Q[j],tr(Q[j])));blockChecks+=2;
   assert.ok(eq(A[j],scl(tr(A[j]),r(-1))));coefficientChecks++;
 }
 const T=ad(V,scl(Ek(V),r(-1))),A1=G(V),U2=scl(Ek(br(T,A1)),r(1,2));
 assert.ok(eq(Q[1],T)&&eq(Q[2],ad(br(A1,Ek(V)),U2)));coefficientChecks+=2;
 const C0=prod(H,Q,n,br);
 for(const b of C0){assert.ok(eq(b,Z()));coefficientChecks++;}
 for(let m=2;m<=n;m++){
   const Hp=[...H,...zero(0)],Qm=zero(n+1);for(let j=0;j<=m;j++)Qm[j]=Q[j];
   const C=prod(Hp,Qm,n+1,br);
   for(let j=0;j<=n+1;j++){assert.ok(eq(C[j],j===m+1?br(V,Q[m]):Z()));residualChecks++;}
 }
}
let binomialChecks=0,windowChecks=0;
for(let j=2;j<=160;j++){
 let b=1n;for(let i=1;i<j;i++){b=b*BigInt(j+1-i)/BigInt(i);assert.ok(b>=BigInt(j));binomialChecks++;}
}
for(const C of [1,4,17,80])for(const s of [15,30,90,250,500]){
 const x=1/(4*C*s+0.1),m=Math.floor(1/(4*C*x));
 assert.ok(m===s&&C*x*(m+1)<0.5);
 const logTerm=(m+1)*Math.log(C*x)+Array.from({length:m+1},(_,i)=>Math.log(i+1)).reduce((a,b)=>a+b,0);
 assert.ok(logTerm<-(m+1)*Math.log(2));
 assert.ok(-Math.log(2)/(4*C*x)>=logTerm);windowChecks++;
}
console.log(JSON.stringify({blockChecks,coefficientChecks,residualChecks,independentProducts,binomialChecks,windowChecks}));
