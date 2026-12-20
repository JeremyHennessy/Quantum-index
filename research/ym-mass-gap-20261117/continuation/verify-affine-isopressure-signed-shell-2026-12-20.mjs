import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
const c=(r=0,i=0)=>[r,i],zero=()=>c();
const add=([r,i],[s,j])=>c(r+s,i+j),mul=([r,i],[s,j])=>c(r*s-i*j,r*j+i*s),scale=(x,k)=>x.map(t=>k*t);
const mat=(n,fn)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>fn(i,j)));
const ket=(r,i)=>c(r,i), I=[[c(1),c()],[c(),c(1)]], X=[[c(),c(1)],[c(1),c()]], Y=[[c(),c(0,-1)],[c(0,1),c()]], Z=[[c(1),c()],[c(),c(-1)]];
const tensor=(a,b)=>mat(a.length*b.length,(i,j)=>mul(a[(i/b.length)|0][(j/b.length)|0],b[i%b.length][j%b.length]));
const eye=mat(8,(i,j)=>c(Number(i===j)));
const A=[tensor(tensor(X,I),I),tensor(tensor(Y,I),I),tensor(tensor(Z,X),I),tensor(tensor(Z,Y),I),tensor(tensor(Z,Z),X),tensor(tensor(Z,Z),Y)];
const sm=(a,b)=>mat(8,(i,j)=>add(a[i][j],b[i][j]));
const km=(a,k)=>mat(8,(i,j)=>scale(a[i][j],k));
const mm=(a,b)=>mat(8,(i,j)=>a[i].reduce((s,v,k)=>add(s,mul(v,b[k][j])),zero()));
const equals=(a,b)=>a.every((r,i)=>r.every(([x,y],j)=>x===b[i][j][0]&&y===b[i][j][1]));
const periodZero=km(eye,0),trace=a=>a.reduce((s,r,i)=>add(s,r[i]),zero());
for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 ok(equals(sm(mm(A[i],A[j]),mm(A[j],A[i])),km(eye,i===j?2:0)));
 ok(equals(A[i],mat(8,(r,s)=>[A[i][s][r][0],-A[i][s][r][1]])));
}
for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
 const d2=x*x+y*y+z*z;
 const D1=sm(sm(km(A[0],x),km(A[1],y)),km(A[2],z));
 const D2=sm(sm(km(A[3],x),km(A[4],y)),km(A[5],z));
 for(const [a,b] of [[3,4],[4,3],[5,12],[1,1],[3,5]]){
  const r2=a*a+b*b, U=sm(km(D1,a),km(D2,b)), P=sm(km(D2,r2),km(U,-b));
  ok(equals(mm(U,U),km(eye,r2*d2)));
  ok(equals(sm(mm(P,U),mm(U,P)),periodZero));
  ok(equals(mm(P,P),km(eye,a*a*r2*d2)));
  const S=sm(km(D1,a),km(D2,-b));
  const Sorth=sm(km(S,r2),km(U,-(a*a-b*b)));
  ok(equals(Sorth,km(P,-2*b)));
  ok(trace(mm(Sorth,Sorth))[0]===32*a*a*b*b*r2*d2);
  ok(trace(U)[0]===0 && trace(P)[1]===0);
 }
}
console.log(checks+" exact Clifford and signed amplitude checks");
