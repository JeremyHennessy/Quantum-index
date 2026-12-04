import assert from 'node:assert/strict';
let n=0;
const eq=(a,b)=>{assert.equal(a,b);n++};
for(const H of [2,4,6,8,10,12,16,20]){
 for(const L of [H+2,H+3,H+6])for(const off of [0,L-1,2]){
  const local=a=>a.map(x=>(x-off+L)%L);
  const inside=a=>local(a).every(x=>x<H);
  const step=(a,i)=>a.map((v,j)=>j===i?(v+1)%L:v);
  const z=(a,i)=>inside(a)&&inside(step(a,i))&&local(a).slice(0,i).reduce((s,v)=>s+v,0)%2===1?-1:1;
  let marked=0, area=0, boundary=[0,0,0];
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let zz=0;zz<L;zz++){
   const a=[x,y,zz];let e=0;
   for(let i=0;i<3;i++){
    if(z(a,i)===-1)marked++;
    for(let j=i+1;j<3;j++,e++){
     const p=step(a,i),q=step(a,j);
     const flux=z(a,i)*z(p,j)*z(q,i)*z(a,j);
     if([a,p,q,step(p,j)].every(inside)){eq(flux,-1);area++;}
     else if(flux===-1)boundary[e]++;
    }
   }
  }
  eq(marked,H*H*(H-1));eq(area,3*H*(H-1)**2);
  eq(boundary.join(","),[1,1,2].map(i=>i*H*(H-1)).join(","));
 }
}
for(let T=5;T<=30;T++)for(let k=1;k<T;k++)for(let q=0;q<T;q++){
 const is=t=>((t-q+T)%T)<k;
 let cuts=0;for(let t=0;t<T;t++)if(is(t)!==is((t+1)%T))cuts++;
 eq(cuts,2);
}
console.log(n+" exact Wilson patch, peripheral-face and periodic time-end checks passed.");