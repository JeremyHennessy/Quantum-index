import assert from "node:assert/strict";
const ids=[0,1,2,3,4,5];
function graph(labels){
 const S=labels.reduce((u,v)=>u+v),N=Math.max(...labels,Math.ceil((S-2*Math.min(...labels))/4));
 const d=labels.map(n=>N-n),left=[...d],E=[];
 while(left.some(x=>x)){
  const [x,y]=ids.toSorted((a,b)=>left[b]-left[a]||a-b);
  assert.ok(x!==y&&left[y]>0);
  left[x]--;left[y]--;E.push([x,y]);
 }
 for(const i of ids)assert.equal(E.filter(e=>e.includes(i)).length,d[i]);
 return {N,d,E};
}
function cuts(labels,K){
 const {N,d,E}=graph(labels),res=[];
 for(let i=1;i<6;i++)for(let j=i+1;j<6;j++){
  const S=new Set([0,i,j]),sum=[...S].reduce((s,x)=>s+labels[x],0),k=K-((K-sum)%2+2)%2;
  const m=E.filter(([x,y])=>S.has(x)&&S.has(y)).length,c=E.filter(([x,y])=>S.has(x)!==S.has(y)).length;
  assert.equal([...S].reduce((s,x)=>s+d[x],0),2*m+c);
  assert.equal((k+c-N)%2,0);
  res.push(k+c);
 }return [N,Math.max(...res),E];
}
let seed=412;for(let j=0;j<384;j++){
 const a=ids.map(()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return 100+(seed%17)-8;});
 if(a.reduce((u,v)=>u+v)%2)a[5]++;
 cuts(a,25);
}
const [N,K,E]=cuts([100,101,99,100,102,98],25);
assert.ok(N>=3*K+4);
console.log("384 deficit-graph checks; unequal-label example:",N,K,E);
