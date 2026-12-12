import assert from "node:assert/strict";
const almost=(x,y)=>assert.ok(Math.abs(x-y)<5e-10*Math.max(1,Math.abs(x),Math.abs(y)),[x,y].join(" versus "));
const index=(j,N)=>(j%N+N)%N;
let kernels=0,bands=0,innovations=0,plateaus=0;
for(let N=4;N<=38;N+=2)for(const x of [0,0.0001,0.01,0.1,0.5,1,2,4]){
 const theta=2*Math.PI/N,pair=k=>(Math.exp(-k*x)+Math.exp(-(N-k)*x))/(1+Math.exp(-N*x));
 for(const m of [0,1,2]){
   if(m>N/2)continue;
   const F=Array.from({length:N},(_,j)=>Math.cos(m*theta*j));
   const norm=F.reduce((s,f)=>s+f*f,0)/N;
   let raw=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)raw+=F[i]*F[j]*pair(index(i-j,N))/N**2;
   const stable=2*Math.sinh(x/2)**2+2*Math.sin(m*theta/2)**2;
   const form=x===0?(m===0?1:0):norm*Math.tanh(N*x/2)*Math.sinh(x)/(N*stable);
   almost(raw,form);kernels++;
   if(x===0 && m!==0){almost(raw,0);plateaus++;}
 }
}
for(const B of [0.6,1,2,6,10,50])for(const N of [4,8,24,64,128])for(const w0 of [0.05,0.2,0.9,2])for(const w1 of [w0,w0*1.2,w0*2]){
 const a=B/N;if(a*w1>1)continue;
 const lower=Math.tanh(B*w0/2)*w0/(2*B*(w1*w1+2*Math.PI**2/B**2));
 for(const w of [w0,(w0+w1)/2,w1]){
   const x=a*w,K=Math.tanh(B*w/2)*Math.sinh(x)/(2*N*(2*Math.sinh(x/2)**2+2*Math.sin(Math.PI/N)**2));
   assert.ok(K>=lower);bands++;
 }
}
for(const T of [[[4,1],[1,4]],[[4,1],[1,3]],[[5,1,1],[1,4,1],[1,1,3]]])for(const N of [4,6,8,10,12]){
 const n=T.length;if(n===3&&N>8)continue;
 const m=N/2,x=Array(N).fill(0),w=Array.from({length:N},(_,j)=>j===0||j===m?0:Math.sin(2*Math.PI*j/N));
 const V=Array.from({length:n},(_,j)=>3*j-1);
 const seams=new Map();let Z=0,first=0,second=0,clock=0;
 function go(j){
   if(j<N){for(let i=0;i<n;i++){x[j]=i;go(j+1);}return;}
   let p=1,A=0,D=0;
   for(let t=0;t<N;t++){p*=T[x[t]][x[(t+1)%N]];if(t>0&&t<m)A+=w[t]*V[x[t]];D+=w[t]*V[x[t]];}
   Z+=p;first+=p*D;second+=p*D*D;
   const key=x[0]*n+x[m],q=seams.get(key)??[0,0,0];q[0]+=p;q[1]+=p*A;q[2]+=p*A*A;seams.set(key,q);
 }
 go(0);
 for(const [p,e,e2] of seams.values())clock+=e2-e*e/p;
 almost(first/Z,0);almost(second/Z,2*clock/Z);innovations++;
}
console.log(JSON.stringify({native_period_kernels:kernels,nonzero_frequency_plateau_checks:plateaus,uniform_band_bound:bands,explicit_two_half_innovations:innovations}));
