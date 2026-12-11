// node verify-wilson-flat-annular-pair-count.mjs
const assert=(x,m)=>{if(!x)throw Error(m)};
const tau=2*Math.PI,NORM=x=>Math.hypot(...x), mul=(x,k)=>x.map(t=>t*k);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), sub=(a,b)=>a.map((x,i)=>x-b[i]);
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const principal=(x,a)=>{const r=tau/a;return x-r*Math.floor(x/r+.5)};
const energy=(p,a)=>2/a*Math.asinh(NORM(p.map(x=>Math.sin(a*x/2))));
const grad=(p,a)=>{const S=NORM(p.map(x=>Math.sin(a*x/2)));return p.map(x=>Math.sin(a*x)/(2*S*Math.sqrt(1+S*S)));};
const c0=2*Math.asinh(Math.sqrt(3))/(Math.PI*Math.sqrt(3));
let rng=912321,kin=0,greens=0,zero=0,points=0,pairs=0,scat=0,counts=0, Bose=0, alias=0;
const rand=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/2**32);
for(let n=0;n<4500;n++){
 const a=.008+.31*rand(),x=[1,2,3].map(()=>((2*rand()-1)*Math.PI/a)),q=[1,2,3].map(()=>((2*rand()-1)*1.1));
 const E=energy(x,a),r=NORM(x),y=sub(x,q).map(v=>principal(v,a));
 assert(NORM(grad(x,a))<1,'strict gradient independent formula');
 assert(E<=r+1e-11&&E>=c0*r-1e-11&&r-E<=a*a*r*r*r/12+1e-10,'global dispersion sandwich');
 assert(Math.abs(E-energy(y,a))<NORM(q)+1e-12,'shortest periodic scattering');
 if(y.some((v,i)=>Math.abs(v-(x[i]-q[i]))>a)){alias++;}
 kin++;
}
for(const a of [.021,.13,.25])for(const n of [6,9,14,17])for(const k of [.05,.42,1.25,2.6]){
 const B=a*n,E=energy([k,0,0],a),D=(2/a*Math.sin(a*k/2))**2;
 const u=Math.exp(-a*E),res=a/(2*Math.sinh(a*E)),g=j=>res*(u**j+u**(n-j))/(1-u**n);
 for(let h=1;h<n-1;h++){
  let Z=0,T=0;
  for(let l=0;l<n;l++){
    const v=2*Math.PI*l/n,d=(2/a*Math.sin(v/2))**2;
    Z+=Math.cos(v*h)/(d+D)/(a*n);
    T+=Math.cos(v*h)*d/(d+D)/(a*n);
  }
  assert(Math.abs(g(h)-Z)<2e-8*Math.max(1,g(h)),'periodic Gaussian spectrum via direct DFT');
  assert(Math.abs(T+D*g(h))<2e-8*Math.max(1,Math.abs(T)),'noncontact electric all two images');
  if(k===.05){
   let h0=0;
   for(let l=1;l<n;l++)h0+=Math.cos(2*Math.PI*l*h/n)/B;
   assert(Math.abs(h0+1/B)<2e-10,'exact central derivative only static remainder');zero++;
  }
  greens+=2;
 }
}
function grid(a,M,sectors){
 const step=M.map(m=>tau/(a*m));const h=Math.max(...step),d=Math.sqrt(step.reduce((s,x)=>s+x*x,0))/2,cell=step.reduce((x,y)=>x*y,1);
 const idx=M.map(m=>Array.from({length:m},(_,j)=>j-Math.floor(m/2)));
 for(const twist of sectors)for(const n of [[1,0,0],[1,1,0],[1,1,1]]){
  const q=n.map((x,i)=>x*step[i]),Q=NORM(q),v=mul(q,1/Q);
  const bands=[.018,.06,.18,.42],cap=bands.map(()=>({p:0,t:0}));const R=Math.max(3,2*Q+1),small=a*R<.85;
  for(const i of idx[0])for(const j of idx[1])for(const l of idx[2]){
   const x=[i,j,l].map((z,i)=>principal((z+twist[i])*step[i],a)),y=sub(x,q).map(z=>principal(z,a));
   const e1=energy(x,a),e2=energy(y,a),ps=(e1+e2)**2-Q*Q,ts=(e1-e2)**2-Q*Q;
   const r=NORM(x),t=NORM(y),z=dot(x,v),rho=NORM(sub(x,mul(v,z)));
   if((i+j+l)%13===0)assert(Math.abs(e1-e2)<Q+3e-12,'exact grid thermal difference');
   if(!small||Math.max(r,t)>R||NORM(sub(y,sub(x,q)))>1e-9)continue;
   // Bounds use the worst mesh error a² R³/6 from the two modes, not fitted counts.
   const blur=a*a*R**3/6;
   const u=r+t,diff=Q-Math.abs(r-t);
   assert(u>=Math.sqrt(Q*Q+4*rho*rho)-2e-12,'direct pair cylinder geometry');
   if(r*t>0)assert(diff>=Q*rho*rho/(2*r*t)-2e-11,'direct scattering cylinder geometry');
   for(const [k,delta] of bands.entries()){
    const er=delta/Q+blur;
    if(Math.abs(ps)<=delta){
     assert(u<=Q+er+1e-10&&rho*rho<=(2*Q*er+er*er)/4+1e-10,'pair collar');
     cap[k].p++;pairs++;
    }
    if(Math.abs(ts)<=delta){
     assert(diff<=er+1e-10&&rho*rho<=2*R*R*er/Q+1e-10,'scattering collar');
     cap[k].t++;scat++;
    }
   }
   points++;
  }
  if(small)for(const [k,delta]of bands.entries()){
   const er=delta/Q+a*a*R**3/6;
   const rP=Math.sqrt((2*Q*er+er*er)/4),rT=Math.sqrt(2*R*R*er/Q);
   assert(cap[k].p*cell<=Math.PI*(rP+d)**2*(Q+er+2*d)+1e-9,'translated-grid pair cell cover');
   assert(cap[k].t*cell<=Math.PI*(rT+d)**2*(2*R+2*d)+1e-9,'translated-grid scattering cell cover');counts+=2;
  }
 }
}
for(const [a,M] of [[.16,[32,38,45]],[.1,[38,43,51]],[.07,[52,57,60]]])grid(a,M,[[0,0,0],[.013,.19,-.37],[.49,.48,-.45]]);
const occ=(B,E)=>E<1e-13?1/B:E/Math.expm1(B*E);
for(const B of [.6,1.25,2,7,10])for(const e of [0,1e-9,.025,.11,.6,1,2.5,5,12,30])for(const f of [0,.2,.7,1.3,2.5,5,13,26]){
 const m=Math.min(e,f),M=Math.max(e,f),k=occ(B,m)*(M+occ(B,M))*Math.exp(B*m);
 assert(k<=(m+1/B)*(M+1/B)+1e-9,'paid normalized original-period Bose tail, including exact limit at zero');
 Bose++;
}
for(const a of [.003,.02,.14,.25])for(const q of [.7,1.4,2.1])for(const x of [.25,.35,.5,.62]){
 const et=energy([q*x,0,0],a)+energy([q*(1-x),0,0],a);
 assert(et<q&&q-et>0,'true finite mesh collinear pair leaks spacelike');
}
console.log(JSON.stringify({dispersion:kin,periodicAndElectricDFT:greens,derivativeOnlyZero:zero,gridPoints:points,collarPairs:pairs,collarScattering:scat,translatedCellCounts:counts,boseControls:Bose,wrappedKinematicTests:alias,collinearSpacelikeChecks:48}));
