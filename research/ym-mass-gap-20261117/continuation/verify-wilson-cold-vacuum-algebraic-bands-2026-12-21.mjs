import assert from 'node:assert/strict';
let checks=0;
const ok=x=>{assert.ok(x);checks++};
const eq=(x,y)=>{assert.equal(x,y);checks++};
for(let d=1;d<=5;d++)for(let den=1;den<=12;den++)for(let p=den;p<=5*den;p++){
 const L=Math.floor(((2*d+7)*p+den-1)/den)+10,
       A=L, M=Math.ceil((d+6)/2);
 for(let q=den;q<=p;q++){
  const cold=4*den-5*q-(2*d+1)*(q-den);
  const powers=[cold+(L+1)*den,cold+(L+1)*den-q,
    4*den-5*q-(q-den)+A*den,
    (2*L+4)*den-7*q-(d+1)*(q-den),
    (2*L+2)*den-5*q-(d+1)*(q-den),
    2*den+(2*M-5)*q-(d+1)*(q-den)];
  for(const n of powers)ok(n>=den);
  if(q===den)eq(powers[5],(2*M-3)*den);
 }
}
// Independent finite occupancy identity: support-local positive Q_X and
// disjointness cannot be assumed, but sum-incidence weights still bound it.
for(let cells=3;cells<=12;cells++){
 for(let occ=0;occ<(1<<cells);occ++){
  let hit=0, count=0;
  for(let i=0;i<cells;i++){
   count+=occ>>i&1;
   if([i,(i+1)%cells,(i+2)%cells].some(j=>occ>>j&1))hit++;
  }
  ok(hit<=3*count);
 }
}
console.log({checks});
