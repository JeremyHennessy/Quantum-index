import assert from "node:assert/strict";
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const diag=x=>x.map((v,i)=>x.map((_,j)=>i===j?v:0));
const add=(a,b,t=1)=>a.map((r,i)=>r.map((x,j)=>x+t*b[i][j]));
const mulm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,i)=>s+x*b[i][j],0)));
const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
function inverse(a){
 let b=a.map((r,i)=>r.concat(eye(a.length)[i]));
 for(let i=0;i<a.length;i++){
  let q=i;for(let j=i+1;j<a.length;j++)if(Math.abs(b[j][i])>Math.abs(b[q][i]))q=j;
  [b[q],b[i]]=[b[i],b[q]];const t=b[i][i];assert.ok(Math.abs(t)>1e-10);b[i]=b[i].map(x=>x/t);
  for(let j=0;j<a.length;j++)if(j!==i){const c=b[j][i];b[j]=b[j].map((x,k)=>x-c*b[i][k]);}
 }return b.map(r=>r.slice(a.length));
}
const QL=diag([3,3,3,8,8]), WPP=[[0.5,0],[0,0.5],[0,0],[0,0],[0,0]];
const WQ=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>(i===0&&j===3||i===3&&j===0||i===1&&j===4||i===4&&j===1)?0.5:0));
const G=[[0.75,-0.45]];
const oldK=[[2,0.2],[0.2,4]], oldV=[[1,0.35],[0.35,2]];
const shape=(tau,g,E)=>{
 const ep=Math.exp(tau),em=Math.exp(-tau);
 const T=add(diag([2*ep+(1+g)*em-E,4*ep+(2+g)*em-E]),[[0,ep*.2+em*.35],[ep*.2+em*.35,0]]);
 const D=diag([T[0][0]+3*ep,T[1][1]+3*ep,7*ep+g*em-E,10*ep+g*em-E,13*ep+g*em-E]);D[0][1]=D[1][0]=T[0][1];
 for(let i=0;i<2;i++){D[i][2]=D[2][i]=2*ep*G[0][i];}
 return {ep,em,T,D,He:add(D,WQ,-em*g)};
};
const exact=(lambda,tau,g,E)=>{
 const {ep,em,T,He}=shape(tau,g,E),R=inverse(add(He,QL,lambda*ep));return add(T,mulm(tr(WPP),mulm(R,WPP)),-( (em*g)**2 ));
};
const approx=(lambda,tau,g,E)=>{
 const {ep,em,T}=shape(tau,g,E),L=lambda*ep,B=add(T,eye(2),3*ep);
 let third=add(mulm(B,B).map(row=>row.map(x=>x/108)),mulm(tr(G),G),ep*ep/27);
 third=add(third,eye(2),(em*g)**2/1152);
 const M=add(add(diag([1/(12*L),1/(12*L)]),B,-1/(36*L*L)),third,1/L**3);
 return add(T,M,-( (em*g)**2 ));
};
const err=(x,y)=>Math.max(...add(x,y,-1).flat().map(Math.abs));

