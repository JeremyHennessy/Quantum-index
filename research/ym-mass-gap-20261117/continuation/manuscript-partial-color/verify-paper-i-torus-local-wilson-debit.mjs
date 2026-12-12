import assert from "node:assert/strict";
const eps=2e-12;
const I=(n,x)=>{n=Math.abs(n);if(x===0)return n===0?1:0;
 let t=1;for(let j=1;j<=n;j++)t*=x/(2*j);
 let s=t;for(let k=1;k<2500;k++){t*=x*x/(4*k*(k+n));s+=t;if(t<5e-17*s)break;}return s;
};
const z=x=>Math.exp(-x)*I(0,x), ratio=(n,x)=>I(n,x)/I(0,x);
const le=(x,y,t=eps)=>assert(x<=y+t*Math.max(1,Math.abs(x),Math.abs(y)),JSON.stringify([x,y]));
let scalarPairs=0,nativeRatio=0,quadrature=0,sourceControls=0,unshifted=0,words=0;
const B=[0,.01,.07,.3,1,2,6,11,22,55,100,175];
for(let n=0;n<=55;n++)for(let j=1;j<B.length;j++){le(ratio(n,B[j-1]),ratio(n,B[j]));scalarPairs++;}
const mapKey=a=>a.join(",");
const unpack=s=>s.split(",").map(Number);
function dual(terms,source=[[1,[0,0]]],n=16){
 let prior=new Map(source.map(([w,k])=>[mapKey(k),w]));
 for(const {ch,b} of terms){
  const next=new Map(),a=Array.from({length:2*n+1},(_,j)=>ratio(j-n,b));
  for(const [str,v] of prior){const k=unpack(str);for(let m=-n;m<=n;m++){
   const c=a[m+n];if(c<1e-21)continue;
   const q=mapKey(k.map((x,i)=>x+m*ch[i]));next.set(q,(next.get(q)||0)+v*c);
  }}prior=next;
 }
 return (prior.get("0,0")||0)*terms.reduce((v,{b})=>v*z(b),1);
}
function quad(terms,source,m=96){
 let x=0;for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  const v=[i*2*Math.PI/m,j*2*Math.PI/m];
  x+=source(v)*Math.exp(-terms.reduce((s,{b,ch})=>s+b*(1-Math.cos(ch[0]*v[0]+ch[1]*v[1])),0));
 }return x/(m*m);
}
const sp=[[1,[0,0]],[.2,[2,1]],[.2,[-2,-1]]];
const sf=v=>1+.4*Math.cos(2*v[0]+v[1]);
for(let t=0;t<22;t++){
 const terms=[[1,0],[0,1],[1,-1],[2,1],[-1,-2],[0,2]].slice(0,3+t%4).map((ch,j)=>({ch,b:.15+((t*11+j*17)%33)/8}));
 const w=terms.map(({ch,b},j)=>({ch,b:b*(.35+((j+t)%4)*.21)}));
 const a=dual(terms,sp),b=dual(w,sp),aa=quad(terms,sf),bb=quad(w,sf);
 assert(Math.abs(a-aa)<1e-10&&Math.abs(b-bb)<1e-10);quadrature+=2;
 const fac=w.reduce((q,{b},j)=>q*z(b)/z(terms[j].b),1);
 le(b/a,fac);assert(b/a<fac-1e-9);nativeRatio++;
}
for(let k=1;k<=7;k++){
 const b=5*k,eta=.1;
 const bad=Math.exp(eta*b)*I(0,eta*b);
 const allowed=z((1-eta)*b)/z(b);
 assert(bad>allowed+1e-6);sourceControls++;
}
// Exact Abelian cube dual: integer plaquette circulation has one common
// signed flux when all six faces are present.  Contrast it to the product
// of six individual Haar prices and retain arbitrary face weights.
for(let h=0;h<65;h++){
 const b=Array.from({length:6},(_,j)=>.02+((j*13+17*h)%97)/7);
 const u=b.map((x,i)=>i%2?x:x*(.2+(h%4)*.22));
 const part=ls=>ls.reduce((a,b)=>a*z(b),1)*
 (1+2*Array.from({length:80},(_,j)=>ls.reduce((a,b)=>a*ratio(j+1,b),1)).reduce((a,b)=>a+b,0));
 le(part(u)/part(b),u.reduce((a,x,j)=>a*z(x)/z(b[j]),1));nativeRatio++;
}
// Original-period cyclic trace check in a finite Fourier section of an
// open compact U(1) square.  Four physical links contribute to each label.
const m=21,J=(m-1)/2,ix=Array.from({length:m},(_,i)=>i);
const make=f=>ix.map(i=>ix.map(j=>f(i,j))),mm=(A,B)=>make((i,j)=>ix.reduce((z,k)=>z+A[i][k]*B[k][j],0));
const tp=A=>make((i,j)=>A[j][i]),tr=A=>ix.reduce((a,i)=>a+A[i][i],0);
const eye=make((i,j)=>i===j?1:0), normp=(A,k)=>{const H=mm(A,tp(A));let X=eye;for(let i=0;i<k;i++)X=mm(X,H);return tr(X);};
for(const b of [1,2,4,8,12,18])for(const rho of [.55,1.3]){
 const K=ix.map(i=>Math.sqrt([b,.8*b,1.1*b,b].reduce((q,c)=>q*ratio(i-J,c),1)));
 const R=[];
 for(let d=0;d<m;d++){let q=0;for(let j=0;j<384;j++){const t=2*Math.PI*j/384;
  q+=Math.exp(-rho*b*(1-Math.cos(t)))*(1+.2*Math.cos(3*t))*Math.cos(d*t);}
  R.push(q/384);}
 const L=make((i,j)=>K[i]*R[Math.abs(i-j)]*K[j]);
 for(const k of [1,2,3,5])for(const [a,c] of [[0,0],[1,0],[J,1],[J,J]]){
  const W=make((i,j)=>Math.abs(i-J)<=a&&Math.abs(j-J)<=c?L[i][j]:0);
  const clean=normp(L,k),P=normp(W,k);
  assert(P>=0);le(P,clean);
  if(a===J&&c===J){assert(Math.abs(P-clean)<1e-14);unshifted++;}
  words++;
 }
}
console.log(JSON.stringify({scalarPairs,nativeRatio,quadrature,sourceControls,words,unshifted}));
