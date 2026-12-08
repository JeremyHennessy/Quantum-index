// Exact seam incidence and independently evaluated radial densities.
let incidence=0, densities=0,peak=0;
for(let N=3;N<=53;N++){
 const xs=Array.from({length:Math.floor(N/2)},(_,i)=>2*i),set=new Set(xs);
 // Each spatial target direction 1 is indexed by x1 freely, separated on all 3 other axes.
 for(let nu=1;nu<=3;nu++) for(let j=0;j<N;j++){
  if(set.has(j)&&set.has((j+1)%N)) throw Error("two targets in one plaquette");
  incidence++;
 }
 if(N*xs.length**3<N**4/27)throw Error("packing");
}
function z(k){
 // Integral sin²r exp[k(cos r−1)] from 0 to pi; Haar normalization cancels.
 const h=Math.PI/3200;let s=0;
 for(let j=1;j<3200;j++) {const r=j*h;s+=Math.sin(r)**2*Math.exp(-2*k*Math.sin(r/2)**2);}
 return h*s;
}
for(const k of [0,.1,1,5,20,100,1000,10000]){
 const den=z(k);
 for(let i=0;i<=128;i++)for(let j=0;j<=128;j++){
  const r=Math.PI*i/128,a=Math.PI*j/128;
  const b=k*Math.sin(r)*Math.sin(a);
  const mix=b===0?1:-Math.expm1(-2*b)/(2*b);
  const rho=Math.sin(r)**2*Math.exp(-2*k*Math.sin((r-a)/2)**2)*mix/den;
  const v=rho/Math.sqrt(1+k);peak=Math.max(v,peak);
  if(!(v>=0&&v<2))throw Error("radial");
  densities++;
 }
}
console.log({incidence,densities,peak});