const norm=E=>add(oldV,eye(2),E);
const scale=(A,x)=>A.map(r=>r.map(v=>v*x));
const He=(L,g,E)=>add(shape(0,g,E).He,QL,L);
const A=(g,E)=>shape(0,g,E).T;
const G2=mulm(tr(G),G);
function exact2(L,g,F,E){
 const u=norm(g),UQ=diag([u[0][0],u[1][1],2+g,u[0][0],u[1][1]]);
 UQ[0][1]=UQ[1][0]=UQ[3][4]=UQ[4][3]=u[0][1];
 const BF=add(UQ,WQ,-g), rF=inverse(He(L,g,F)),rE=inverse(He(L,g,E));
 const l=mulm(tr(WPP),mulm(add(rF,rE),WPP));
 const double=mulm(tr(WPP),mulm(rF,mulm(BF,mulm(rE,WPP))));
 return add(add(u,l,-g*g),double,g*g);
}
function approx2(L,g,F,E){
 const u=norm(g),B=add(A(g,E),eye(2),3),C=add(A(g,F),eye(2),3);
 let third=scale(add(add(mulm(B,B),mulm(C,C)),add(mulm(C,u),mulm(u,B))),1/108);
 third=add(add(third,G2,2/27),eye(2),g*g/288);
 return add(add(add(u,eye(2),-g*g/(6*L)),add(add(B,C),u),g*g/(36*L**2)),third,-g*g/L**3);
}
let expansions=0,symmetry=0,residue=0,angularSign=0,thermal=0,pressure=0;
for(const g of [0.3,1,2.5])for(const [F,E] of [[0,0],[3,0],[5,1],[9,6],[17,7],[25,18]]){
 const errs=[];
 for(const L of [50,100,200,400]){
  const x=exact2(L,g,F,E),y=approx2(L,g,F,E);
  assert.ok(err(x,tr(exact2(L,g,E,F)))<1e-13,"two anchors transpose");
  errs.push(err(x,y));symmetry++;expansions++;
 }
 assert.ok(errs[0]>10*errs[1]&&errs[1]>10*errs[2]&&errs[2]>10*errs[3],"fourth order residual");
}
for(const g of [0.3,1,2.5])for(const E of [0,2,4]){
 const L=500, mid=approx(L,0,g,E),v=approx2(L,g,E,E);
 const a=exact(L,0,g,E),x=exact2(L,g,E,E);
 const two=add(a,x,-2), approxBoth=add(mid,v,-2);
 assert.ok(err(two,approxBoth)<(g*g*50+0.2)/L**4,"anchored source and unequal-energy proxy are not identical");
 residue++;
}
for(const g of [0.7,1.4,2.2])for(const E of [0,2,4]){
 const L=180,at=G[0][1];
 const signedOff=-2*exact2(L,g,E+0.3,E)[0][1];
 const signedAnchor=exact(L,0,g,E)[0][1]-2*exact2(L,g,E,E)[0][1];
 G[0][1]=-at;
 const otherOff=-2*exact2(L,g,E+0.3,E)[0][1];
 const otherAnchor=exact(L,0,g,E)[0][1]-2*exact2(L,g,E,E)[0][1];G[0][1]=at;
 const m=2*G[0][0]*at*g*g/L**3;
 assert.ok(Math.abs((signedOff-otherOff)/m-4/27)<0.012,"original off-diagonal bridge coefficient");
 assert.ok(Math.abs((signedAnchor-otherAnchor)/m-1/9)<0.012,"common anchor retains Schur term");
 angularSign++;
}
for(const B of [0.1,0.25,1,4])for(const M of [5,9,17,40])for(const l of [4,10,20]){
 const x=Array.from({length:M},(_,i)=>i*(i+2)/7),a=[...x].map(y=>Math.exp(-B*y)),D=a.reduce((u,v)=>u+v);
 let hot=0,weight=0;
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
  const mark=1/(1+Math.abs(i-j));
  const val=mark**2/D*Math.sqrt(a[i]*a[j]);
  if(x[i]>=l||x[j]>=l)hot+=val;
  weight+=val;
 }
 const z=x.reduce((v,x)=>v+Math.exp(-B*x/4),0);
 const col=Math.max(...x.map((_,i)=>x.reduce((a,_,j)=>i===j?a:a+1/(1+Math.abs(i-j))**2,0)));
 assert.ok(hot<=col*Math.exp(-B*l/4)*z/D+1e-15,"true hot endpoint union and column sum");
 assert.ok(z<=x.reduce((v,x)=>v+Math.exp(-0.1*x/4),0)+1e-15,"fixed temperature reference");
 thermal++;pressure++;
}
console.log(JSON.stringify({expansions,symmetry,residue,angularSign,thermal,pressure}));
