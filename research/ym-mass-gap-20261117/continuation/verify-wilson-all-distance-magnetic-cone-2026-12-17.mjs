import assert from 'node:assert/strict';
let checks=0;
const eq=(x,y)=>{assert.deepEqual(x,y);checks++};
function mul(q,r){const [a,b,c,d]=q,[e,f,g,h]=r;return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e]}
const v=[0,1,2,3].map(j=>Array.from({length:4},(_,i)=>Number(i===j))), J=v.slice(1).map(e=>v.map(x=>mul(e,x)));
const act=(m,x)=>v.map((_,i)=>x.reduce((s,y,j)=>s+m[j][i]*y,0));
const add=(x,y)=>x.map((z,i)=>z+y[i]), scale=(x,n)=>x.map(z=>z*n||0);
for(let k=-3;k<=3;k++)for(let l=-3;l<=3;l++)for(let m=-3;m<=3;m++)for(let o=-3;o<=3;o++){
 const x=[k,l,m,o]; let s=[0,0,0,0];
 for(let i=0;i<3;i++){const y=act(J[i],x); eq(y,mul(v[i+1],x));eq(act(J[i],y),scale(x,-1)); s=add(s,act(J[i],y));
 for(let j=0;j<3;j++){const xy=act(J[i],act(J[j],x));eq(xy,mul(mul(v[i+1],v[j+1]),x));}}
 eq(s,scale(x,-3));
}
// Independent integer walk counts: matrix multiplication vs exhaustive enumeration.
for(let L=3;L<=6;L++){
 const n=L*L, nbr=Array.from({length:n},(_,i)=>{
  const x=i%L,y=Math.floor(i/L);
  return [i,y*L+(x+1)%L,y*L+(x+L-1)%L,((y+1)%L)*L+x,((y+L-1)%L)*L+x];
 });
 for(let z=0;z<n;z++){
  let h=Array.from({length:n},(_,i)=>BigInt(i===z));
  for(let j=0;j<=6;j++){
   const g=Array(n).fill(0n);
   function walk(i,k){if(!k){g[i]++;return;} for(const r of nbr[i])walk(r,k-1);}
   walk(z,j);eq(h,g);
   for(let i=0;i<n;i++){
    const dx=Math.abs(i%L-z%L),dy=Math.abs(Math.floor(i/L)-Math.floor(z/L));
    if(j<Math.min(dx,L-dx)+Math.min(dy,L-dy))eq(h[i],0n);
   }
   h=nbr.map(row=>row.reduce((s,i)=>s+h[i],0n));
  }
 }
}
// Formal double integration gives reciprocal odd factorials.
let fac=1n;
for(let n=0n;n<200n;n++){
 let f=1n;for(let k=1n;k<=2n*n+1n;k++)f*=k;
 eq(fac,f);fac*=(2n*n+2n)*(2n*n+3n);
}
console.log(checks+' exact assertions');
