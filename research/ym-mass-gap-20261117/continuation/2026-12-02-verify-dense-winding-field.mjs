import assert from 'node:assert/strict';
let checks=0;
const ok=x=>{assert.ok(x);checks++};
for(const dims of [[3,3,3],[3,4,5],[4,4,4],[5,6,7],[6,7,8]]) {
 const vert=[];
 for(let x=0;x<dims[0];x++)for(let y=0;y<dims[1];y++)for(let z=0;z<dims[2];z++)vert.push([x,y,z]);
 const ts=new Map();
 for(const z of vert) {
  const near=new Set();
  for(let i=0;i<3;i++)for(const sg of [-1,1]){
   const v=z.slice();v[i]=(v[i]+dims[i]+sg)%dims[i];near.add(ts.get(v.join(',')));
  }
  let c=0;while(near.has(c))c++;
  ok(c<7);ts.set(z.join(','),c);
 }
 for(const n of [14,15,29,49,109])for(const offset of [0,3,6]){
  for(const z of vert){
   const col=ts.get(z.join(','));
   let k=0;for(let t=0;t<n;t++)if((t+offset)%7===col)k++;
   ok(k>=Math.floor(n/7));
   for(let i=0;i<3;i++){
    const v=z.slice();v[i]=(v[i]+1)%dims[i];
    const c=ts.get(v.join(','));
    ok(c!==col);
    for(let t=0;t<n;t++)ok(Number((t+offset)%7===col)+Number((t+offset)%7===c)<=1);
   }
  }
 }
}
for(const ep of [.001,.012,.2,.45])for(const m of [1,2,55,123]){
 ok(Math.log1p(-ep)*m>=-2*m*ep);
 ok(Math.log1p(ep)*m<=2*m*ep);
}
// Discrete independent-noise convolution/mixed exterior analogue on C2.
for(const r of [.12,.55,.94])for(const k of [2,7,31]){
 const p=r**k;
 ok(Math.abs((1+p)/2+(1-p)/2-1)<1e-15);
 const tilt=(u,w)=>1+u*w*p;
 for(const w of [-1,1]){
  const num=(tilt(1,w)-tilt(-1,w))/2;
  const den=(tilt(1,w)+tilt(-1,w))/2;
  ok(Math.abs(num/den)<=p+1e-14);
 }
}
console.log(checks+' winding geometry and likelihood checks passed');
