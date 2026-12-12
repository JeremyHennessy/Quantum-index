// Independent finite arithmetic checks for the spread electric guard and native source limit.
// No simulated physical spectrum or external referee claim.
const need=(v,m)=>{if(!v)throw Error(m);};
const close=(a,b,e=2e-8)=>need(Math.abs(a-b)<=e*(1+Math.abs(a)+Math.abs(b)),[a,b,e].join(" "));
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const qa=(a,b,k=1n)=>a.map((j,i)=>j+k*b[i]);
const qm=(a,b)=>[qa(qmul(a[0],b[0]),qmul(a[1],b[1]),-1n),qa(qmul(a[0],b[1]),qmul(a[1],b[0]))];
const zero=[0n,0n,0n,0n];
const real=a=>[a,zero], rot=(c,s,k=1n)=>[[c,0n,0n,0n],[0n,k*s,0n,0n]];
const reps=[[1n,2n,3n,4n],[2n,-3n,5n,7n],[2n,3n,-1n,1n],[-1n,1n,1n,-1n]];
let spread=0,guard=0,weight=0,trace=0,bessel=0,time=0;
for(const x of reps)for(const y of reps)for(const a of [2n,3n,5n,7n,11n])for(const b of [2n,3n,5n,7n,11n]){
 const [c,s]=[a*a+1n,a*a-1n], [d,t]=[b*b+1n,b*b-1n];
 // Each numerator has common denominator 2a or 2b. Read relative phase both ways.
 const lhs=qm(qm(qm(rot(c,s),real(x)),real(y)),rot(d,t,-1n));
 const rhs=qm(real(qmul(x,y)),rot(c*d-s*t,s*d-c*t));
 need(lhs[0][0]===rhs[0][0]&&lhs[1][0]===rhs[1][0],"cyclic relative rotation");
 need(lhs[0][0]===(c*d-s*t)*qmul(x,y)[0],"real-part cost");
 const split=qm(qm(real(x),rot(c,s)),real(y));
 need(split[0][0]===c*qmul(x,y)[0],"single magnetic-loop angle");
 spread++;
}
for(let w=20;w<=1700;w++){
 const B=w/20,k=Math.ceil(B),tau=B/(2*k);need(tau>=1/4&&tau<=1/2,"physical guard range");
 for(let m=1;m<5;m++){
   const N=2*k*m, N2=N-2*k;
   const hf=(1/(2*k)+(k-1)/(2*k));
   need(hf===0.5&&N2/2<=N/2-1,"same-period Hölder and shorter-guard fit");
   guard++;
 }
}
for(const Q of [2n,3n,5n,7n])for(let j=0;j<=128;j++){
 // (j+1)Q^j phi_j(log Q) is a polynomial with positive integer coefficients.
 let exact=0n;for(let k=0;k<=j;k++)exact+=Q**BigInt(2*k);
 need((Q*Q-1n)*exact===Q**BigInt(2*j+2)-1n,"Weyl sum");
 need(exact>=Q**BigInt(2*j),"tail lower term");
 weight++;
}
const plus=([a,b],[c,d])=>[a+c,b+d], times=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const mm=(a,b)=>a.map((row,i)=>b[0].map((_,j)=>row.reduce((s,x,k)=>plus(s,times(x,b[k][j])),[0n,0n])));
const adj=a=>a.map((r,i)=>r.map((_,j)=>[a[j][i][0],-a[j][i][1]]));
const tr=a=>a.reduce((s,r,i)=>plus(s,r[i]),[0n,0n]);
for(let k=0;k<120;k++){
 const N=2+k%3,T=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>[BigInt((i===j?12:2)+((i+j+k)**2%6)),0n]));
 const K=T.map((r,i)=>r.map(([a],j)=>[(BigInt((i+2*j+k)%5)-2n)*a/3n,(BigInt((3*i+j+k)%5)-2n)*a/3n]));
 const KQ=mm(adj(K),K), TT=mm(T,T);let lhs=KQ,rhs=TT;
 for(let m=1;m<8;m++){
   const [L,Li]=tr(lhs),[R,Ri]=tr(rhs);
   need(Li===0n&&Ri===0n&&L>=0n&&L<=R,"even trace domination");
   lhs=mm(lhs,KQ);rhs=mm(rhs,TT);trace++;
 }
}
function gammaTilt(beta,nu){
 const N=4096;
 let z=0,s1=0,s2=0;
 for(let i=0;i<=N;i++){
   const theta=i*Math.PI/N, u=2*beta*Math.sin(theta/2)**2;
   const w=Math.sin(theta)**(2*nu)*Math.exp(-u)*(i===0||i===N?1:i%2===0?2:4);
   z+=w;s1+=w*u;s2+=w*u*u;
 }
 const mean=s1/z,m2=s2/z,a=nu+0.5;
 need(mean<=a+1e-9&&m2<=a*(a+1)+1e-8,"Gamma dominance");
 const r=1-mean/beta,v=m2-mean*mean;
 close(v,beta**2*(1-r*r)-beta*(2*nu+1)*r,5e-8);
 return {r,v};
}
for(const beta of [16,25,32,51,64,97,128,256,512,1024,8192,16384,32768]){
 let sum=0;
 for(let j=1;j<=Math.min(12,Math.floor(beta/4));j++){
   const {r,v}=gammaTilt(beta,j); need(r>=0.5&&v>=0,"local rotor derivative");
   sum+=v/r;
   const last=gammaTilt(beta,j+1), first=gammaTilt(beta,1);
   close(sum,beta*beta*(last.r-first.r+j/beta),2e-7);
   need(sum<=4*(j+1)**3,"uniform electric derivative price");
   if(beta===32768&&j<=4)close(sum,j*(j+2)/2,5e-4);
   bessel++;
 }
}
for(let t=0;t<=240;t++)for(const v of [0.05,0.17,0.5,0.8,0.97]){
 const x=v*t+1+t/4,slack=x-v*t,M=Math.floor(slack)+1;
 need((M+1)**4*Math.exp(-slack)<=2e4*Math.exp(-slack/2),"same-velocity weakened exponential");
 need(Math.exp(-M)<=Math.exp(-slack/2),"thermal truncation price");time++;
}
console.log(JSON.stringify({spread,guard,weight,trace,bessel,time}));
