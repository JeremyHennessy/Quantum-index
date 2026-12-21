// Numerical cross-check of the published one-plaquette Jacobi reduction.
// Analytic coefficient bounds and physical interpretation are in the note.
const check=(x,m)=>{if(!x)throw Error(m);checks++};let checks=0;
function solve(g,N){
 const gs=g*g,c=1/(2*gs),diag=Array.from({length:N},(_,n)=>gs*n*(n+2)+1/gs);
 function factors(x){let d=diag[0]-x,neg=d<0?1:0,ds=[d];for(let i=1;i<N;i++){if(Math.abs(d)<1e-100)d=-1e-100;d=diag[i]-x-c*c/d;ds.push(d);if(d<0)neg++}return [neg,ds]}
 let lo=0,hi=10;check(factors(lo)[0]===0&&factors(hi)[0]>0,"ground bracket");
 for(let i=0;i<55;i++){const m=(lo+hi)/2;if(factors(m)[0])hi=m;else lo=m}
 const E=(lo+hi)/2,dd=factors(lo-1e-5)[1];let u=Array.from({length:N},(_,i)=>i===0?1:0);
 for(let k=0;k<4;k++){
  const b=Float64Array.from(u);
  for(let i=1;i<N;i++)b[i]+=c*b[i-1]/dd[i-1];
  b[N-1]/=dd[N-1];for(let i=N-2;i>=0;i--)b[i]=(b[i]+c*b[i+1])/dd[i];
  const norm=Math.hypot(...b);u=Array.from(b,x=>x/norm);
 }
 const residual=Math.hypot(...u.map((x,i)=>(diag[i]-E)*x-c*((u[i-1]||0)+(u[i+1]||0))),c*u.at(-1));
 check(residual<1e-5,"Jacobi residual");check(u.every(x=>x>=0),"ground coefficient positivity");return {E,residual,u};
}
const data=[];
for(const g of [0.25,0.125,0.0625,0.03125,0.015625]){
 const n=Math.ceil(14/g),a=solve(g,n),b=solve(g,2*n),last=Math.max(0,Math.floor(.25/g)-1),rows=[];
 check(Math.abs(a.E-b.E)<1e-7,"doubling ground energy agreement");
 let p=0,dimension=0;
 for(let j=0;j<=last;j++){
  check(Math.abs(a.u[j]-b.u[j])<1e-8,"doubling coefficient agreement");
  p+=a.u[j]*a.u[j];dimension+=(j+1)**2;
  const z=p/(g**3*dimension);check(z>0.25&&z<20,"native low-color scaling");
  rows.push({J:j,ratio:z});
 }
 data.push({g,N:n,E:a.E,residual:a.residual,J:last,pOverG3D:rows.at(-1).ratio,J0:a.u[0]**2});
}
for(let j=0;j<=2000;j++)check((j+1)*(j+2)*(2*j+3)/6- j*(j+1)*(2*j+1)/6===(j+1)**2,"Peter-Weyl dimension identity");
console.log(JSON.stringify({checks,data}));
