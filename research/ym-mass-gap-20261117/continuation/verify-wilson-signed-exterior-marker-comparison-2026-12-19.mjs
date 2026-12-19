import assert from 'node:assert/strict';
let tests=0;const ck=u=>{assert(u);tests++};
for(let N=4;N<=30;N++)for(let seed=0;seed<32;seed++){
 const f=Array.from({length:N},(_,i)=>((i*i+7*i+13*seed)%53)-26),g=f.map((_,i)=>((i*17+seed*7)%31)-15);
 for(let t=0;t<N;t++){const t1=(t+1)%N, a=f[t],next=f[t1],b=4*g[t]-a-next;
  ck(4*a===4*f[t]);ck(a+next+b===4*g[t]);
 }
}
const moments=t=>{
 let z=0,m=0,r2=0,tr=0;
 for(let k=0;k<1024;k++){const x=Math.cos(Math.PI*(k+0.5)/1024),w=(1-x*x)*Math.exp(-t*(1-x));z+=w;m+=x*w;r2+=x*x*w;tr+=(1-x*x)*w/3;}
 m/=z;return [m,tr/z,r2/z-m*m];
};
let max=0,min=Infinity;
for(const beta of [1,2,5,10,30,100,333,1000])for(let i=1;i<=84;i++){
 const d=6,tau=Math.min(6,i/14),r=d-tau,m=r?moments(beta*r):[0,0.25,0.25], M=d*moments(beta*d)[0]-r*m[0],T=(d+r)*tau;
 for(const ratio of [0,0.05,0.25,0.7,1]){
  const P=T*Math.min(1,tau)*ratio,V=m[1]*(T-P)+m[2]*P;
  const u=Math.max(0,Math.min(1,2*(r-d+1))),chi=u*u*(3-2*u),G=chi*beta*V/2;
  const error=Math.abs(M-G)/(tau*tau+tau/beta);max=Math.max(max,error);
  ck(error<8);ck(M>=0);ck(G>=0);
  if(tau<=.5){min=Math.min(min,G/tau);ck(G/tau>0.2);}
 }
}
console.log(JSON.stringify({tests,max,min}));
