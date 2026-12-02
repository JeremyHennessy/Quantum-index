/* Compact SU(2) and open geometry checks. Not a stationary Wilson simulation. */
const assert=(ok,m)=>{if(!ok)throw Error(m);};
const R=(v)=>Math.hypot(...v);
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
let state=0x976d14ce;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2**32);
const Q=()=>{const x=Array.from({length:4},()=>rnd()*2-1), n=R(x);return x.map(a=>a/n);};
for(let m=0;m<512;m++){
 const q=Array.from({length:6},Q), U=Q();
 const S=U.map((_,i)=>q.reduce((x,a)=>x+a[i],0)), s=R(S);
 const D=q.reduce((x,a)=>x+1-dot(U,a),0);
 let W=0;for(let j=0;j<6;j++)for(let k=j+1;k<6;k++)W+=1-dot(q[j],q[k]);
 assert(Math.abs(D-(6-s+s-dot(U,S)))<1e-12,"radial decomposition");
 assert(Math.abs(6-s-2*W/(6+s))<1e-12,"staple dispersion");
}
function Z(k){const m=4096,a=Math.sqrt(1+k),end=Math.min(Math.PI*a,24);let sum=0;for(let i=0;i<m;i++){
 const t=(i+.5)*end/m/a;
 sum+=Math.sin(t)**2*Math.exp(-2*k*Math.sin(t/2)**2);
}return 2/Math.PI*sum*end/(m*a);}
for(const k of [0,.01,.1,1,2,4,10,100,1e3,1e4,1e5,1e6]){
 for(const t of [.01,.04,.1,.25,.5,.75]){
  const log=Math.log(Z((1-t)*k)/Z(k));
  assert(log>=-1e-12&&log<=8*t+1e-12,"radial quotient uniform");
 }
}
const cells=(lo,hi)=>{const pts=[];for(let a=lo;a<=hi;a++)for(let b=lo;b<=hi;b++)for(let c=lo;c<=hi;c++)for(let d=lo;d<=hi;d++)pts.push([a,b,c,d]);return pts;};
const inc=(p,j)=>p.map((x,i)=>x+(i===j));
for(let n=2;n<=9;n++){
 const inside=p=>p.every(x=>0<=x&&x<n);
 const edges=cells(0,n-1).flatMap(x=>[0,1,2,3].filter(j=>x[j]<n-1).map(j=>[x,j]));
 const tree=new Set(edges.filter(([x,j])=>x.slice(j+1).every(v=>v===0)).map(([x,j])=>x+":"+j));
 const det=edges.filter(([x,j])=>!tree.has(x+":"+j)).sort(([x,j],[y,k])=>k-j||x.slice(j+1).reduce((a,b)=>a+b,0)-y.slice(k+1).reduce((a,b)=>a+b,0));
 const known=new Set(tree), chosen=new Set();
 for(const [x,j] of det){
  const k=x.findIndex((v,i)=>i>j&&v>0), p=x.map((v,i)=>v-(i===k));
  assert(known.has(p+":"+j)&&known.has(p+":"+k)&&known.has(inc(p,j)+":"+k),"triangular dependency");
  const id=p+":"+j+":"+k;assert(!chosen.has(id),"distinct face");chosen.add(id);known.add(x+":"+j);
 }
 assert(tree.size===n**4-1&&chosen.size===3*n**4-4*n**3+1,"matched open count");
 let crossing=0,interior=0;
 for(const x of cells(-1,n))for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const x1=inc(x,i),x2=inc(x,j),x3=inc(x1,j);
  const touches=[[x,x1],[x,x2],[x1,x3],[x2,x3]].some(([a,b])=>inside(a)&&inside(b));
  if(touches){if([x,x1,x2,x3].every(inside))interior++;else crossing++;}
 }
 assert(interior===6*n*n*(n-1)**2&&crossing===24*(n-1)*n*n,"crossing only surface faces");
}
console.log("512 quaternion, 72 radial-integral, and 8 exact open-box geometry cases passed");
