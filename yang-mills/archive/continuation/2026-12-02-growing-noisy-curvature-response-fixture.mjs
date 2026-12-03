/* Geometry/prefix checks and a frozen-density derivative across a discontinuous readout. */
const assert=(v,m)=>{if(!v)throw Error(m);};
let state=0x70a7b991;
const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32);
let checked=0;
for(let test=0;test<1024;test++){
 const k=1+test%12, steps=Array.from({length:k},()=>{const L=3+2*Math.floor(7*rnd()),J=4+Math.floor(6*rnd());return {L,H:(2*J+7)*L};});
 const factors=steps.map(({H})=>16*(1+H)),P=factors.reduce((a,b)=>a*b,1);
 let radius=2,blocks=1;
 for(let j=0;j<k;j++){
  radius=steps[j].L*radius+2*steps[j].H;blocks*=factors[j];
  assert(radius+1<=blocks,"lifted radius bound");
 }
 let amplitude=1/P, perturb=1/(P*P);
 for(const [i,{H}] of steps.slice().reverse().entries()){
  assert(H*(amplitude+(i===0?0:1/P**2))<=1,"branch margin stays within product");
  amplitude=factors[k-i-1]*amplitude+1/P**2;
  perturb=factors[k-i-1]*perturb+1/P**2;
 }
 assert(perturb<=3/P,"telescoped seed difference");
 checked++;
}
for(const beta of [.25,1,3,8])for(const b of [0,.1,.3,.6]){
 const n=2400,h=.0002;
 const integral=t=>{
  let v=0,z=0;
  for(let i=0;i<n;i++){
   const x=-Math.PI+(i+.5)*2*Math.PI/n;
   const w=Math.exp(beta*(Math.cos(x-t)-1));
   z+=w;
   if(x>=b&&Math.sin(3*x)<.6)v+=w*Math.cos(2*x);
  }
  return v/z;
 };
 const t=.047;let s=0,z=0;
 for(let i=0;i<n;i++){
  const x=-Math.PI+(i+.5)*2*Math.PI/n;
  const w=Math.exp(beta*(Math.cos(x-t)-1));
  z+=w;
  if(x>=b&&Math.sin(3*x)<.6)s+=w*Math.cos(2*x)*(beta**2*Math.sin(x-t)**2-beta*Math.cos(x-t));
 }
 const fd=(integral(t+h)-2*integral(t)+integral(t-h))/h**2;
 assert(Math.abs(fd-s/z)<3e-6,"fixed coordinate score through threshold");
}
console.log(checked+" ancestry/amplification checks and 16 frozen-density switch checks passed");
