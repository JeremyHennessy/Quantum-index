// Exact finite checks of the third/fourth signed-source coefficients, and
// an independent geometric enumeration of fundamental eight-link resonances.
// Node >=18, zero dependencies. This is not a finite truncation of the Wilson law.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d]}
const sum=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>[-x[0],x[1]],mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]);
const ck=(a,msg)=>{if(!a)throw Error(msg)};
const blank=n=>Array.from({length:n},()=>Array.from({length:n},()=>q(0)));
const map=(a,f)=>a.map((r,i)=>r.map((v,j)=>f(v,i,j)));
const madd=(a,b)=>map(a,(v,i,j)=>sum(v,b[i][j]));
const msub=(a,b)=>map(a,(v,i,j)=>sum(v,neg(b[i][j])));
const scalar=(a,z)=>map(a,x=>mul(x,z));
const mm=(a,b)=>map(a,(_,i,j)=>a[i].reduce((s,x,k)=>sum(s,mul(x,b[k][j])),q(0)));
const ab=(a,b)=>msub(mm(a,b),mm(b,a));
const nullp=a=>a.every(row=>row.every(x=>x[0]===0n));
const diag=(a,e)=>map(a,(v,i,j)=>e[i]===e[j]?v:q(0));
const inv=(a,e)=>map(a,(v,i,j)=>e[i]===e[j]?q(0):mul(v,q(1,e[i]-e[j])));
const make=(n,R)=>Array.from({length:R+1},()=>blank(n));
function pcomm(x,y,R){
 const z=make(x[0].length,R);
 for(let i=0;i<=R;i++)for(let j=0;j<=R-i;j++)if(!nullp(x[i])&&!nullp(y[j]))z[i+j]=madd(z[i+j],ab(x[i],y[j]));
 return z;
}
function pull(x,A,R){
 let z=x.slice(),w=x,fact=1n;
 for(let k=1;k<=R;k++){w=pcomm(w,A,R);fact*=BigInt(k);for(let i=0;i<=R;i++)z[i]=madd(z[i],scalar(w[i],q(1,fact)));}
 return z;
}
function form(e,V,R){
 const n=e.length,K=blank(n),A=make(n,R),H=make(n,R),kin=make(n,R);
 for(let i=0;i<n;i++)K[i][i]=q(e[i]);H[0]=K;H[1]=V;kin[0]=K;
 for(let t=1;t<=R;t++){
  const C=pull(H,A,t)[t]; A[t]=scalar(inv(C,e),q(-1));
 }
 const hd=pull(H,A,R),kd=pull(kin,A,R);
 for(let t=1;t<=R;t++){
  ck(nullp(msub(hd[t],diag(hd[t],e))),"nonzero grade survived");
  ck(nullp(madd(A[t],map(A[t],(_,i,j)=>A[t][j][i]))),"non-skew generator");
 }
 ck(nullp(diag(madd(kd[2],hd[2]),e)),"quadratic source cancellation failed");
 return {hd,kd};
}

