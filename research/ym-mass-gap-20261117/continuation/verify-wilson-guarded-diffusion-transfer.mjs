// Exact Dirichlet and periodic spectral formulae in a separate Gaussian control.
// Tests the new restricted-to-full bridge, not the compact Wilson ensemble.
const ok=(v,m)=>{if(!v)throw Error(m)}, arr=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((x,y)=>x+y,0), sq=a=>sum(a.map(x=>x*x)), dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const norm=a=>Math.sqrt(sq(a)), close=(a,b,d,m)=>ok(Math.abs(a-b)<d,m+": "+a+" vs "+b);
const Kgraph=2;
let grids=0,boundaryChecks=0,coherent=0,maxRatio=0;
for(const N of [24,36,64,96])for(const width of [7,11,17,21].filter(w=>w+5<=N))for(const m of [.02,.3,1.0]){
 const S=arr(width).map(i=>3+i), mass=m*m, x0=3+Math.floor(width/2), d=Math.min(x0-3,3+width-1-x0);
 const q=arr(N).map(i=>2*Math.PI*i/N), lam=q.map(t=>mass+2-2*Math.cos(t));
 const qq=arr(width).map(i=>Math.PI*(i+1)/(width+1));
 const lamS=qq.map(t=>mass+2-2*Math.cos(t)), base=qq.map(t=>Math.sin(t*(x0-3+1)));
 const inside=(i,t,integ=false)=>sum(arr(width).map(k=>2/(width+1)*Math.sin(qq[k]*(i-3+1))*base[k]*(integ?-Math.expm1(-t*lamS[k])/lamS[k]:Math.exp(-t*lamS[k]))));
 const restarted=(t)=>arr(N).map(i=>sum(arr(N).map(k=>Math.cos(q[k]*(i-x0))*Math.exp(-t*lam[k])))/N);
 const local=(t)=>arr(N).map(i=>i>=3&&i<3+width?inside(i,t):i===2?inside(3,t,true):i===3+width?inside(3+width-1,t,true):0);
 function normMu(g){
   return Math.sqrt(sum(arr(N).map(k=>{
     const rr=sum(g.map((v,i)=>v*Math.cos(q[k]*i))),ii=sum(g.map((v,i)=>v*Math.sin(q[k]*i)));
     return(rr*rr+ii*ii)/(N*lam[k]);
    })));
 }
 // Conditional bridge means fixed by the Dirichlet problem, before any cutoff.
 const inverseAt=(i,j)=>sum(arr(width).map(k=>2/(width+1)*Math.sin(qq[k]*(i-3+1))*Math.sin(qq[k]*(j-3+1))/lamS[k]));
 const dirichlet=[inverseAt(x0,3),inverseAt(x0,3+width-1)];
 for(const t of [.05,.25,1,3,12,35]){
   const loc=local(t),full=restarted(t);
   const compensated=[loc[2]+sum(S.map(i=>loc[i]*inverseAt(i,3))),loc[3+width]+sum(S.map(i=>loc[i]*inverseAt(i,3+width-1)))];
   compensated.forEach((y,j)=>close(y,dirichlet[j],1e-10,"exact external conditional mean propagation"));boundaryChecks+=2;
   const H=new Set(S);
   const dir=arr(N).map(i=>H.has(i)?(2+mass)*loc[i]-loc[(i+1)%N]-loc[(i+N-1)%N]:0);
   // Correct use of coefficient evolution: A_S f acts via K_{:,S} v_S.
   const restrictedDeriv=arr(N).map(i=>-(H.has(i)?(2+mass)*loc[i]:0)+(H.has((i+1)%N)?loc[(i+1)%N]:0)+(H.has((i+N-1)%N)?loc[(i+N-1)%N]:0));
   const dt=1e-5,lp=local(t+dt),lm=local(t-dt);
   for(const i of [2,3,x0,3+width-1,3+width]) {
    close((lp[i]-lm[i])/(2*dt),restrictedDeriv[i],5e-9,"confined generator derivative and retained boundary force");
    boundaryChecks++;
   }
   const gap=Math.min(d/2,d*d/(4*Kgraph*t));
   const err=normMu(loc.map((v,i)=>v-full[i])),lim=Kgraph*t**1.5*Math.exp(-gap)/Math.sqrt(3);
   ok(err<=lim+1e-10,"Gaussian full-to-confined energy bound "+[N,width,m,t,err,lim]);
   if(lim>1e-12)maxRatio=Math.max(maxRatio,err/lim);
   const bdry=norm([inside(3,t),inside(3+width-1,t)]);
   ok(bdry<=Math.exp(-gap)+1e-10,"Dirichlet weighted boundary gradient");
   close(dir[x0],-restrictedDeriv[x0],1e-12,"interior operator unchanged");
   grids++;
 }
}
for(const m of [0,1,2])for(const k of [1,2,6]) {
 const series=arr(7).map(i=>{const a=2**(-i-5),l=a*a*m*m+4*Math.sin(k*a/2)**2;return Math.exp(-2*l/(a*a*Math.log(1/a)))});
 ok(series.at(-1)>series[0],"physical mode is not cut away as the guard grows");coherent++;
}
console.log(JSON.stringify({grids,boundaryChecks,coherent,maxRatio}));
