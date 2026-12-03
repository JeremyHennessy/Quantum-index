// Preserve the based holonomy under a rooted gauge with mixed edge orientations.
const I=[1,0,0,0], inv=q=>[q[0],-q[1],-q[2],-q[3]];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const word=(...q)=>q.reduce(mul,I), err=(q,r)=>Math.hypot(...q.map((x,i)=>x-r[i]));
let sig=87324,count=0,max=0;
const u=()=>{sig=(Math.imul(1664525,sig)+1013904223)>>>0;return sig/4294967296;};
const q=()=>{const v=Array.from({length:4},()=>2*u()-1),r=Math.hypot(...v);return v.map(x=>x/r);};
for(let i=0;i<256;i++){
  const Q=Array.from({length:4},q),W=Array.from({length:4},q), V=W.map((w,j)=>mul(w,Q[j]));
  const g=[I,Q[0],word(Q[0],Q[1]),word(Q[0],Q[1],inv(Q[2]))];
  const qp=word(Q[0],Q[1],inv(Q[2]),inv(Q[3]));
  const canonicalTail=[0,1,3,0];
  const re=W.map((w,j)=>word(g[canonicalTail[j]],w,inv(g[canonicalTail[j]])));
  const actual=word(V[0],V[1],inv(V[2]),inv(V[3]));
  const reduced=word(re[0],re[1],inv(re[2]),qp,inv(re[3]));
  max=Math.max(max,err(actual,reduced));
  if(err(actual,reduced)>4e-14)throw Error("rooted group identity");
  ++count;
}
console.log(count+" rooted quaternion checks passed; max residual "+max+".");
