let checks=0; const ck=x=>{if(!x)throw Error("assert "+checks);checks++};
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0n);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(let k=1n;k<=120n;k++){
 const d=1n+k*k,C=1n-k*k,S=2n*k;
 const p=[0n,0n,1n],q=[S,0n,C];
 const pp=[[1n,0n,0n],[0n,1n,0n]],qq=[[C,0n,-S],[0n,d,0n]];
 for(let a=-7n;a<=7n;a++)for(let b=-7n;b<=7n;b++){
  let z=0n;
  for(const u of pp)for(const v of qq){
   const m=a*d*dot(u,v)+b*dot(cross(p,u),cross(q,v));
   z+=m*m;
  }
  ck(z===d*d*((a*C+b*d)**2n+(a*d+b*C)**2n));
  // Exact Simpson rule on [-1,1], no angular quadrature approximation.
  const kf=c=>(a*c+b)**2n+(a+b*c)**2n;
  ck(kf(-1n)+4n*kf(0n)+kf(1n)===8n*(a*a+b*b));
 }
}
// Radial integral: expand int_0^1 x^3(1-x)^3 dx=1/140.
ck(420n/4n-3n*420n/5n+3n*420n/6n-420n/7n===3n);
ck(140n*8n===1120n);ck(140n*6n===840n);
console.log(checks+" exact polarization and radial checks passed");
