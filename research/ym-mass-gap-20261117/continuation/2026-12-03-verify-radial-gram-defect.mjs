import assert from 'node:assert/strict';
let checks=0;
for(let j=1;j<=50;j++)for(let k=0;k<=70;k++){
 const b=Math.sqrt(j),u=[1,0],v=[Math.cos(Math.PI*k/70),Math.sin(Math.PI*k/70)];
 for(const t of [-2,-1,0,1,2]){
  const xi=[t,.37*t],z=v.map((v,i)=>b*(u[i]+v)+xi[i]),r=Math.hypot(...z);
  if(r===0)continue;
  const h=1-v[0],s=xi[0]**2+xi[1]**2;
  for(const q of [u,v]){
   const tv=b*(z.reduce((a,z,i)=>a+z*q[i],0)/r-1);
   assert.ok(-tv<=(2*b*b*h+s)/b+1e-10);checks++;
  }
 }
}
// The log-MGF curvature of the tilted χ4 radial law, numerical quadrature only.
for(let i=-10;i<=40;i++){
 const t=i/4; let w=0,f=0,g=0;
 for(let k=1;k<2000;k++){
   const x=k/100,q=x**3*Math.exp(-x*x/2+t*x-(t>0?t*t/2:0));
   w+=q;f+=x*q;g+=x*x*q;
 }
 assert.ok(g/w-(f/w)**2<=1+1e-8);checks++;
}
console.log(checks);
