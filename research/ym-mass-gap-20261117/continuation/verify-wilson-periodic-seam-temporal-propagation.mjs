// Finite transfer and original-period normalization diagnostics.
const yes=(v,m)=>{if(!v)throw Error(m);};
let trace=0,gram=0,period=0;
const r=1/6;
for(let t=1;t<=90;t++){
 const d=5,l=[1,r*.97,r*.81,r*.53,r*.12];
 const F=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>Math.sin(t*.37+(i+j)*.31+i*j*.12)/d));
 const D=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>Math.cos(t*.63+(i+j)*.11+i*j*.34)/d));
 for(let N=4;N<=25;N++)for(let j=1;j<N-1;j++){
   const k=N-1-j, Z=l.reduce((s,v)=>s+v**N,0);
   const M=F.reduce((s,row,i)=>s+row[i]*l[i]**N,0)/Z;
   const B=D.reduce((s,row,i)=>s+row[i]*l[i]**(N-1),0)/Z;
   const A=F.reduce((s,row,i)=>s+row.reduce((a,v,n)=>a+v*D[n][i]*l[i]**j*l[n]**k,0),0)/Z;
   yes(Math.abs(A-M*B)<=10*(r**j+r**k+d*r**(N-3))+1e-15,"matched-period response");trace++;
 }
 const p=[.21,.31,.48], m=[.97,.93,.91], h=[.94,.89,.81], f=[.02*Math.sin(t),.021,-.013],g=[.011,.031*Math.cos(t),-.02];
 const e=(a,b)=>a.reduce((s,x,i)=>s+p[i]*x*b[i],0);
 const Z=e(m,h), C=(Z*e(f,g)-e(f,h)*e(m,g))/Z**2;
 yes(Math.abs(C)<=(1/Z+1/Z**2)*Math.sqrt(e(f,f)*e(g,g))+1e-15,"two-response Gram bound");gram++;
}
for(let B=1;B<=180;B++)for(let N=1;N<=128;N++){
 const logxi=-Math.log1p(1.5/B),z=Math.exp((N+1)*logxi),w=Math.exp(N*logxi);
 const e=x=>(1+x)/(1-x)**3-1;
 yes(e(z)<=e(w)+1e-12,"crossing period long-tail monotonicity");period++;
}
console.log(JSON.stringify({trace,gram,period}));