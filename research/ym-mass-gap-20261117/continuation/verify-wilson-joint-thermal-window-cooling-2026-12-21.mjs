import assert from 'node:assert/strict';
const edges=[[0,1],[1,2],[2,3],[3,0],[1,4],[4,5],[5,2],[0,6]];
let checks=0;
function eq(a,b){assert.equal(a,b);checks++}
function ok(a){assert.ok(a);checks++}
const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1}return n};
function gauge(s){const deg=Array(7).fill(0);edges.forEach(([a,b],i)=>{if(s>>i&1){deg[a]^=1;deg[b]^=1}});return deg.every(x=>!x)}
for(let sub=0;sub<256;sub++){
 const phys=[];for(let s=sub;;s=(s-1)&sub){if(gauge(s))phys.push(s);if(!s)break}
 for(const s of phys)if(s)ok(pop(s)>=4);
 for(let i=0;i<8;i++)if(sub>>i&1){
  const endpoint=s=>BigInt((s>>i&1)?(i%2?-2:3):0);
  eq(endpoint(0),0n);
  for(const q of [2n,3n,7n]){
   let Z=0n,F=0n,F2=0n;
   for(const s of phys){
    const magnetic=BigInt(1+pop(s&0x1b));
    const z=magnetic*q**BigInt(8-pop(s)), y=endpoint(s); Z+=z;F+=z*y;F2+=z*y*y;
    if(y)ok(pop(s)>=4);
   }
   const v=Z*F2-F*F;
   ok(v>=0n);ok(v*q**4n<=45n*BigInt(phys.length)*Z*Z);
  }
 }
}
const full=Array.from({length:256},(_,i)=>i).filter(gauge);
eq(full.length,4);eq(full.filter(s=>pop(s)===4).length,2);
ok(!gauge(1<<7));ok(gauge(15));
eq(14-2,12);eq(2+4,6);eq(4+6,10);eq(4-5+1,0);
eq(14-2*6,2);ok(14-2*6<4);
console.log({checks});
