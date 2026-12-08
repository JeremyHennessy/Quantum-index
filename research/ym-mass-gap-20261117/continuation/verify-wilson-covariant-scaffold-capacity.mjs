let sites=0,checks=0,previous=Infinity;
for(const N of [32,64,128,256,512]){
 const R=Math.floor(N/8),l=Math.log(R),M=N*N, h=[],c=[],s=[];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const r=Math.max(1,Math.hypot(Math.min(i,N-i),Math.min(j,N-j)));
  h.push(Math.max(0,Math.log(R/r)/l));c.push(Math.cos(2*Math.PI*i/N));s.push(Math.sin(2*Math.PI*i/N));sites++;
 }
 const avg=h.reduce((a,b)=>a+b,0)/M;
 let E=0,defect=0;
 const κ=Math.asin(Math.sqrt(Math.sin(Math.PI/N)**2+.3/(4*M)))*N;
 const b=4*M*Math.sin(κ/N)**2;
 for(const [u,v] of [[1,0],[0,1],[.3,.7],[-2,.4]]){
  let e=0,nn=0;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   const k=i*N+j,x=((i+1)%N)*N+j,y=i*N+(j+1)%N;
   const g=t=>u*(c[t]-h[t])+v*s[t];
   e+=(g(k)-g(x))**2+(g(k)-g(y))**2;nn+=g(k)**2/M;
   if(u===1&&v===0)E+=(h[k]-h[x])**2+(h[k]-h[y])**2;
  }
  const d=(e-b*nn)+.15*(u*u+v*v);defect=Math.max(Math.abs(d)*l/(u*u+v*v),defect);
  if(Math.abs(d)*l>40*(u*u+v*v))throw Error("scaled form");
  checks++;
 }
 if(h[0]!==1||h[(N/2)*N]!==0||h[(N/4)*N]!==0||E*l>35||avg*l>.3||E>previous)throw Error("cutoff");
 previous=E;
 console.log({N,cap:E,logScaledDefect:defect});
}
console.log({sites,checks});
