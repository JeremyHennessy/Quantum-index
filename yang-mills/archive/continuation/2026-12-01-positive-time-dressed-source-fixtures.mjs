// Two-channel finite positive-transfer fixtures (no Wilson spectrum inferred).
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const scale=(x,c)=>x.map(y=>y*c);
const sub=(x,y)=>x.map((t,i)=>t-y[i]);
const normalize=x=>scale(x,1/Math.sqrt(dot(x,x)));
const mat=(V,vals)=>V.map(w=>V.map(z=>dot(w,z.map((v,i)=>v*vals[i]))));
const minus=(A,B)=>A.map((w,i)=>sub(w,B[i]));
const eig=A=>{const d=Math.hypot(A[0][0]-A[1][1],A[0][1]+A[1][0]),t=A[0][0]+A[1][1];return [(t-d)/2,(t+d)/2];};
const map=(A,f)=>{const [l,h]=eig(A);if(h-l<1e-12)return [[f(l),0],[0,f(l)]];
 const a=(f(h)-f(l))/(h-l),b=f(l)-a*l;return A.map((row,i)=>row.map((v,j)=>a*v+(i===j?b:0)));};
let checked=0;
for(let k=1;k<=512;k++){
 const H=[0,Math.abs(Math.sin(k))*3,.2+Math.abs(Math.cos(k))*4];
 const x=normalize([1,.4*Math.cos(k),.7*Math.sin(3*k)]);
 const yy=[.3*Math.sin(2*k),1,Math.cos(3*k)],y=normalize(sub(yy,scale(x,dot(x,yy))));
 const V=[x,y],delta=.35,K=mat(V,H.map(E=>Math.exp(delta*E)));
 const Ln=map(K,t=>Math.log(t)/delta);
 if(eig(minus(Ln,mat(V,H)))[0]<-1e-10)throw Error("log Jensen");
 for(const s of [.05,.19,.35]){
  const L=mat(V,H.map(E=>Math.exp(-s*E))),R=map(K,v=>v**(-s/delta));
  if(eig(minus(L,R))[0]<-1e-10)throw Error("inverse power Jensen");
  checked++;
 }
}
console.log(JSON.stringify({channels:2,checked}));