// Independent fusion, Weyl, finite-transfer and failure-guard checks.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const near=(x,y)=>Math.abs(x-y)<3e-11*Math.max(1,Math.abs(x),Math.abs(y));
const M=48, IT=180;
function heat(t,j,mixed=0){
  // Q+I is the spin-one fusion matrix /3, plus spin-half fusion in the diagnostic.
  let x=Array(M).fill(0), out=Array(M).fill(0);x[j]=Math.exp(-t);out[j]=x[j];
  for(let power=1;power<=IT;power++){
    const y=Array(M).fill(0),u=t/power/3;
    for(let n=0;n<M;n++){
      if(mixed===0){y[n]=u*((x[n-1]||0)+(n>0?x[n]:0)+(x[n+1]||0));}
      else {y[n]=u*((x[n-2]||0)+(n>0?x[n]:0)+(x[n+2]||0))+t/power*mixed*((x[n-1]||0)+(x[n+1]||0));}
      out[n]+=y[n];
    }x=y;
  }return out;
}
function bessel(n,x){
  let z=1;for(let i=1;i<=n;i++)z*=x/(2*i);
  let total=z;for(let k=1;k<=IT;k++){z*=x*x/(4*k*(k+n));total+=z;}return total;
}
function weyl(t,n){
  let z=0,N=8192;
  for(let i=0;i<N;i++){
    const theta=(i+.5)*Math.PI/N;
    z+=Math.sin(theta)*Math.sin((2*n+1)*theta)*Math.exp(-2*t/3*(1-Math.cos(2*theta)));
  }return 2*z/N;
}
let formula=0,minors=0,ratios=0,tori=0,counter=0;
for(const t of [.05,.2,1,2.5,5,7.5,10,20,30,45]){
 const b=2*t/3,x=heat(t,0);
 for(let n=0;n<20;n++){
   const f=Math.exp(-b)*(bessel(n,b)-bessel(n+1,b));
   assert(near(x[n],f)&&near(x[n],weyl(t,n))&&x[n]>0,"fusion vs Weyl vs Bessel");formula++;
 }
 const a=Array.from({length:9},(_,n)=>heat(t,n));
 for(let j=0;j<8;j++)for(let k=j+1;k<9;k++)for(let x=0;x<8;x++)for(let y=x+1;y<9;y++){
   const left=a[j][x]*a[k][y],right=a[j][y]*a[k][x];
   assert(left>right-1e-12*Math.max(left,right),"TP2");minors++;
 }
 for(const factor of [1.01,1.15,1.5,2]){
   const y=heat(t*factor,0);
   for(let n=0;n<17;n++){assert(y[n]*x[0]>=x[n]*y[0]*(1-2e-12),"normalized monotonicity");ratios++;}
 }
}
for(const beta of [.4,1,3,8,20]){
 const e=[0,.2,.05,.1,.3,.02,.01,.05,.1,.15,.15,.25,.05,.04,.08,.09];
 const regular=heat(beta,0),mod=e.map(x=>heat(beta*(1-x),0));
 let cost=1,Z=0,Zw=0;
 for(const m of mod)cost*=m[0]/regular[0];
 for(let n=0;n<M;n++){Z+=(regular[n]/(2*n+1))**e.length;Zw+=mod.reduce((v,r)=>v*r[n]/(2*n+1),1);}
 assert(Zw>=Z&&Zw/Z<=cost*(1+2e-12),"exact 2D torus weakened partition");
 tori++;
}
const blown=heat(7.5,0)[0]/heat(15,0)[0];
assert(blown>2**1.5,"dimension power constant-one counterexample");
for(const t of [.001,.003,.005,.01]){
 const a=heat(t,0,.2),b=heat(t,1,.2);
 assert(a[1]*b[2]-a[2]*b[1]<0,"mixed fusion destroys TP2");counter++;
}
console.log(JSON.stringify({formula,minors,ratios,tori,counter,ratio7_5Vs15:blown}));
