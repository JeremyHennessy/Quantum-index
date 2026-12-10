// Node >=18. Direct boosted tensors, finite-time triangle, dyadic scaling and soft positive controls.
const check=(v,msg)=>{if(!v)throw Error(msg)};
const near=(a,b,t=1e-8)=>check(Math.abs(a-b)<t*Math.max(1,Math.abs(a),Math.abs(b)),[a,b,t]);
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x*y));
const sum=(a,b,u=1,v=1)=>a.map((x,i)=>u*x+v*b[i]);
const scale=(a,c)=>a.map(x=>x*c);
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const tr=[1,0,0,0,0,-1,0,0,0,0,-1,0,0,0,0,-1];
let tensors=0, kernels=0, shells=0;
for(const q of [.05,.1,.7,2,7]) for(const s of [1e-3,.01,.07,.4,1,4]) {
 const e=Math.sqrt(q*q+s);
 const axes=[[0,1,0,0],[0,0,1,0],[q/Math.sqrt(s),0,0,e/Math.sqrt(s)]];
 const [a,b,c]=axes.map(x=>outer(x,x));
 const u=scale(sum(sum(a,b),c),1/Math.sqrt(3));
 const vs=[scale(sum(a,b,1,-1),1/Math.sqrt(2)),scale(sum(sum(a,b),c,1,-2),1/Math.sqrt(6))];
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)vs.push(scale(sum(outer(axes[i],axes[j]),outer(axes[j],axes[i])),1/Math.sqrt(2)));
 const prob=(X,Y)=>[dot(X,u)*dot(Y,u),vs.reduce((n,h)=>n+dot(X,h)*dot(Y,h),0)];
 const x=[1,...Array(15).fill(0)];
 const w=prob(x,x),th=prob(tr,tr);
 near(w[0],q**4/(3*s*s));near(w[1],2*q**4/(3*s*s));near(th[0],3);near(th[1],0);
 for(const [r0,r2] of [[0,1],[1,0],[1,2],[4,0],[1e-3,9]]) {
  const dens=r0*w[0]+r2*w[1],trace=r0*th[0]+r2*th[1];
  check(trace<=9*s*s/q**4*dens+1e-9,'positive domination');
  tensors++;
 }
}
const tri=u=>Math.max(0,1-Math.abs(u));
const L=u=>tri(u)-.5*(tri(u-1)+tri(u+1));
const K=x=>x===0?0:8*Math.sin(x/2)**4/x**2;
for(const x of [0,1e-4,.001,.01,.05,.2, .5,1,2,3,4,Math.PI,2*Math.PI,10,20,55,100]){
 const n=24000;let sum=0;
 for(let j=0;j<n;j++){const u=-2+4*(j+.5)/n;sum+=L(u)*Math.cos(u*x);}
 near(sum*4/n,K(x),1e-8);kernels++;
}
const eta=.05;
for(let j=4;j<32;j++){
 const d=2**-j;
 for(const q of [.05,.075,.1,.7,1])for(const a of [.5,.66,.8,1]){
  const nu=a*d/(Math.sqrt(q*q+a*d)+q);
  const k=K(eta*nu/d);
  check(k>1e-5,'positive core');
  let S=0;for(let r=0;r<=80;r++)S+=2**(.5*r)*K(eta*nu*2**r);
  check(S*Math.sqrt(nu)>.03&&S*Math.sqrt(nu)<20,'dyadic uniform c');
  shells++;
 }
}
console.log(JSON.stringify({independentBoostedDomination:tensors,compactTimeKernelComparisons:kernels,dyadicCoreAndWeightChecks:shells}));
