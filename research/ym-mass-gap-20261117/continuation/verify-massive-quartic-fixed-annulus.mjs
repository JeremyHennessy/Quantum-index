// Massive free Wick-quartic comparator: independently exercise the threshold
// geometry and integrated Boltzmann phase space (no Wilson simulation).
function check(ok,msg){if(!ok)throw Error(msg);}
const pi=Math.PI;
const c3=m=>1/(13824*Math.sqrt(3)*pi**3*m*m);
const p2=(S,a,b)=>S>(a+b)**2 ? Math.sqrt((S-(a+b)**2)*(S-(a-b)**2))/(16*pi*pi*S):0;
function mid(fn,lo,hi,n){let y=0;const h=(hi-lo)/n;for(let i=0;i<n;i++)y+=fn(lo+(i+.5)*h);return h*y;}
function phi3(m,v) {
  const S=9*m*m+v, z=Math.sqrt(S);
  const width=(z-3*m)*(z+m); // (sqrt S - m)^2 - 4m^2
  return mid(t=>{
    const w=Math.sin(t)**2, u=4*m*m+width*w;
    return p2(S,m,Math.sqrt(u))*p2(u,m,m)*width*Math.sin(2*t);
  },0,pi/2,128);
}
function energy(m,q,s,A){
  const w=Math.hypot(q,Math.sqrt(s)), R=Math.sqrt(A*A-4*m*m*s);
  return (A*A+4*m*m*q*q)/(2*(w*A+q*R));
}
function slope(m,q,s,A){
  const w=Math.hypot(q,Math.sqrt(s)), R=Math.sqrt(A*A-4*m*m*s);
  return (A*A-4*m*m*w*w)/(2*R*(w*R+q*A));
}
let geom=0,threshold=0,laplace=0,races=0,dyadic=0, max3=0,maxLap=0;
const xstar=8-4*Math.sqrt(3);
for(const m of [.4,1,2.1]){
  for(const x of [.31,.71,1.02,xstar,1.31,1.79,2.21]){
    const q=x*m;
    for(const u of [0,.001,.009,.031]){
      const s=u*m*m, w=Math.hypot(q,Math.sqrt(s)), A=8*m*m-s;
      const E=energy(m,q,s,A), d=slope(m,q,s,A);
      // Independent on-shell construction with antiparallel incoming momentum:
      // solve w E+q sqrt(E^2-m^2)=A/2 by monotonic bisection.
      let lo=m,hi=24*m;
      for(let i=0;i<90;i++){const x=(lo+hi)/2;(w*x+q*Math.sqrt((x-m)*(x+m))<A/2)?lo=x:hi=x;}
      check(Math.abs(E-(lo+hi)/2)<1e-11*m,"incoming threshold");
      const above=1001/1000*E, below=999/1000*E;
      check(below>m&&2*(w*below+q*Math.sqrt((below-m)*(below+m)))<A,"below threshold");
      check(2*(w*above+q*Math.sqrt((above-m)*(above+m)))>A,"above threshold");
      const h=1e-5*m*m;
      check(d>0&&Math.abs((energy(m,q,s,A+h)-energy(m,q,s,A-h))/(2*h)/d-1)<1e-7,"slope");
      geom++;
      if(s===0){
        if(x===xstar)check(Math.abs(E-2*m)<1e-13*m,"crossing");
        else check((E>2*m)===(x<xstar),"activation ordering");
        races++;
      }
      if(x===.71||x===xstar||x===1.79){
        // Use rescaled x = B*d*(A-A0) so the exponential term need not underflow.
        // E_+ - E_- = q sqrt(A^2-4m^2 s)/s; at s=0 the upper limit is infinite.
        const B=1200/m;
        const val=mid(y=>{
          const v=y/(B*d), a=A+v;
          const z=B*(energy(m,q,s,a)-E);
          const width=s===0?Infinity:q*Math.sqrt(a*a-4*m*m*s)/s;
          return phi3(m,v)*(B*d)**2/c3(m)*Math.exp(-z)*(-Math.expm1(-B*width));
        },0,45,400);
        maxLap=Math.max(maxLap,Math.abs(val/2-1));
        check(Math.abs(val/2-1)<.035,"endpoint Laplace scaling");
        laplace++;
      }
    }
  }
  for(const u of [1e-2,1e-3,1e-4,1e-5]){
    const v=u*m*m, ratio=phi3(m,v)/(c3(m)*v*v);
    max3=Math.max(max3,Math.abs(ratio-1));
    check(Math.abs(ratio-1)<.002,"factorized 3-body threshold");
    threshold++;
  }
}
for(const q of [.2,.6,1.2,1.8]){
  for(let j=4;j<=25;j++){
    const d=2**(-j), w0=Math.hypot(q,Math.sqrt(d/2)),w1=Math.hypot(q,Math.sqrt(d));
    // Stable exact Jacobian across both dyadic faces; no s=0 atom.
    const gain=(d/2)/(w0+w1)*d**(-.5);
    check(gain>0&&gain<=Math.sqrt(d)/(4*q),"annular half-power shell");
    dyadic++;
  }
}
const result={geometry:geom,phaseThreshold:threshold,recoilLaplace:laplace,
  crossing:races,weightedShell:dyadic,max3,maxLap};
if(typeof console!=="undefined")console.log(JSON.stringify(result));
