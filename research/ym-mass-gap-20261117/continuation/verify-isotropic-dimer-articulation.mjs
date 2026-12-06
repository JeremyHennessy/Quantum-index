// Run: node verify-isotropic-dimer-articulation.mjs
// Finite sign and symmetry transfer comparators, not Wilson simulation.
let checks=0;const check=x=>{if(!x)throw Error("check "+checks);checks++;};
const close=(a,b)=>Math.abs(a-b)<=2e-11*Math.max(1,Math.abs(a),Math.abs(b));
const sum=a=>a.reduce((x,y)=>x+y,0), axes=[0,1,2,3,4,5];
const par=[1,1,-1,-1,1,-1];
function mat(key){return axes.map(i=>axes.map(j=>par[i]===par[j]?((i+j+3)*(i*j+key)%11-5)/7:0));}
const F=mat(2),G=mat(3),K=mat(6);
for(const r of [.1,.3,.5,.65])for(const N of [8,12,18,32]){
 const a=[1,r,r**2,r**2,r**3,r**4], rho=r, H=sum(a.map(x=>x*x));
 const z=axes.map(i=>a[i]**N), lift=1-H*rho**(N-2);
 check(lift>0);
 const Hilbert=(X)=>Math.sqrt(sum(axes.flatMap(i=>axes.map(j=>(X[i][j]*a[j])**2))));
 for(const q of [.02,.6,.999,1-1e-10])for(const blocks of [0,1,3,16,100])for(const h of [0,1,2]){
  const b=N/2-h, f=[(1+q**N)**blocks,(1-q**N)**blocks];
  const zsign=[sum(z),sum(axes.map(i=>par[i]*z[i]))];
  const Z=(f[0]*zsign[0]+f[1]*zsign[1])/2;
  check(2*Z>=lift*(f[0]+f[1]));
  for(const t of [0,1,2,N/2,N-2]){
   const vac=sum(axes.map(j=>F[0][j]*G[j][0]*a[j]**t));
   const Tw=[1,-1].map(g=>sum(axes.flatMap(i=>axes.map(j=>(g===-1?par[i]:1)*a[i]**(N-t)*a[j]**t*F[i][j]*G[j][i]))));
   const empirical=(f[0]*Tw[0]+f[1]*Tw[1])/(2*Z);
   const bounds=rho**(N-t-2)*Hilbert(F)*Hilbert(G);
   check(Tw.every(x=>Math.abs(x-vac)<=bounds+1e-12));
   check(Math.abs(empirical-vac)<=(bounds+Math.abs(vac)*H*rho**(N-2))/lift+1e-12);
  }
  for(const width of [.01,.5,1,3,20]){
   const Q=[0,0];let positive=0,untwisted=0;
   for(const i of axes)for(const j of axes){
    const delta=Math.log(a[i]/a[j]); if(delta<=0||delta>width)continue;
    const contribution=(a[i]*a[j])**b*K[i][j]**2;
    Q[0]+=contribution;Q[1]+=par[i]*contribution;untwisted+=contribution;
    if(blocks<=3){
     for(let k=0;k<2**blocks;k++){
      const bits=k.toString(2).replaceAll('0','').length;
      if((-1)**bits*par[i]!==1 || (-1)**bits*par[j]!==1)continue;
      const c=q**bits;
      check(close(Math.log((a[i]*c)/(a[j]*c)),delta));
      // With the marked interval's B^h on each insertion, the outside weight is B^N.
      const w=(a[i]*c*a[j]*c)**b*(K[i][j]*c**h)**2;
      check(close(w,contribution*c**N));positive+=w;
     }
    }
   }
   const after=(f[0]*Q[0]+f[1]*Q[1])/2;
   check(after>=-1e-12&&after/Z<=untwisted/lift+1e-11);
   if(blocks<=3)check(close(positive,after));
  }
 }
}
const r=z=>(2+z-Math.sqrt(z*(z+4)))/2,v=z=>Math.sqrt(z/(z+4));
// Exact Gaussian 3-point quadrature for independent standard normals to degree 4.
const points=[[-Math.sqrt(3),1/6],[0,2/3],[Math.sqrt(3),1/6]];
for(let t=0;t<=64;t++){
 let e=0,fa=0,fb=0;
 for(const [a,p] of points)for(const [b,q] of points)for(const [c,u] of points)for(const [d,w] of points){
  const y=(a*Math.sqrt(v(5))+b*Math.sqrt(v(3)))/Math.sqrt(2);
  const z=(Math.sqrt(v(5))*(r(5)**t*a+Math.sqrt(1-r(5)**(2*t))*c)-Math.sqrt(v(3))*(r(3)**t*b+Math.sqrt(1-r(3)**(2*t))*d))/Math.sqrt(2);
  e+=p*q*u*w*y*y*z*z/4;fa+=p*q*u*w*y*y/2;fb+=p*q*u*w*z*z/2;
 }
 const expected=3/8*(v(5)*r(5)**t-v(3)*r(3)**t)**2;
 check(close(3*(e-fa*fb),expected));
}
check(3/8*(v(5)-v(3))**2>0.003);
console.log({pass:true,checks,equalTime:3/8*(v(5)-v(3))**2});
