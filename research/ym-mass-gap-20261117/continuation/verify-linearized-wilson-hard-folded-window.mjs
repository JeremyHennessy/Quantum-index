const ck=(p,m)=>{if(!p)throw Error(m)};
const pi=Math.PI, energy=(p,a)=>2/a*Math.asinh(Math.hypot(...p.map(x=>Math.sin(x/2))));
let labels=0, weights=0, zeroAtoms=0;
for(const N of [12,24,48]){
 const a=1/N,P=1,eta=pi/3,safe=eta/2,floor=2/a*Math.asinh(Math.sin(safe/(2*Math.sqrt(3))));
 const pwrap=x=>x-N*Math.floor((x+N/2)/N);
 for(let i=-N/2;i<N/2;i++)for(let j=-N/2;j<N/2;j++)for(let k=-N/2;k<N/2;k++){
  const p=[i,j,k].map(n=>2*pi*n/N);
  if(Math.hypot(...p)<eta)continue;
  const e=energy(p,a);ck(e>=floor,"hard energy");labels++;
  for(const q of [0,1]){
   const qphys=2*pi*q; if(a*qphys>eta/2+1e-14)continue;
   const qq=[pwrap(q-i),pwrap(-j),pwrap(-k)].map(n=>2*pi*n/N),f=energy(qq,a);
   ck(f>=floor-1e-12,"partner energy");ck(e+f>=2*floor-1e-12,"creation");
   if(q===0){ck(Math.abs(e-f)<1e-12,"zero Bohr despite hard energy");zeroAtoms++;}
   for(const t of [0,.125,.5,.875,1]){ck((P-t)*e+t*f>=P*floor-1e-12&&t*e+(P-t)*f>=P*floor-1e-12,"mixed thermal");weights+=2;}
  }
 }
}
console.log({labels,weights,zeroAtoms});
