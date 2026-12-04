// Exact geometry, inhomogeneous mixed covariance and coherent-contrast fixture.
const ok=(x,s)=>{if(!x)throw Error(s);};let geom=0, tilt=0, spike=0;
const prod=(a)=>a.reduce((x,y)=>x*y,1n);
for(let h=4n;h<=130n;h++)for(let m=0;m<16;m++){
 const box=Array.from({length:4},(_,i)=>h+BigInt((m>>i)&1));
 const n=prod(box),inside=box.map(x=>x-2n);
 const open=box.reduce((s,x,j)=>s+(x-1n)*prod(box.filter((_,k)=>j!==k)),0n)-n+1n;
 const fr=box.reduce((s,x,j)=>s+(x-1n)*prod(inside.filter((_,k)=>j!==k)),0n)-prod(inside);
 ok(fr>=0n&&open>=fr&&open-fr<=100n*h**3n,"boundary rank cost");geom++;
}
let s=24567;const rng=n=>((s=(Math.imul(s,1664525)+1013904223)>>>0)%n);
const v=()=>BigInt(rng(17)-8);
for(let m=0;m<1600;m++){
 let S=0n,TX=0n,TY=0n,XY=0n,MX=0n,MY=0n,MXY=0n,XX=0n,YY=0n;
 for(let r=0;r<5;r++){
  const w=BigInt(1+rng(9)),u=BigInt(1+rng(10)),q=BigInt(1+rng(12));
  const a=[u,11n-u],b=[q,13n-q],x=[v(),v()],y=[v(),v()];
  const fx=a[0]*x[0]+a[1]*x[1],fy=b[0]*y[0]+b[1]*y[1];
  MX+=w*13n*fx;MY+=w*11n*fy;MXY+=w*fx*fy;
  XX+=w*(13n*fx)**2n;YY+=w*(11n*fy)**2n;
  for(let j=0;j<2;j++)for(let k=0;k<2;k++){const p=w*a[j]*b[k];S+=p;TX+=p*x[j];TY+=p*y[k];XY+=p*x[j]*y[k];}
 }
 const c=S*XY-TX*TY, e=S*MXY-MX*MY, W=S/143n;
 ok(c===e && e*e<=(W*XX-MX**2n)*(W*YY-MY**2n),"mixed covariance is entirely exterior");tilt++;
}
for(let m=1n;m<=400n;m++){
 const V=m**4n,D=m**3n;
 const relative=(q)=>{ // Bernoulli with weights 1,q; centered covariance numerator with denom (1+q)^2.
   const n=1n+q,x=q*D,y=D,xy=0n;
   return [n*xy-x*y,n];
 };
 const [r,n]=relative(1n);
 ok(n===2n && r===-V*m**2n,"counterexample transverse signed score spike");spike++;
}
console.log(JSON.stringify({geom,tilt,spike}));

