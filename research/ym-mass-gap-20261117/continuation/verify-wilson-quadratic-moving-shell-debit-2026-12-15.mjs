import assert from "node:assert/strict";
let windows=0, kernels=0, cutoffs=0;
const close=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t*(1+Math.abs(a)+Math.abs(b)),[a,b].join(" vs "));
for(let L of [5,6,9,16,25,32])for(let j=0;j<L;j++){
 const k=2*Math.PI*(j<=L/2?j:j-L)/L;
 const raw=Array.from({length:L},(_,z)=>z===0?0:(1+Math.min(z,L-z))*Math.exp(-.4*Math.min(z,L-z)));
 raw[0]=-raw.reduce((s,x)=>s+x,0);
 let cos=0,sin=0,bud=0,taylor=0;
 for(let z=0;z<L;z++){const q=Math.min(z,L-z);cos+=raw[z]*Math.cos(k*z);sin+=raw[z]*Math.sin(k*z);bud+=q*q*Math.abs(raw[z]);taylor+=raw[z]*(Math.cos(k*q)-1);}
 close(sin,0);close(cos,taylor);assert.ok(Math.abs(cos)<=k*k*bud/2+1e-12);kernels++;
}
// Exact model energies/vertex for a symmetric bond cell on a nearest-neighbor ring.
// Test the genuine signed interference via plane-wave matrices, not a Wilson simulation.
for(let L of [9,13,21,33])for(let i=0;i<L;i++)for(let j=1;j<L;j++){
 const p=2*Math.PI*i/L, k=2*Math.PI*j/L, q=p+k;
 const Ei=3-2*Math.cos(p),Ej=3-2*Math.cos(q), w=Ej-Ei;
 if(w<=1e-8) continue;
 for(let B of [.7,2,4]){
  const x=(3-(Math.cos(p)+Math.cos(q)))/Math.sqrt(L);
  let re=0,im=0;
  for(let y=0;y<L;y++){
    const phase=(p-q+k)*y;
    const c=Math.cos(phase),s=Math.sin(phase);
    re+=3*c/(L*Math.sqrt(L)); im+=3*s/(L*Math.sqrt(L));
    for(const u of [-1,1])for(const d of [p*u,-q*u]){
      re-=Math.cos(phase+d)/(2*L*Math.sqrt(L));
      im-=Math.sin(phase+d)/(2*L*Math.sqrt(L));
    }
  }
  close(re,x);close(im,0);
  const M=(1+.2*Math.cos(k))/Math.sqrt(L), Q=re, S=Q-2*M;
  const K=Math.exp(-B*Ei)*(-Math.expm1(-B*w));
  close(K*(S*S-4*M*M),K*(Q*Q-4*Q*M));windows++;
 }
}
for(let j=0;j<40;j++){
 const u=j/3;
 const R=Math.exp(u/2);
 close(R*Math.exp(-u)+1/R,2*Math.exp(-u/2));cutoffs++;
}
console.log(JSON.stringify({even_periodic_kernels:kernels,oriented_transition_checks:windows,cutoff_balances:cutoffs}));
