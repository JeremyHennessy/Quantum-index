import assert from "node:assert/strict";
const k=5,D=96, layer=t=>Array.from({length:k},(_,j)=>[t+3*j,t+3*j+1]).flat();
for(let t=0;t<D;t++){
 const x=layer(t),y=layer(t+1);
 assert.equal(x.length,2*k);
 for(const q of x)assert.ok((x.includes(q-1)?1:0)+(x.includes(q+1)?1:0)<=1);
 assert.equal(x.filter(q=>y.includes(q)).length,k);
 for(let j=0;j<k;j++)assert.ok(y.includes(t+3*j+1));
}
console.log("PASS: 96 shifted Wilson matching layers and genuine shared temporal links.");
