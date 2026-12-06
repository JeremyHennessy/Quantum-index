import assert from 'node:assert/strict';
const n=5, zero=[0,0,0], plus=(a,b)=>a.map((x,i)=>x+b[i]), sc=(a,c)=>a.map(x=>c*x),dot=(a,b)=>a.reduce((g,z,i)=>g+z*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const det=(a,b,c)=>dot(a,cross(b,c));
const modes=[(31-Math.sqrt(129))/8,15/4,(31+Math.sqrt(129))/8].map((a,i)=>{let e=i===1?[1,0,-1]:[1,15/4-a,1];const h=Math.hypot(...e);return {a:Math.sqrt(a),e:sc(e,1/h)}});
const X=Array.from({length:n},(_,i)=>modes.map(({a,e})=>i===0||i===n-1?0:Math.sqrt(a/2)*e[i-1]));
const H=Array.from({length:n},(_,i)=>modes.map(({a,e})=>-(i===0?e[0]/4:i===n-1?e[2]/4:e[i-1])/Math.sqrt(2*a)));
function coef(k,x,y,h,leading=false){
 const B=h.map(a=>sc(a,-1)), V=[...h.map((a,i)=>i?plus(a,sc(h[i-1],-1)):a),sc(h.at(-1),-1)];
 const G=V.map((v,i)=>[...B.slice(0,i),v]);
 const dG=G.map((g,i)=>g.map((a,j)=>j===k&&j<i?B[k]:zero));
 const cm=[];
 for(let i=0;i<n;i++){
  const w=[sc(x[i],-1),...G[i].slice().reverse().map(z=>sc(z,-1)),y[i],...G[i+1]];
  const dw=[zero,...dG[i].slice().reverse().map(z=>sc(z,-1)),zero,...dG[i+1]];
  let s=0;
  // For leading scaled coefficient set ordinary tree arguments to zero:
  // only the x and y endpoint arguments can multiply the varied bottom.
  if(leading)for(let j=1;j<w.length;j++)if(j!==i+2)w[j]=zero;
  for(let j=0;j<w.length;j++)for(let l=j+1;l<w.length;l++)s-=det(h[i],dw[j],w[l])+det(h[i],w[j],dw[l]);
  cm.push(s);
 }
 return cm.reduce((a,b)=>a+b,0);
}

const L=Array.from({length:n},(_,k)=>coef(k,X,X,H,true));
const M=Array.from({length:3},(_,i)=>modes.map(o=>o.e[i]));
const R20=modes.reduce((z,o)=>z+o.e[2]*o.a*o.e[0],0);
const formula=2*det(...M)*modes.reduce((z,o)=>z/Math.sqrt(2*o.a),1)*R20;
assert.ok(Math.abs(L[2]-formula)<1e-14&&Math.abs(formula)>0.004);
assert.ok(L.every((a,i)=>i===2||Math.abs(a)<1e-14));
function solve(A,y){
 const a=A.map((r,i)=>[...r,y[i]]),n=y.length;
 for(let i=0;i<n;i++){const d=a[i][i];for(let j=i;j<=n;j++)a[i][j]/=d;for(let k=0;k<n;k++)if(i!==k){const c=a[k][i];for(let j=i;j<=n;j++)a[k][j]-=c*a[i][j];}}
 return a.map(r=>r[n]);
}
function finite(l){
 const w=[1,l,l,l,1],C=w.map((a,i)=>w.map((b,j)=>i===j?4:Math.abs(i-j)===1?-1:0));
 const A=C.map((r,i)=>r.map((v,j)=>v*Math.sqrt(w[i]*w[j]))),V=w.map((_,i)=>w.map((_,j)=>Number(i===j)));
 for(let k=0;k<300;k++){
  let p=0,q=1;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>Math.abs(A[p][q])){p=i;q=j;}
  if(Math.abs(A[p][q])<1e-16)break;
  const x=A[p][p],y=A[q][q],z=A[p][q],theta=.5*Math.atan2(2*z,y-x),c=Math.cos(theta),s=Math.sin(theta);
  for(let j=0;j<n;j++){
   const a=V[j][p],b=V[j][q];V[j][p]=c*a-s*b;V[j][q]=c*b+s*a;
   if(j!==p&&j!==q){const a=A[j][p],b=A[j][q];A[j][p]=A[p][j]=c*a-s*b;A[j][q]=A[q][j]=c*b+s*a;}
  }
  A[p][p]=c*c*x+s*s*y-2*c*s*z;A[q][q]=s*s*x+c*c*y+2*c*s*z;A[p][q]=A[q][p]=0;
 }
 const ix=w.map((_,i)=>i).sort((i,j)=>A[i][i]-A[j][j]).slice(0,3),x=[],y=[],h=[];
 for(const [j,i] of ix.entries()){
  const z=A[i][i],v=Math.sqrt(z/(z+4)),e=2*Math.asinh(Math.sqrt(z)/2),q=Math.exp(-e);
  const factor=Math.sign(modes[j].e.reduce((s,e,k)=>s+e*V[k+1][i],0));
  const c=w.map((w,i0)=>factor*V[i0][i]*Math.sqrt(v/w)),d=sc(c,Math.expm1(-e));
  x.push(c);y.push(sc(c,q));h.push(solve(C,d));
 }
 const tr=o=>w.map((_,i)=>o.map(a=>a[i]));
 return w.map((_,k)=>coef(k,tr(x),tr(y),tr(h))/l**.25);
}
const nums=[.005,.001,.0002,.00004,.000008,1e-6,1e-8].map(l=>({l,v:finite(l)}));
assert.ok(Math.abs(nums.at(-1).v[2]-formula)<6e-6);
const exactAbs=Math.sqrt(6)*Math.abs(formula);
console.log({leading:L,R20,formula,exactAbs,nums});
