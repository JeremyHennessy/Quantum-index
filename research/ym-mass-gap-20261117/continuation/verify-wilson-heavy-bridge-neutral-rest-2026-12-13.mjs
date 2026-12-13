import assert from "node:assert/strict";
const a=(x,y)=>x.map((v,i)=>v+y[i]), scale=(x,a)=>x.map(v=>a*v);
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
function mul([r,x,y,z],[s,a,b,c]){return [r*s-x*a-y*b-z*c,r*a+s*x+y*c-z*b,r*b+s*y+z*a-x*c,r*c+s*z+x*b-y*a]}
const inv=([r,x,y,z])=>[r,-x,-y,-z];
const quat=[];
for(let i=0;i<4;i++)for(const s of [-1,1])quat.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let i=0;i<16;i++)quat.push(Array.from({length:4},(_,j)=>((i>>j)&1)?0.5:-0.5));
const avg=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
const neq=(a,b,t=1e-14)=>assert.ok(Math.abs(a-b)<=t, a+" != "+b);
const directions=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const targets=[...quat,[3/5,4/5,0,0],[8/17,0,15/17,0]];
let haar=0,tangentPairs=0,relativeCross=0;
for(const u of targets){
 const w=quat.map(h=>dot(u,h));
 neq(avg(w),0);neq(avg(w.map(x=>x**2)),1/4);neq(avg(w.map(x=>x**3)),0);neq(avg(w.map(x=>x**4)),1/8);
 neq(avg(w.map(x=>(x*x-1/4)**2)),1/16);haar+=5;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const di=directions[i],dj=directions[j],a=targets[(i+8)%targets.length];
  // r -> A and r -> C both receive left multiplication at the common root.
  // d(A^{-1}C) on A and C are opposite. Confirm by independent quaternion products.
  const c=mul(a,u);
  const ax=mul(mul(inv(a),scale(di,-1)),c);
  const cy=mul(inv(a),mul(dj,c));
  const dA=quat.map(h=>dot(ax,h)),dC=quat.map(h=>dot(cy,h));
  const same=mul(inv(a),mul(di,c));
  neq(dot(ax,same),-1);neq(avg(dA.map((x,k)=>x*w[k])),0);neq(avg(dA.map((x,k)=>x*dC[k])),i===j?-1/4:0);tangentPairs+=3;
 }
}

for(const x of quat)for(const y of quat){
 const dX=directions.map(t=>2*mul(t,x)[0]),dY=directions.map(t=>2*mul(t,y)[0]);
 const phi=dot(dX,dY), f=4*x[0]*y[0];
 relativeCross+=phi*phi;
 neq(avg(quat.map(x=>dot(directions.map(t=>2*mul(t,x)[0]),dY)*4*x[0]*y[0])),0);
}
neq(relativeCross/(24*24),3);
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
let finite=0,dilation=0,parity=0;
for(const g of [0.3,1,2.5])for(const E of [0,2.5,5])for(const tau of [-0.15,0,0.1]){
 const history=[],dh=[];
 for(const L of [25,50,100,200]){
  const ex=exact(L,tau,g,E), ap=approx(L,tau,g,E);
  history.push(err(ex,ap));finite++;
  const step=1e-3;
  const derivative=(f)=>add(f(L,tau+step,g,E),f(L,tau-step,g,E),-1).map(r=>r.map(x=>x/(2*step)));
  dh.push(err(derivative(exact),derivative(approx)));dilation++;
 }
 assert.ok(history[0]>history[1]*10&&history[1]>history[2]*10&&history[2]>history[3]*10); assert.ok(dh[0]>dh[1]*8&&dh[1]>dh[2]*8&&dh[2]>dh[3]*8, JSON.stringify(dh));
 const {ep,em,D}=shape(tau,g,E);
 const R1=inverse(add(add(D,WQ,-em*g),QL,40*ep)), R2=inverse(add(add(D,WQ,em*g),QL,40*ep));
 neq(err(mulm(tr(WPP),mulm(R1,WPP)),mulm(tr(WPP),mulm(R2,WPP))),0);parity++;
}
console.log(JSON.stringify({haar,tangentPairs,gaussJointPairs:24*24,finite,dilation,parity}));
