const ck=(ok,msg)=>{if(!ok)throw Error(msg)};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b};const g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b));
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const sum=l=>l.reduce(add,q(0)), str=([a,b])=>a+"/"+b, N=([a,b])=>Number(a)/Number(b);
const sq=a=>mul(a,a);
const mself=mul(q(1,4),add(q(1,6),q(-1,10))), mjoin=add(q(-1,48),q(-3,112)), mfar=q(-1,24);
const k=add(q(1,24),mjoin), d=q(3,2), eta=div(neg(mul(q(2),k)),d);
ck(same(mself,q(1,60))&&same(mjoin,q(-1,21))&&same(k,q(-1,168))&&same(eta,q(1,126)),"exact matrix coefficients");
let edge=[];
const vid=(x,y)=>4*y+x;
for(let y=0;y<=2;y++)for(let x=0;x<3;x++)edge.push([vid(x,y),vid(x+1,y)]);
for(let x=0;x<=3;x++)for(let y=0;y<2;y++)edge.push([vid(x,y),vid(x,y+1)]);
const loop=[],faces=[];
for(let x=0;x<3;x++)for(let y=0;y<2;y++){
 const vertices=[vid(x,y),vid(x+1,y),vid(x+1,y+1),vid(x,y+1)];
 faces.push([x,y]);loop.push(vertices.map((w,j)=>edge.findIndex(e=>e.includes(w)&&e.includes(vertices[(j+1)%4]))));
}
const canon=x=>x.slice().sort((a,b)=>a-b).join(',');
let supports=0, squares=0;
function walks(at,list){
 if(list.length===4){
  supports++;const degrees=Array(12).fill(0);
  for(const i of list)for(const v of edge[i])degrees[v]++;
  if(degrees.every(n=>n===0||n>=2)){squares++;ck(loop.some(l=>canon(l)===canon(list)),"unexpected kinetic cycle");}
  return;
 }
 for(let a=at;a<edge.length;a++)walks(a+1,[...list,a]);
}
walks(0,[]);ck(squares===6&&supports===2380,"plaquette energy-six support");
const linked=(i,j)=>i!==j&&loop[i].some(e=>loop[j].includes(e));
const M=faces.map((_,i)=>faces.map((_,j)=>i===j?add(mself,sum(faces.flatMap((_,l)=>l===i?[]:[linked(i,l)?mjoin:mfar]))):linked(i,j)?k:q(0)));
const A=M[0][0];
const D=faces.map(([x])=>x===1?d:q(0));
const T=faces.map(([x,y])=>x===1?q(0):y===x/2?d:neg(d));
const L=M.map((row,i)=>row.map((a,j)=>i===j?add(a,mul(eta,D[i])):a));
const basis=[[1,1,-2,-2,1,1],[1,-1,0,0,-1,1],[1,-1,-2,2,1,-1],[1,1,1,1,1,1],[1,-1,1,-1,1,-1],[1,1,0,0,-1,-1]];
const shifts=[neg(k),neg(k),mul(q(-3),k),mul(q(2),k),q(0),k];
const dot=(x,y)=>sum(x.map((j,i)=>mul(j,y[i]))), times=(A,x)=>A.map(r=>dot(r,x)), frac=x=>x.map(y=>q(y));
let exact=0;
for(let i=0;i<6;i++){
 const y=frac(basis[i]), ly=times(L,y), E=add(A,shifts[i]);
 for(let j=0;j<6;j++){ck(same(ly[j],mul(y[j],E)),"six exact eigenvectors");exact++;}
 for(let j=0;j<i;j++){ck(same(dot(y,frac(basis[j])),q(0)),"orthogonality");exact++;}
}
const P=frac(basis[0]), Q=frac(basis[1]), tr=(D,a,b)=>sum(D.map((v,i)=>mul(v,mul(a[i],b[i]))));
const diag=(v,X)=>div(tr(X,v,v),dot(v,v));
const slope=diag(P,D), magDiff=sub(div(dot(P,times(M,P)),dot(P,P)),div(dot(Q,times(M,Q)),dot(Q,Q)));
ck(same(slope,q(1))&&same(diag(Q,D),q(0))&&same(magDiff,neg(eta)),"crossing transversality and fixed-source contrast");
for(const j of [P,Q])ck(same(diag(j,T),q(0)),"odd perturbation diagonal");
const beta2=div(sq(tr(T,P,Q)),mul(dot(P,P),dot(Q,Q)));
ck(same(beta2,q(3,4))&&same(mul(q(-2),magDiff),q(1,63)),"physical first-order mixing and line strength");
const parityX=([x,y])=>faces.findIndex(([j,l])=>j===2-x&&l===y), parityY=([x,y])=>faces.findIndex(([j,l])=>j===x&&l===1-y);
let parityTests=0;
for(const g of [parityX,parityY])for(let i=0;i<6;i++){
 const a=g(faces[i]);ck(same(T[i],neg(T[a]))&&same(D[i],D[a]),"parity of literal stencils");
 ck(basis[0][i]===basis[0][a]&&basis[1][i]===-basis[1][a],"crossing parities");
 for(let j=0;j<6;j++){ck(same(L[i][j],L[a][g(faces[j])]),"symmetric block");parityTests++}
}
let rootChecks=0;
for(const U of [.1,.03,.01])for(const t of [.001,.0001,.00001])for(const B of [.25,1,3,6]){
 const off=N(beta2)**.5*t, E=6+6*U+N(add(A,neg(k)))*U*U, S=N(mul(q(-2),magDiff))*U*U;
 const gap=2*off,A2=S*S,Z=1+Math.exp(-B*(E-off))+Math.exp(-B*(E+off));
 const measured=Math.exp(-B*E)*A2/Z;
 ck(gap>0&&measured>0&&Math.abs(gap/t-Math.sqrt(3))<1e-12,"toy mixed eigenpair at full-scale coefficients");
 rootChecks++;
}
console.log(JSON.stringify({supports,squares,exact,parityTests,rawCrossing:shifts.map(str),eta:str(eta),beta2:str(beta2),stressAmplitude:str(mul(q(-2),magDiff)),rootChecks}));
