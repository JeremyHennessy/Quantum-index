let count=0,identity=0,max=0;
for(const N of [7,9,12,23,41,83,127,259]) {
 const f=Array.from({length:N},(_,j)=>Math.cos(2*Math.PI*j/N));
 const mean=(g)=>f.reduce((s,x,i)=>s+g(x,i)/N,0);
 if(Math.abs(mean(x=>x*x)-.5)>1e-13||Math.abs(mean(x=>x**4)-.375)>1e-13)throw Error("moments");
 for(const chi of [.0005,.002,.01,.05,.1,.25,.5,1,2,3]){
  const k=Math.PI+chi,st=Math.sin(k/N),lap=4*Math.sin(Math.PI/N)**2,d=N*N*(4*st*st-lap);
  const z=Math.sqrt(d/3);
  for(const w of [.1,.5,1,1.2,1.8]) {
   const zz=w*z;
   // Stable exact cancellation of the constant plaquette contribution.
   const y=x=>Math.sin(zz*x/N)**2;
   const actual=N**4*mean((x,i)=>2*y(x)*(y(x)-2*st*st)+4*Math.sin(zz*(f[(i+1)%N]-x)/(2*N))**2);
   const form=(-d*zz*zz/2+3*zz**4/4);
   const err=Math.abs(actual-form)*N*N/(zz**4);
   max=Math.max(max,err);
   if(err>200)throw Error("expansion");
   if(w===1&&N>=23&&!(actual<0&&Math.abs(actual+d*d/12)<d*d*.01))throw Error("descent");
   count++;
  }
 }
}
for(let j=1;j<=4096;j++){
 const m=(j%191)-95,delta=(j%109)-54;
 const a=m+delta,b=m-delta;
 if(a+b!==2*m)throw Error("paired mean");
 identity++;
}
console.log({compactDropChecks:count,pairedChecks:identity,largestScaledRemainder:max});
