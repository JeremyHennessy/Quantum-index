// Reproduce first the original whole/odd clock, then noncommuting 2x2 comparisons.
// No simulation of the continuum law; numerical inequalities use explicit tolerances.
const ok=(x,m)=>{if(!x)throw Error(m)};
const plus=(z,w)=>[z[0]+w[0],z[1]+w[1]];
const neg=z=>[-z[0],-z[1]], sub=(z,w)=>plus(z,neg(w));
const mult=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]];
const scale=(z,x)=>[z[0]*x,z[1]*x], abs=z=>Math.hypot(...z);
const ph=t=>[Math.cos(t),Math.sin(t)];
const pow=(x,n,t)=>x===0?[0,0]:scale(ph(t*Math.log(x)),x**n);
let clocks=0,odd=0,symbols=0,traceIdentity=0,higher=0,errors=0,partition=0,signed=0,hard=0,zeros=0;
function clock(N,h,g){
 const m=h-2*g, l4=N-4*m, e2=N%2, u=Math.floor(N/2)-2*g, v=2*g;
 const j4=l4+e2, w4=4*m+j4;
 ok(l4>0&&u>=2*g&&v>=2*g&&4*u+4*v+2*w4===4*N,'full original clock');
 ok(4*u+2*j4===4*(N-2*h+2*g),'fixed source placement');
 ok(j4>=0&&(4*u+2*j4)%4===0,'odd fractional allocation pays real whole arc');
 return {m,l4,e2,u,v,j4};
}
for(let h=6;h<=98;h++)for(let g=1;g<=Math.floor(h/3);g++)for(let N=4*h+1;N<=4*h+25;N++){
 clock(N,h,g);clocks++;odd+=N%2;
}
for(const x of [0,.000003,.017,.28,.74,1])for(const y of [0,.000007,.019,.32,.71,1])for(const t of [-210,-31,-1,0,.6,16,90]){
 if(x===y)continue;
 const lhs=scale(sub(pow(x,2,t),pow(y,2,t)),1/(x-y));
 let rhs=plus(pow(x,1,t),pow(y,1,t));
 if(x*y>0){
  const q=Math.log(x/y), h=scale(sub([1,0],ph(-t*q)),1/(2*Math.sinh(q/2)));
  rhs=plus(rhs,scale(mult(ph(t*Math.log(x)),h),Math.sqrt(x*y)));
 }
 ok(abs(sub(lhs,rhs))<1e-10*(1+abs(lhs)),'mixed-basis exact symbol');symbols++;
}
function eigen([[a,b],[,d]]){
 const t=Math.atan2(2*b,a-d)/2,c=Math.cos(t),s=Math.sin(t),r=Math.hypot(a-d,2*b);
 return {l:[(a+d+r)/2,Math.max(0,(a+d-r)/2)],U:[[c,-s],[s,c]]};
}
const id=[[1,0],[0,1]];
function matElt(W,U,i,j){let z=0;for(let k=0;k<2;k++)for(let l=0;l<2;l++)z+=U[k][i]*W[k][l]*U[l][j];return z;}
function trace(spec,W,p,q,t){
 let z=[0,0];for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const {l,U}=spec,b=matElt(W,U,i,j),x=l[i],y=l[j];if(x*y===0)continue;
  z=plus(z,scale(ph(t*(Math.log(x)-Math.log(y))),x**p*y**q*b*b));
 }
 return z;
}
for(const h of [8,12,16,21])for(const N of [4*h+3,5*h+1,6*h+4]){
 const g=Math.floor(h/4),z=clock(N,h,g),{m,l4,u,v,j4}=z;
 for(const lam of [.07,.41,.89,1-1/(3*N)])for(const t of [0,.01,1,4,20,130]){
  const A={l:[1,lam],U:id},e=1/(48*N),theta=.71, c=Math.cos(theta),s=Math.sin(theta);
  const B=eigen([[1-e*c*c,-e*c*s],[-e*c*s,lam-e*s*s]]);
  ok(B.l[1]>0,'legitimate PSD cutoff');if(B.U[0][1]!==0)signed++;
  const M=[[.4,-1.12],[-1.12,.18]];
  const W=M.map((r,i)=>r.map(x=>x*A.l[i]**(j4/4)));
  const W0=[[1,0],[0,lam**((m*4+j4)/4)]];
  const Z=1+lam**N, ZB=trace(B,W0,u,v,0)[0];
  const original=trace(A,M,N-2*h+2*g,v,t);
  const moved=trace(A,W,u,v,t),modified=trace(B,W,u,v,t);
  ok(abs(sub(original,moved))<1e-12,'same positive spectral measure and orientation');traceIdentity++;
  // Actual 4 Schatten cost via symmetric Gram matrix.
  const Q=M.map((r,i)=>r.map(x=>x*A.l[i]**(l4/4)));
  const q00=Q[0][0]**2+Q[0][1]**2,q11=Q[1][0]**2+Q[1][1]**2,q01=Q[0][0]*Q[1][0]+Q[0][1]*Q[1][1];
  const J2=Math.sqrt((q00*q00+q11*q11+2*q01*q01)/Z);
  ok(abs(modified)/Z<=J2+1e-11,'source Hölder allocation');higher++;
  const delta=e/(Z**(1/N)), price=(u+v)*delta;
  ok(Math.abs(ZB/Z-1)<=price+1e-11&&ZB>0,'genuine unmarked hybrid normalizer');partition++;
  ok(abs(sub(scale(original,1/Z),scale(modified,1/ZB)))<=50*N*delta*J2*(1+Math.abs(t)/g)+1e-11,'normalized smooth characteristic price');errors++;
 }
}
for(let i=4;i<=16;i++){
 const a=1/8,w=.3,x=Math.exp(-a*w),y=Math.exp(-a*(w+10**(-i/2)));
 const M=[[0,1],[1,0]];
 const p=trace({l:[1,x],U:id},M,9,4,0),q=trace({l:[1,y],U:id},M,9,4,0);
 ok(y<x&&Math.abs(p[0]-q[0])<.1&&x**4>.8,'one closed band edge loses its positive atom');hard++;
 const nullspec={l:[1,0],U:id};
 ok(abs(trace(nullspec,M,9,4,i))===0,'zero legs removed without imaginary log');zeros++;
}
console.log(JSON.stringify({clocks,odd,symbols,traceIdentity,higher,errors,partition,signed,hard,zeros}));
