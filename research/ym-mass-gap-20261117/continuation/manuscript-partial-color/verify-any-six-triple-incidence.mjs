import assert from "node:assert/strict";
const ids=[0,1,2,3,4,5],ns=[];
for(let b=1;b<6;b++)for(let c=b+1;c<6;c++)ns.push(ids.map(x=>[0,b,c].includes(x)?1:-1));
const matching=(v)=>v.length?v.slice(1).flatMap(x=>matching(v.filter(y=>y!==x&&y!==v[0])).map(m=>[[v[0],x],...m])):[[]];
const planes=matching(ids).map(p=>ns.reduce((s,a,i)=>p.every(([x,y])=>a[x]!==a[y])?s|1<<i:s,0));
const bit=x=>{let c=0;while(x){x&=x-1;c++}return c;};
const hist={};
for(let x=1;x<1024;x++){
 if(bit(x)!==6)continue;
 const n=planes.filter(y=>(x&y)===y).length,z=planes.filter(y=>!(x&y)).length;
 assert.ok(n>0||z>0);hist[[n,z]]=(hist[[n,z]]||0)+1;
}
assert.equal(hist["1,0"],180);assert.equal(hist["3,0"],15);assert.equal(hist["0,1"],15);
console.log("Every six-set classified, all 210 cases.");
