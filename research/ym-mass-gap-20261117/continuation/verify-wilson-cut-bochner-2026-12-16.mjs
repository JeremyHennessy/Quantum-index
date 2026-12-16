// Independent compact-plaquette directional Hessian and conditional-score checks.
let n=0;
function ok(x){if(!x)throw Error('failed '+n);n++;}
let state=173;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2**32)*2-1;
const d=(a,b)=>a.reduce((u,x,i)=>u+x*b[i],0);
const scale=(a,b)=>a.map(x=>x*b), add=(...a)=>a[0].map((_,i)=>a.reduce((s,b)=>s+b[i],0));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const cj=([a,b,c,d])=>[a,-b,-c,-d];
const jet=(u,v,t)=>{let r=Math.sqrt(d(v,v));return mul([Math.cos(r*t),...v.slice(1).map(x=>x*Math.sin(r*t)/r)],u);};
for(let j=0;j<800;j++){
 let U=Array.from({length:4},()=>{let q=Array.from({length:4},rnd);return scale(q,1/Math.sqrt(d(q,q)));});
 let W=Array.from({length:4},()=>[0,rnd(),rnd(),rnd()]);
 let bits=(j%16);
 let q=[[1,0,0,0],[0,0,0,0],[0,0,0,0]];
 for(let i=0;i<4;i++){
  let r=[U[i],mul(W[i],U[i]),scale(U[i],-d(W[i],W[i]))];
  if(bits&(1<<i))r=r.map(cj);
  q=[mul(q[0],r[0]),add(mul(q[1],r[0]),mul(q[0],r[1])),add(mul(q[2],r[0]),scale(mul(q[1],r[1]),2),mul(q[0],r[2]))];
 }
 let val=t=>U.reduce((a,u,i)=>mul(a,(bits&(1<<i))?cj(jet(u,W[i],t)):jet(u,W[i],t)),[1,0,0,0])[0], t=0.0003;
 ok(Math.abs(q[2][0])<=4*W.reduce((a,w)=>a+d(w,w),0)+1e-12);
 ok(Math.abs((val(t)+val(-t)-2*val(0))/(t*t)-q[2][0])<0.00002);
}
// Independent Gaussian quadrature, exact through degree five algebraically, checked in floating point.
const pts=[[-Math.sqrt(3),1],[0,4],[Math.sqrt(3),1]];
for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let t=-3;t<=3;t++)for(let u=-3;u<=3;u++){
 const r=[b-2,c-2], M=[[t,u],[u,c-2]], C=[t+1,c-1];
 let a=0, m=0, cov=0, norm=0;
 for(let [x,i] of pts)for(let [y,j] of pts)for(let [z,k] of pts){
  let w=[C[0]+M[0][0]*x+M[0][1]*y,C[1]+M[1][0]*x+M[1][1]*y], wt=i*j*k/216;
  let outer=M[0][0]+M[1][1]-d(w,[x,y]), inner=outer+d(r,w)*z;
  a+=wt*inner**2;m+=wt*outer**2;cov+=wt*d(r,w)**2;norm+=wt*d(w,w);
 }
 ok(Math.abs(a-m-cov)<1e-8);
 ok(Math.abs(a-norm-cov-(M[0][0]**2+2*M[0][1]**2+M[1][1]**2))<1e-8);
 // Certain projected scores are genuinely nonzero, while the unobserved all-zero coupling is also retained.
 ok(b!==2||c!==2||cov===0);
}
console.log(n+' checks passed');
