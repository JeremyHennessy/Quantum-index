// Node.js (no dependencies), or run the same source in a JS VM.
// Independent sphere image vs. character trace, and balanced matrix checks.
const check=(p,s)=>{if(!p)throw Error(s)};
const close=(x,y,e,s)=>check(Math.abs(x-y)<=e*(1+Math.abs(y)),s+": "+x+" != "+y);
const pi=Math.PI;
function images(rho,d) {
  let s=0,t=0;
  for(let j=-10;j<=10;j++){
    const x=d+2*pi*j, f=Math.exp(-x*x/(2*rho));
    s+=x*f;t+=x*x*x*f;
  }
  const k=Math.exp(rho/2)*Math.sqrt(2*pi)*s/(2*rho**1.5*Math.sin(d));
  return [k,(3-rho-t/(rho*s))/2];
}
function characters(rho,d) {
  let k=0,e=0;
  for(let m=1;m<331;m++){
    const en=(m*m-1)/2, chi=d===0?m:Math.sin(m*d)/Math.sin(d), a=m*chi*Math.exp(-rho*en);
    k+=a;e+=en*a;
  }
  return [k,e];
}
let heat=0;
for(const s of [.037,.055,.08,.125,.21,.33,.77,.99])
 for(let j=1;j<=32;j++) {
   const x=j/32*pi*.43;const [k,c]=images(s,x),[kr,er]=characters(s,x);
   close(k,kr,5e-10,"two compact heat representations");
   close(k*c,s*er,4e-10,"two compact electric derivatives");
   heat+=2;
 }
let thermal=0,tail=0;const moments=[];
for(let b of [.53,.79,.97,1.32]){
 const [z,e]=characters(b,0);
 for(const h of [.036,.018,.009,.0045,.00225,.001125]){
   let mass=0,work=0,varDiag=0;const sums=[0,0,0,0];
   const norm=2/pi/z, [q0,e0]=characters(h,0),contact=h*e0/q0;
   const n=4000, hi=Math.min(pi/Math.sqrt(h)-1e-9,13),R=[2,3,4,5], dr=hi/n;
   for(let i=0;i<n;i++){
     const r=(i+.5)*dr, d=r*Math.sqrt(h),[kh,ch]=images(h,d),[kb]=characters(b-h,d);
     const w=norm*kh*kb*Math.sin(d)**2*Math.sqrt(h)*dr;
     mass+=w;work+=w*ch;varDiag+=w*(contact-ch)**2;
     for(let j=0;j<R.length;j++)if(r>R[j])sums[j]+=w*(1+r)**3;
   }
   close(mass,1,1.2e-10,"one original period, no diagonal substitution");
   close(work,h*e/z,1.5e-10,"full derivative is the independent character heat trace energy");
   check(varDiag>2.7,"diagonal deletion fails under actual compact free Gibbs");
   if(h===.001125)close(varDiag,15/4,0.004,"near-diagonal squared contact error persists");
   moments.push([b,h,varDiag]);
   thermal+=h===.001125?4:3;
   for(let j=0;j<R.length;j++){
     check(sums[j]<128*Math.exp(-(R[j]**2)/5),"source-weighted compact tail");tail++;
   }
 }
}
let seed=183461751;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const sum=a=>a.reduce((s,x)=>s+x,0);
let window=0,operator=0,pressure=0;
for(let n=3;n<=12;n++)for(let rep=0;rep<15;rep++){
 const t=.002+.045*rnd(),b=9*t+1.9*rnd(),v=b/2-2*t;
 const e=Array.from({length:n},(_,i)=>i<2?0:i===2?1e-11:4*i*rnd());
 const mat=()=>Array.from({length:n},()=>Array(n).fill(0)), s=mat(),q=mat();
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
   s[i][j]=s[j][i]=(rnd()-.5)*5;q[i][j]=q[j][i]=(rnd()-.5)*.16;
 }
 // Maximum absolute row sum dominates spectral norm of the Hermitian q.
 const delta=Math.max(...q.map(a=>sum(a.map(Math.abs))));
 const z=t0=>sum(e.map(x=>Math.exp(-t0*x))), z0=z(b);
 const eps=delta*Math.sqrt(z(b-4*t)/z0);
 let src=0,comp=0,prec=0,deltaMark=0;
 const nu0=Array(6).fill(0),nu1=Array(6).fill(0);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const g=e[i]+e[j], w=Math.exp(-v*g)/z0,
     d=s[i][j]*Math.exp(-t*g), f=d+q[i][j],omega=e[j]-e[i];
   src+=w*d*d;
   const direct=Math.exp(-b*g/2)*s[i][j]**2/z0;
   comp+=direct;
   prec+=w*q[i][j]**2;deltaMark+=w*Math.abs(f*f-d*d);
   const b0=omega===0?0:Math.abs(omega)<1e-10?(omega>0?1:2):
            Math.abs(omega)<1?(omega>0?3:4):5;
   nu0[b0]+=direct;nu1[b0]+=w*f*f;
 }
 close(src,comp,1e-13,"both exact physical legs preserved");
 const k2=sum(e.map((ee,i)=>Math.exp(-b*ee)*sum(s[i].map(x=>x*x))))/z0;
 check(src<=k2+1e-11,"thermal source norm");
 check(prec<=eps*eps+1e-11,"balanced arbitrary amplification");
 check(deltaMark<=eps*(2*Math.sqrt(k2)+eps)+1e-11,"total-variation norm bound");
 operator+=4;
 for(let j=0;j<6;j++){
   check(Math.abs(nu0[j]-nu1[j])<=eps*(2*Math.sqrt(k2)+eps)+1e-11,"no lower edge or plateau lost");window++;
 }
 const bh=b-4*t, em=tt=>sum(e.map(x=>x*Math.exp(-tt*x)))/z(tt);
 for(let tt of [bh,b/2,b,b*2]){
   check(em(tt)<=2/tt*Math.log(z(tt/2)/z(tt))+1e-11,"convex relative heat debit");pressure++;
 }
}
console.log({compactHeatChecks:heat,originalThermalChecks:thermal,weightedTailChecks:tail,twoLegChecks:operator,bandChecks:window,pressureChecks:pressure,mostRefinedSquaredContact:moments.filter(q=>q[1]===.001125).map(q=>q[2])});