const show=x=>x.map(String).join("/");
let count=0, changed=0;
for(let t=0;t<16;t++){
 const e=[0,0,0,2,3,5], n=e.length;
 const V=map(blank(n),(_,i,j)=>{
   if(i<3&&j<3)return i===j&&i===2?q(2):q(0);
   return q(((i+j+2)*(t+1)+i*j*3)%13-6);
 });
 const {hd,kd}=form(e,V,4);
 ck(nullp(diag(madd(kd[3],scalar(hd[3],q(2))),e)),"top cubic kinetic slope");
 const pick=f=>f.slice(0,3).map(r=>r.slice(0,3));
 const D1=pick(hd[1]),D2=pick(hd[2]),D3=pick(hd[3]);
 const es=[0,0,2], H=make(3,2), A=make(3,2), Z=make(3,3), AA=make(3,3);
 H[0]=D1;H[1]=D2;H[2]=D3;
 for(let k=1;k<=2;k++)A[k]=scalar(inv(pull(H,A,k)[k],es),q(-1));
 const eff=pull(H,A,2);
 Z[1]=D1;Z[3]=scalar(D3,q(-1)); AA[1]=A[1];AA[2]=A[2];
 const z=pull(Z,AA,3);
 const target=map(D3,(w,i,j)=>sum(w,i<2&&j<2?mul(q(-1,2),mul(D2[i][2],D2[2][j])):q(0)));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  ck(show(eff[2][i][j])===show(target[i][j]),"same-slope virtual term");
  ck(show(z[3][i][j])===show(neg(target[i][j])),"same-slope source");
  if(show(target[i][j])!==show(D3[i][j]))changed++;
  count+=2;
 }
}
ck(changed>0,"virtual slope correction disabled");
// Actual 6-loop cube geometry, not a sampled recoupling or harmonic expansion.
const I=[0,1,2], V=Array.from({length:8},(_,i)=>i);
const num=(x)=>((x&1)>0?1:0)+((x&2)>0?1:0)+((x&4)>0?1:0);
const edge=(a,b)=>a<b?a+":"+b:b+":"+a;
const edges=[];
for(let i=0;i<8;i++)for(const a of I)if(!(i>>a&1))edges.push(edge(i,i^(1<<a)));
const loopMap=new Map, faces=[];
for(let a=0;a<3;a++)for(let k=0;k<2;k++)faces.push(edges.filter(e=>e.split(":").every(i=>(+i>>a&1)===k)));
for(let start=0;start<8;start++){
 function walk(a,P){
  if(P.length===6){
   if(num(a^start)!==1)return;
   const E=P.map((x,i)=>edge(x,P[(i+1)%6])).sort(),omit=V.filter(v=>!P.includes(v));
   const chi=E.reduce((p,e)=>{const [x,y]=e.split(":").map(Number),s=x^y;
     const i=I.find(i=>s===(1<<i));return p*(-1)**num(x&((1<<i)-1));},1);
   loopMap.set(E.join("|"),{E,omit,chi});return;
  }
  for(const x of I){const b=a^(1<<x);if(!P.includes(b))walk(b,[...P,b]);}
 }
 walk(start,[start]);
}
const anti=[...loopMap.values()].filter(x=>(x.omit[0]^x.omit[1])===7),
 chair=[...loopMap.values()].filter(x=>(x.omit[0]^x.omit[1])!==7);
const incidence=anti.map(a=>chair.map(b=>Number(faces.some(f=>
 [...a.E,...b.E].filter(e=>a.E.includes(e)!==b.E.includes(e)).sort().join("|")===f.slice().sort().join("|")))));
ck(anti.length===4&&chair.length===12&&anti.every(a=>a.chi===-1)&&chair.every(a=>a.chi===1),"exact loop chirality");
for(let i=0;i<4;i++)for(let j=0;j<4;j++)ck(incidence[i].reduce((v,x,k)=>v+x*incidence[j][k],0)===(i===j?6:2),"cube rank");
const productChars=anti.map(x=>{const p=x.omit[0];return [[0,1],[0,2],[1,2]].map(([i,j])=>(p>>i&1)===(p>>j&1)?1:-1);});
for(let i=0;i<3;i++)for(let j=0;j<3;j++)ck(productChars.reduce((w,p)=>w+p[i]*p[j],0)===(i===j?4:0)&&productChars.reduce((w,p)=>w+p[i],0)===0,"body-diagonal representation");
const axesSigns=[0,1,2].map(i=>[[0,1],[0,2],[1,2]].map(e=>e.includes(i)?-1:1));
ck(String(axesSigns[1])==="-1,1,-1"&&String(axesSigns[2])==="1,-1,-1","axis little group characters");
console.log({uniformCoefficientChecks:count,nonzeroSlopeRotationEntries:changed,actualCubeLoops:loopMap.size,antiNegative:anti.length,chairPositive:chair.length,rankOnAnti:4,zeroSlopeChairDimension:8,bodyDiagonalBasis:productChars});
