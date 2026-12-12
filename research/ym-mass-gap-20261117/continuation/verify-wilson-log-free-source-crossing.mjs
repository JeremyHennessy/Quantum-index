// Verify dyadic physical-scale covariance planning and independent Fourier control.
// node verify-wilson-log-free-source-crossing.mjs
const ok=(c,m)=>{if(!c)throw Error(m)}
const kappa=0.25, xi=2**(-kappa), c=(1-xi)/2
let stages=0, terminal=0, integrals=0, minTrap=0, continuum=0
const ps=[.25,1,2,4,5,8],K=18
for(let l=-6;l<=30;l++)for(const scale of [1,1.17,1.70])for(const x of [1,1.3,3,14,49]){
 const t=2**l*scale,R=x*Math.sqrt(1+t)
 const J=t>1?Math.ceil(Math.log2(t)):0
 let r=R
 for(let j=0;j<J;j++){
   const tj=t*2**(-j), delta=c*R*xi**j
   const w=1/Math.sqrt(1+tj/2)
   const ex=-w*delta+K*(tj/2)*(Math.cosh(w)-1)
   ok(r-delta>=R/2,"strict radius budget")
   ok(w*delta+1e-14>=c*x*2**(j/4)/Math.sqrt(2),"crossing exponent gain")
   ok(ex<=K-c*x*2**(j/4)/Math.sqrt(2)+1e-12,"one-form crossing cost")
   for(const p of ps){
     const q=(p+1)/2
     ok(((1+t)/(1+tj/2))**q<=2**(q*(j+1))*(1+1e-14),"dyadic norm debit")
   }
   r-=delta;stages++
 }
 ok(r>=R/2 && t*2**(-J)<=1+1e-12,"finite last step")
 terminal++
}
function integrate(f,lo,hi,n=12000){
 const h=(hi-lo)/n
 let s=0
 for(let i=0;i<n;i++)s+=f(lo+(i+.5)*h)
 return s*h
}
for(const p of ps)for(const r of [1,2,8,31,127,1024,32768,1048576]){
 const R=1+r, T=R*R, c1=.2 
 const I=integrate(v=>Math.exp(-p*v-c1*r*Math.exp(-v/2)),0,Math.log(1+T))
 const J=2*r**(-2*p)*integrate(w=>w**(2*p-1)*Math.exp(-c1*w),r/Math.sqrt(1+T),Math.min(r,2048))
 // Second integral uses a different independent change of variables.
 ok(Math.abs(I-J)<=.002*Math.max(I,J),"covariance integral scaling")
 const n=Math.ceil(2*p), fact=Array.from({length:n},(_,j)=>j+1).reduce((a,b)=>a*b,1)
 ok(I*R**(2*p)<=2*2**(2*p)*(1/(2*p)+1/c1+fact/c1**(n+1)),"finite integration control")
 integrals++
}
for(const p of ps)for(const r of [2**16,2**24,2**32,2**40,2**48]){
 const L=Math.log(r), T=2*r*r/L
 const ratio=t=>Math.exp(-r*r/t+(p+1)*Math.log(1+t))
 ok(ratio(T)>=1 && ratio(2*T)>=1,"independent min-test crossing")
 const lower=T*(1+2*T)**(-p-1)
 ok(lower*r**(2*p)>=L**p/6**(p+1),"provable log trap lower bound")
 minTrap++
}
for(const r of [.125,.25,.75,1,2,7,15])for(const k of [.26,.7,1,1.3]){
 // One transverse Maxwell curvature component across a separation orthogonal
 // to its plane, using a second-difference estimator against the exact derivative.
 const R=r*k, h=R/2**12
 const G=s=>1/(4*Math.PI**2*(R*R+s*s))
 const d2neg=-2*(G(h)+G(-h)-2*G(0))/(h*h)
 const exact=1/(Math.PI**2*R**4)
 ok(Math.abs(d2neg/exact-1)<2e-7,"massless curvature power floor")
 continuum++
}
console.log(JSON.stringify({dyadicStages:stages,terminalGeometry:terminal,pairedIntegralChecks:integrals,minLogTrapChecks:minTrap,continuumMaxwellAxes:continuum}))
