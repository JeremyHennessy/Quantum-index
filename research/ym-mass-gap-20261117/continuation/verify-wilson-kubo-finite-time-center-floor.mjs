// Direct finite spectral, real-time, and Wilson-center control calculations.
"use strict";
const pi=Math.PI;
function check(c,m){if(!c)throw Error(m)}
function near(x,y,e,m){check(Math.abs(x-y)<=e*(1+Math.max(Math.abs(x),Math.abs(y))),m+" "+x+" vs "+y)}
function integrate(f,L,R,n){const h=(R-L)/n;let x=f(L)+f(R);for(let i=1;i<n;i++)x+=(i%2?4:2)*f(L+i*h);return x*h/3}
function sinc(t){return Math.abs(t)<1e-8?1-t*t/6:Math.sin(t)/t}
const phi=x=>Math.abs(x)<1e-8?1-x*x/24:x/(2*Math.sinh(x/2));
const fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};
function shape(t,R,m){
 if(t>=R)return 0;
 const x=(R-t)*m/R,n=2*m;let sum=0;
 for(let j=0;j<=Math.floor(x);j++)sum+=(-1)**j*fact(n)/(fact(j)*fact(n-j))*(x-j)**n;
 return 2*sum/fact(n)
}
let identity=0,positivity=0,spectral=0,dressing=0,leak=0,geometry=0;
for(const R of [.3,1,3,9])for(const m of [1,2,3,5])for(const w of [.01,.12,.7,2.3,9]){
 const r=sinc(R*w/(2*m))**(2*m);
 near(integrate(t=>shape(t,R,m)*Math.sin(w*t),0,R,8192),(1-r)/w,3e-10,"compact-time high-pass identity");
 check(shape(.3*R,R,m)>=0&&shape(.3*R,R,m)<=1,"nonnegative bounded time kernel");
 if(m===1)near(shape(.41*R,R,m),.59**2,1e-13,"explicit triangular time kernel");
 identity++
}
for(const a of [.02,.2,1,3])for(const w of [0,.01,.5,4,15]){
 near(integrate(u=>pi/(2*a)*Math.cos(w*u)/Math.cosh(pi*u/a)**2,-7*a,7*a,2200),phi(a*w),1e-10,"actual one-step log dressing");dressing++
}
let sd=17815513;
const rand=()=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)/2**32);
const sym=()=>{const a=Array.from({length:4},()=>Array.from({length:4},()=>2*rand()-1));return a.map((r,i)=>r.map((x,j)=>(x+a[j][i])/2))};
function bilinears(F,G,E,B,R,m,a){
 let p=E.map(e=>Math.exp(-B*e));const z=p.reduce((s,x)=>s+x,0);p=p.map(x=>x/z);
 const ctr=A=>{const mu=A.reduce((s,r,i)=>s+p[i]*r[i],0);return A.map((r,i)=>r.map((x,j)=>i===j?x-mu:x))};
 F=ctr(F);G=ctr(G);
 let full=0,lo=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const w=E[j]-E[i],mij=Math.abs(w)<1e-12?p[i]:(p[i]-p[j])/(B*w);
   const el=mij*phi(a*w)**2*F[i][j]*G[j][i];
   full+=el; lo+=el*sinc(R*w/(2*m))**(2*m)
 }
 const com=t=>{
  let v=0;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const w=E[j]-E[i];v+=2*(p[i]-p[j])*phi(a*w)**2*F[i][j]*G[j][i]*Math.sin(t*w)
  }
  return v
 };
 const hi=integrate(t=>shape(t,R,m)*com(t)/B,0,R,1400);
 near(full,lo+hi,2e-9,"original Kubo two-band after exact dressing");
 return [lo,full,hi]
}
for(let j=0;j<35;j++){
 const E=[0,j%3===0?0:rand()*.3+.03,.5+rand(),1.7+rand()],a=.06+rand()*.3,B=(2+j%12)*a,R=.25+rand()*5,m=1+j%5;
 const F=sym(),G=sym();
 const [fg]=bilinears(F,G,E,B,R,m,a),[ff,tot,high]=bilinears(F,F,E,B,R,m,a),[gg]=bilinears(G,G,E,B,R,m,a);
 check(ff>=-1e-12&&gg>=-1e-12&&high>=-1e-10&&ff<=tot+1e-10,"positive low and high self forms");
 check(fg*fg<=ff*gg+1e-10,"low cross-Cauchy on complete signed marks");spectral++;positivity++;
}
for(const x of [8,10,16,32,55,71])for(const w of [1,1.1,2.4,9]){
 const m=Math.floor(x/4),r=sinc(x*w/(2*m))**(2*m);
 check(r<=Math.exp(-Math.log(2)*x/4)+1e-15,"exponential tail using compact time");
 check(sinc(.1/(2*m))**(2*m)>.99,"genuine near-zero retained");leak++
}
function stripTest(L,c,d){
 const at=x=>((x%L)+L)%L;const s=x=>{const k=at(x-c);return k>0&&k<=at(d-c)?-1:1};
 const f=(x,i,p)=>i===0&&x===p?-1:1;
 for(let i=0;i<L;i++)for(let j=0;j<3;j++){
   check(f(i,j,c)*f(i,j,d)===s(i)*s(at(i+(j===0?1:0))),"relative center planes are strip Gauss transformation")
 }
 let windingC=1,windingD=1;
 for(let j=0;j<L;j++){windingC*=f(j,0,c);windingD*=f(j,0,d)}
 check(windingC===-1&&windingD===-1,"exact winding probe in odd center sector");
 for(let j=0;j<L;j++){
   check(f(j,0,c)*f(at(j+1),1,c)*f(j,0,c)*f(j,1,c)===1,"elementary plaquette center invariance");
 }
 geometry++
}
for(const L of [3,4,7,12,19])for(let c=0;c<L;c++)for(let d=0;d<L;d++)if(c!==d)stripTest(L,c,d);
let minimalFluxWalks=0,bessel=0;
for(const L of [3,4,5,6,7]){
 let total=0;
 function go(j,x,y,z,steps){
   if(Math.abs(x)+(L-j)<L)return; // Can't end with a nonzero longitudinal winding.
   if(j===L){
      if(Math.abs(x)===L&&y%3===0&&z%4===0){
       check(y===0&&z===0&&steps.every(s=>s===steps[0]),"minimal odd winding is one straight orientation");
       total++;
      }return
   }
   for(let i=0;i<3;i++)for(const d of [-1,1])go(j+1,x+(i===0?d:0),y+(i===1?d:0),z+(i===2?d:0),[...steps,2*i+d]);
 }
 go(0,0,0,0,[]);
 check(total===2,"exact two orientations per transverse base site");
 minimalFluxWalks++;
}
function Iseries(n,beta){let x=(beta/2)**n/fact(n),s=x;
 for(let j=1;j<=24;j++){x*=beta**2/(4*j*(n+j));s+=x}return s
}
for(const beta of [.01,.03,.09,.21])for(let n=0;n<9;n++){
 const I=Iseries(n+1,beta),I1=Iseries(1,beta),r=I/I1;
 const expected=(beta/2)**n/fact(n+1);
 check(Math.abs(r/expected-1)<=beta**2/4+1e-14,"uniform normalized link-grade leading coefficient");
 const dr=beta*(Iseries(n,beta)+Iseries(n+2,beta))/(2*I)-beta*(Iseries(0,beta)+Iseries(2,beta))/(2*I1);
 check(Math.abs(dr-n)<=beta**2/2+1e-13,"actual kinetic logarithmic score at small beta");
 bessel++
}
console.log(JSON.stringify({compactTimeIdentities:identity,thermalSpectralCases:spectral,positiveMarkupCases:positivity,exactDressingChecks:dressing,compactTimeLeakChecks:leak,centerStripCases:geometry,minimalFluxWalks,bessel}));
