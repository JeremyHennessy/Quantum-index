// Node.js; numerical geometry checks (analytic proof in the companion note).
const ck=(v,s)=>{if(!v)throw Error(s)};
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const norm=a=>Math.hypot(...a);
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const adj=([a,b,c,d])=>[a,-b,-c,-d];
const unit=i=>Array.from({length:4},(_,j)=>+(i===j));
const exp=(i,t)=>unit(0).map((x,j)=>x*Math.cos(t)+unit(i+1)[j]*Math.sin(t));
const comm=(u,v)=>mul(mul(mul(u,v),adj(u)),adj(v));
const pairs=[[0,1],[0,2],[1,2]];
function eigen(H){
 let V=[0,1,2,3].map(unit);
 for(let l=0;l<80;l++){
  let p=0,q=1;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(Math.abs(H[i][j])>Math.abs(H[p][q]))[p,q]=[i,j];
  if(Math.abs(H[p][q])<1e-12)break;
  const phi=.5*Math.atan2(2*H[p][q],H[q][q]-H[p][p]),c=Math.cos(phi),s=Math.sin(phi);
  let R=[0,1,2,3].map(unit);R[p][p]=R[q][q]=c;R[q][p]=-s;R[p][q]=s;
  const col=(X,j)=>X.map(x=>x[j]); const Rp=R.map((_,p)=>col(R,p));
  const mult=(A,B)=>A.map(x=>B[0].map((_,j)=>dot(x,col(B,j))));
  H=mult(mult(Rp,H),R);V=mult(V,R);
 }
 return H.map((x,i)=>[x[i],V.map(v=>v[i])]).sort((a,b)=>a[0]-b[0]);
}
let cases=0,maxRelativeErr=0,maxRouteRatio=0;
for(let j=1;j<=28;j++){
 const theta=.3*(.88**j), shift=theta**4;
 for(const w of [[1,0,0],[1,-2,3],[-1,1,0]]){
  const U=[0,1,2].map(i=>exp(i,theta)),V=[0,1,2].map(i=>exp(i,theta+shift*w[i]));
  const A=pairs.map(([u,v])=>comm(U[u],U[v])),B=pairs.map(([u,v])=>comm(V[u],V[v]));
  const D=[0,1,2,3].map(i=>A.flatMap((u,k)=>sub(mul(u,unit(i)),mul(unit(i),B[k]))));
  const H=D.map(u=>D.map(v=>dot(u,v)/theta**4)),[[l0,P],[l1]]=eigen(H);
  ck(l1-l0>15&&l1-l0<45,"scaled good gap");
  for(let i=0;i<3;i++){
   const T=mul(mul(U[i],P),adj(V[i]));
   const ratio=Math.min(norm(sub(P,T)),norm(add(P,T)))/shift;
   ck(ratio<100,"transport cost scale");maxRouteRatio=Math.max(maxRouteRatio,ratio);
  }
  let S=[0,0,0,0];
  for(let i=0;i<3;i++)S=add(S,add(mul(U[i],adj(V[i])),mul(adj(U[i]),V[i])));
  const phase=2*w.reduce((s,x)=>s+Math.cos(shift*x),0);
  ck(Math.abs(S[0]-phase)<1e-12&&norm(S.slice(1))<1e-12,"balanced star");
  const relative=Math.abs((4*Math.sin(shift*w[0]/2)**2-4*Math.sin(shift*w[1]/2)**2)/shift**2-(w[0]**2-w[1]**2));
  maxRelativeErr=Math.max(maxRelativeErr,relative);cases++;
 }
}
console.log({cases,maxRouteRatio,maxRelativeErr});
