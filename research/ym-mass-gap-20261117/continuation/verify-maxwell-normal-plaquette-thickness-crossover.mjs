import assert from 'node:assert/strict';
let exact=0,numerical=0;
const eq=(x,y)=>{assert.equal(x,y);exact++};
const ok=(x,detail)=>{assert.ok(x,detail);numerical++};
const lam=(H,j)=>4*Math.sin(Math.PI*j/(2*(H+1)))**2;
const b=(H,j,y)=>Math.sqrt(2/(H+1))*Math.sin(Math.PI*j*y/(H+1));
const mu=u=>2*Math.asinh(Math.sqrt(u)/2);
const om=p=>4*Math.sin(p/2)**2;
for(let H=1;H<=128;H++){
 const D=Array.from({length:H},(_,i)=>Array.from({length:H+1},(_,j)=>i===j?-1:i+1===j?1:0));
 for(let i=0;i<H;i++)for(let j=0;j<H;j++) eq(D[i].reduce((s,z,k)=>s+z*D[j][k],0),i===j?2:Math.abs(i-j)===1?-1:0);
 for(let j=1;j<=H;j++)for(let y=1;y<=H;y++)ok(Math.abs(2*b(H,j,y)-b(H,j,y-1)-b(H,j,y+1)-lam(H,j)*b(H,j,y))<2e-12,'mode');
}
function mag(H,r,y,shift=0){
 const Q=4096,v=b.bind(null,H);
 let s=0;
 for(let j=1;j<=H;j++){
  const l=lam(H,j),v2=v(j,y)**2;
  for(let k=0;k<Q;k++){
   const omega=om(Math.PI*(k+.5)/Q), q=mu(l+omega);
   s+=v2*omega*Math.exp(-r*(q-shift))/(2*Math.sinh(q));
  }
 }
 return s/Q;
}
const samples=[];
for(const r of [8,16,32,64,128,256]){
 for(const H of [r,2*r]){const v=mag(H,r,Math.ceil(H/2))*r**3;samples.push([H,r,v]);ok(v>0&&v<1,String(v));}
}
const constants=[];
for (const H of [1,2,4,8,12]){
 const q=mu(lam(H,1)), K=b(H,1,Math.ceil(H/2))**2*Math.sqrt(2*Math.sinh(q))/(4*Math.sqrt(Math.PI));
 const r=160, v=mag(H,r,Math.ceil(H/2),q)*r**1.5/K;
 constants.push([H,v]);ok(v>.95&&v<1.05,String(v));
}
console.log(exact+' exact slab-incidence checks; '+numerical+' numerical mode/asymptotic probes');
console.log(JSON.stringify({samples,constants}));
