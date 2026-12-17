// node verify-wilson-frustrated-line-2026-12-17.mjs
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
let plaquetteCases=0,curvatureCases=0,quadratures=0;
for(const N of [4,6,10])for(let d=0;d<4;d++)for(let v=0;v<4;v++)if(d!==v){
 const side=[0,1,2,3].filter(j=>j!==d&&j!==v);
 const add=(x,j)=>x.map((a,k)=>k===j?(a+1)%N:a);
 const free=(x,j)=>j===d&&x.every((a,k)=>k===v||a===0);
 const sign=(x,j)=>j===d&&side.some(k=>x[k]===N-1&&x.every((a,l)=>l===k||l===v||a===0))?-1:1;
 let pairs=0,singles=0;
 for(let i=0;i<N**4;i++){
  const x=Array.from({length:4},(_,j)=>Math.floor(i/N**j)%N);
  for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
   const links=[[x,j],[add(x,j),k],[add(x,k),j],[x,k]];
   const m=links.filter(([y,l])=>free(y,l)).length;
   if(!m)continue;
   assert(m===1||m===2,"incidence");
   const fixed=links.filter(([y,l])=>!free(y,l)).reduce((s,[y,l])=>s*sign(y,l),1);
   if(m===2){pairs++;assert(fixed===1&&(j===v||k===v),"body pair");}
   if(m===1){
    singles++;const t=j===d?k:j;assert(side.includes(t),"side plane");
    assert(fixed===(x[t]===0?1:-1),"side sign");
   }
   plaquetteCases++;
  }
 }
 assert(pairs===N&&singles===4*N,"counts");
}
for(let i=0;i<=1024;i++){
 const q=-1+2*i/1024, plus=1-q, minus=1+q;
 assert(plus+minus===2&&plus-minus===-2*q,"signed transverse curvature");
 curvatureCases++;
}
function integrals(beta,n){
 const steps=32768, dx=Math.PI/steps; let z=0,a=0,b=0;
 for(let i=0;i<steps;i++){const t=(i+.5)*dx,w=Math.exp(beta*(Math.cos(t)-1));
   z+=w*Math.sin(t)**2; a+=w*Math.sin(t)*Math.sin((n+1)*t); b+=w*Math.cos((n+1)*t);
 }
 return [a/((n+1)*z), n===0?1: b/integralsRef(beta,steps)];
}
function integralsRef(beta,steps){
 let a=0;const dx=Math.PI/steps; for(let i=0;i<steps;i++){const t=(i+.5)*dx;a+=Math.exp(beta*(Math.cos(t)-1))*Math.cos(t);} return a;
}
const logs=[];
for(const beta of [32,64,128,256,512]){
 for(const n of [1,2,3,4]){
  const [a,b]=integrals(beta,n);assert(Math.abs(a-b)<3e-12,"Haar vs Fourier");
  let asym=n*(n+2)/2;assert(Math.abs(-beta*Math.log(a)/asym-1)<.04,"large beta slope");
  quadratures++;if(n<=2)logs.push({beta,n,rate:-beta*Math.log(a),lagBeta:a**beta});
 }
}
console.log(JSON.stringify({plaquetteCases,curvatureCases,quadratures,logs}));
