// Numerical witness of the exact bridge bound, not the proof or a many-seam simulation.
const yes=(v,m)=>{if(!v)throw Error(m);};
let ratios=0,angleBounds=0,periodPerturbation=0;
for(const beta of [.125,.25,.5,1,2,4,8,16,32,64]){
  const n=4096,J=90,c=new Array(J+1).fill(0);
  for(let i=0;i<=n;i++){
    const th=Math.PI*i/n,wt=(i===0||i===n?1:i%2?4:2)*Math.exp(beta*(Math.cos(th)-1))*Math.sin(th);
    for(let j=0;j<=J;j++)c[j]+=wt*Math.sin((j+1)*th);
  }
  const a=c.map((v,j)=>(j+1)*(v/(c[0]*(j+1)))**4);
  const mass=a.reduce((s,v,j)=>s+(j+1)*v,0);
  for(let l=0;l<=200;l++){
    const th=Math.PI*l/200, sn=Math.sin(th);
    const chars=a.map((_,j)=>l===0?j+1:l===200?(-1)**j*(j+1):Math.sin((j+1)*th)/sn);
    const ratio=a.reduce((s,v,j)=>s+v*chars[j],0)/mass;
    // Cancellation may destroy floating precision if the lower bound is tiny.
    yes(ratio+5e-13>=Math.exp(-4*beta*(1-Math.cos(th/4)))&&ratio<=1+5e-13,"bridge ratio");
    yes(4*(1-Math.cos(th/4))<=th*th/8+1e-14,"cosine envelope");
    ratios++;
  }
}
for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){
  const u=Math.PI*i/100,v=Math.PI*j/100, X=1-Math.cos(u),Y=1-Math.cos(v), cost=(u+v)**2/8;
  yes(cost<=5*Math.PI**2*X/64+5*Math.PI**2*Y/16+1e-13,"asymmetric angle");
  yes(cost<=Math.PI**2*(X+Y)/8+1e-13,"symmetric angle");
  angleBounds+=2;
}
for(let i=1;i<=999;i++){
  const k=i/1000,d=k/8,rho=1-k;
  yes((rho+d+d*d)/(1-d)<1-k/2,"period comparison");
  periodPerturbation++;
}
console.log(JSON.stringify({ratios,angleBounds,periodPerturbation}));