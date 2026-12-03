// Deterministic normalized SU(2) conditional-mean test; no lattice simulation.
const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0),v2=x=>dot(x,x);
const add=(x,y)=>x.map((z,i)=>z+y[i]),scale=(x,t)=>x.map(z=>z*t);
const summed=(xs,d)=>xs.reduce(add,Array(d).fill(0));
function quadMinusK(b){
 // Radial y=b(1-z), then y=u^2, whose transformed density is smooth.
 // 1-k=4 E z/b by radial integration by parts; common factors cancel.
 let zsum=0,sum=0;
 const N=2048,s=Math.min(8,Math.sqrt(2*b));
 for(let i=0;i<=N;i++){
   const u=s*i/N, y=u*u, z=1-y/b;
   const w=(i===0||i===N?1:i%2?4:2)*Math.exp(-y)*u*u*Math.sqrt(Math.max(0,2-y/b));
   sum+=w;zsum+=w*z;
 }
 return 4*zsum/(b*sum);
}
function finite(X,B){
 const W=X.map(x=>[Math.sqrt(1-v2(x)/B),...scale(x,1/Math.sqrt(B))]);
 const S=summed(W,4), R=add(W[0],W[1]),sn=Math.sqrt(v2(S));
 const q=scale(S,1/sn);
 // Product R*conj(S/sn) has real dot and conserved squared norm.
 const L=v2(R)-dot(R,q)**2, h=quadMinusK(B*sn);
 return B*((1-h)*L+(.75*h)*v2(R));
}
let count=0, maxFine=0;
for(let n=0;n<96;n++){
 const X=Array.from({length:6},(_,i)=>Array.from({length:3},(_,j)=>Math.sin((13*n+17*i+29*j+3)*1.23)));
 const c=add(X[1],scale(summed(X.slice(1),3),-1/3));
 const x0=scale(c,-1.5);
 for(const e of [[0,0,0],[1,0,0],[0,1,0],[0,0,1]]){
   X[0]=add(x0,scale(e,1.5));
   const E=2+v2(e), a=Math.abs(finite(X,256)-E), b=Math.abs(finite(X,4096)-E);
   if(b>0.02 || b>a/8+1e-9)throw Error(JSON.stringify({n,e,a,b}));
   maxFine=Math.max(maxFine,b);count++;
 }
}
console.log(JSON.stringify({count,maxFine}));
