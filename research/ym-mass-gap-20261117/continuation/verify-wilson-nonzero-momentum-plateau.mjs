// Node >=18; exact finite geometry plus independent floating summation.
const dirs=[[0,1],[0,2],[1,2]];
let coeffs=0, mirrors=0, parityPairs=0, checks=0;
const need=(x,t)=>{if(!x)throw Error(t)};
for(const L of [5,7,11,13]){
 const mod=x=>(x%L+L)%L, V=L**3, k=2*Math.PI/L;
 const edge=(v,d)=>d*V+(mod(v[0])*L+mod(v[1]))*L+mod(v[2]);
 const move=(v,d)=>v.map((x,i)=>x+(i===d));
 const face=(v,[d,e])=>[[v,d],[move(v,d),e],[move(v,e),d],[v,e]];
 const id=edges=>edges.map(([v,d])=>edge(v,d)).sort((a,b)=>a-b);
 const setfaces=[];
 for(let o=0;o<dirs.length;o++){
  let poly=Array(L).fill(0), re=0, im=0, gain=0;
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
   const v=[x,y,z], E=face(v,dirs[o]), b=dirs[o].includes(0)?1:0, C=2*x+b;
   const reflected=E.map(([a,d])=>[[-a[0]-(d===0),a[1],a[2]],d]);
   need(id(reflected).join()===id(face([-x-b,y,z],dirs[o])).join(),'reflection');
   mirrors++;
   if(L<=7)setfaces.push(id(E));
   // Directed link midpoints and independent complex Fourier expression.
   for(const [a,d] of E){
    const u=2*a[0]+(d===0);
    poly[mod(C+u)]++;poly[mod(C-u)]++;
    re+=Math.cos(k*C)*Math.cos(k*u);im+=Math.sin(k*C)*Math.cos(k*u);
   }
   gain+=Math.cos(k*C)**2;
  }
  const base=o===2?2:1, plus=o===2?0:1;
  poly[0]-=2*V*base;poly[1]-=V*plus;poly[L-1]-=V*plus;
  need(poly.every(x=>x===poly[0]),'mod cyclotomic primitive root');
  coeffs+=poly.length;
  need(Math.abs(re/V-(base+plus*Math.cos(k)))<1e-11 && Math.abs(im/V)<1e-11,'independent Fourier coefficient');
  need(Math.abs(gain/V-0.5)<1e-12,'vacuum intensity');
  checks+=2;
 }
 if(L<=7){
  const keys=new Set(setfaces.map(e=>e.join()));
  need(keys.size===setfaces.length,'nonunique face');
  for(let i=0;i<setfaces.length;i++)for(let j=0;j<i;j++){
   const a=setfaces[i],b=setfaces[j], same=a.filter(e=>b.includes(e));
   need(same.length<=1,'aliased edge pair');
   need(!keys.has([...a.filter(e=>!b.includes(e)),...b.filter(e=>!a.includes(e))].sort((x,y)=>x-y).join()),'fundamental mark links two loop supports');
   parityPairs++;
  }
 }
}
console.log(JSON.stringify({exactCyclotomicCoefficients:coeffs,reflectedFaces:mirrors,exactFacePairs:parityPairs,independentFourierAndIntensityChecks:checks}));
