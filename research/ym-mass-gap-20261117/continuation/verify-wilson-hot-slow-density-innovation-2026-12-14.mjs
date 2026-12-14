// Exact identities are proved in the note; this deterministic replay probes algebra and factors.
const A=(ok,label)=>{if(!ok)throw Error(label)};
const near=(a,b)=>Math.abs(a-b)<2e-10*(1+Math.abs(a)+Math.abs(b));
let rng=16002026;const ran=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/2**32);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), length=a=>Math.sqrt(dot(a,a));
const scale=(a,f)=>a.map(x=>f*x),plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>plus(a,scale(b,-1));
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const rot=(q,v)=>mul(mul(q,[0,...v]),conj(q)).slice(1);
let circles=0,caps=0,samples=0;
for(let j=0;j<96;j++){
  let U=Array.from({length:4},()=>{let q=Array.from({length:4},()=>2*ran()-1);return scale(q,1/length(q))});
  if(j===0)U=Array(4).fill([1,0,0,0]);
  if(j===1)U=[[0,1,0,0],[1,0,0,0],[1,0,0,0],[1,0,0,0]];
  const transport=[conj(U[0]),conj(U[1]),U[2],U[3]];
  const around=transport.reduce((q,u)=>mul(u,q),[1,0,0,0]), imag=around.slice(1);
  const first=length(imag)>1e-12?scale(imag,.5/length(imag)):[0.5,0,0];
  const w=[first];for(const u of transport)w.push(rot(u,w.at(-1)));
  A(length(minus(w[0],w[4]))<3e-12,"closed transported axis");
  const oriented=[[0,1],[1,2],[3,2],[0,3]],edge=[w[0],w[1],scale(w[3],-1),scale(w[4],-1)], div=Array.from({length:4},()=>[0,0,0]);
  for(let e=0;e<4;e++){const [x,y]=oriented[e];div[x]=plus(div[x],edge[e]);div[y]=minus(div[y],rot(conj(U[e]),edge[e]));}
  A(div.every(a=>length(a)<3e-12)&&near(edge.reduce((s,v)=>s+dot(v,v),0),1),"unit horizontal loop");
  circles++;
  const f=Array.from({length:4},()=>.3+ran());
  const weighted=edge.reduce((s,v,i)=>{const [x,y]=oriented[i];return s+dot(v,v)*(f[x]+f[y])/2},0);
  A(near(weighted,f.reduce((a,b)=>a+b,0)/4),"native profile Rayleigh");
  caps++;
}
for(const L of [32,64,128,1024]){
  const m=1.4,kappa=.7,B=1.2,eps=p=>Math.sqrt(m*m+4*kappa*Math.sin(p/2)**2), occ=x=>1/Math.expm1(B*x);
  for(const wave of [1,2]){
    const k=2*Math.PI*wave/L;let weight=0,signed=0;
    for(let i=0;i<L;i++){
      const p=2*Math.PI*i/L-Math.PI,q=p+k,e=eps(p),f=eps(q),delta=e-f;
      const v=m*m+4*kappa*Math.sin(p/2)*Math.sin(q/2)*Math.cos(k/2);
      const direct=m*m+kappa*((Math.cos(p)-1)*(Math.cos(q)-1)+Math.sin(p)*Math.sin(q)+(1-Math.cos(p)-Math.cos(q)+Math.cos(p-q)))/2;
      const rad=2*kappa*Math.sin(k/2)**2-(e-f)**2/2;
      A(near(direct,v)&&near(e*f-v,rad),"native harmonic bond coefficient");
      if(delta>1e-10&&delta<2*m){
        const w=occ(f)*(1+occ(e))/L;
        weight+=w*(e*f+v)**2/(4*e*f);signed+=w*(e*f-v)**2/(4*e*f);
      }
      samples++;
    }
    A(weight>.02&&signed<.1*k**4,"positive slow density versus signed cancellation");
  }
}
console.log(JSON.stringify({circles,caps,samples,frequencyFamilies:8}));
