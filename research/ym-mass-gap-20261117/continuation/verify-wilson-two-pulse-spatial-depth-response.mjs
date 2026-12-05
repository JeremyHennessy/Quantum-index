import assert from 'node:assert/strict';
const q=3-2*Math.sqrt(2);
let blocks=0,layerChecks=0;
for(let i=1;i<=96;i++)for(let j=0;j<=96;j++){
 const l=i/12,theta=Math.PI*j/96,t=1-Math.cos(theta);
 const c=1+Math.cos(theta),s=Math.sin(theta),d=l+2;
 const A=[[d,0,-c,s], [0,d,-s,-c],[-c,-s,d,0],[s,-c,0,d]]
   .map((r,k)=>[...r,...[0,1,2,3].map(a=>a===k?1:0)]);
 for(let k=0;k<4;k++){
  const p=A[k][k];for(let a=k;a<8;a++)A[k][a]/=p;
  for(let r=0;r<4;r++)if(r!==k){const f=A[r][k];for(let a=k;a<8;a++)A[r][a]-=f*A[k][a];}
 }
 const D=l*(l+4)+2*t,v=l*(l+t)/D;
 assert(Math.abs(l*A[0][4]-l*d/D)<1e-12);
 assert(Math.abs(l*(A[0][6]-A[0][4])+v)<1e-12);
 assert(Math.abs(Math.abs(l*A[0][7])-l*Math.abs(s)/D)<1e-12);
 assert(l*d/(l*(l+4))-l*d/D<=2*t/(l+t)+1e-12);
 blocks++;
}
for(const w of [3,8,17,49,80,140])for(const h of [4,10,21,52,86]){
 let u=new Float64Array(w*h);
 for(let i=0;i<80;i++){
  const v=new Float64Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const k=x+w*y;
   v[k]=((x?u[k-1]:1)+(x+1<w?u[k+1]:1)+(y?u[k-w]:1)+(y+1<h?u[k+w]:1))/8;
  }
  u=v;
 }
 const m=2*(w+h),z=Math.min(w,h);
 for(let d=0;d<5;d++){
  let tail=0;
  for(let y=d;y<h-d;y++)for(let x=d;x<w-d;x++)tail+=u[x+w*y]**2;
  const asym=q**(2*d+2)/(1-q*q);
  assert(Math.abs(tail/m-asym)<=(10*(d+1)/m+10*(z+1)*q**z));
  if(z>=49)assert(Math.abs(tail/m-asym)<0.003);
  if(d===1&&z>=49)assert(tail/m>0.8*asym);
  layerChecks++;
 }
}
console.log({blocks,layerChecks});

