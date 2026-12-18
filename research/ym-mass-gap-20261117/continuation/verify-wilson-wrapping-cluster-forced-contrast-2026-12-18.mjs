import assert from "node:assert/strict";
let checks=0,seed=17; const ok=x=>{assert(x);checks++};
const next=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
const xor=(S,k)=>S.has(k)?S.delete(k):S.add(k);
for(const D of [[2,3,4,5],[3,3,3,3],[4,3,2,5]]){
 const N=D.reduce((a,b)=>a*b,1);
 const inc=(x,i)=>x.map((a,j)=>j===i?(a+1)%D[i]:a);
 const enc=(x,i,j)=>[...x,Math.min(i,j),Math.max(i,j)].join(",");
 const all=(f)=>{for(let t=0;t<D[0];t++)for(let x=0;x<D[1];x++)for(let y=0;y<D[2];y++)for(let z=0;z<D[3];z++)f([t,x,y,z]);};
 for(let trial=0;trial<144;trial++){
  const S=new Set();
  for(let i=1;i<4;i++)if(trial&(1<<(i-1)))all(x=>{if(x.every((v,j)=>j===0||j===i||v===0))xor(S,enc(x,0,i));});
  for(let q=0;q<1+next(N);q++){
   const x=D.map(d=>next(d));
   const omit=next(4),[a,b,c]=[0,1,2,3].filter(i=>i!==omit);
   for(const [i,j,k] of [[a,b,c],[a,c,b],[b,c,a]]){
    xor(S,enc(x,i,j));xor(S,enc(inc(x,k),i,j));
   }
  }
  const boundary=new Set(),flux=Array.from({length:4},(_,i)=>Array.from({length:D[0]},()=>Array(D[i]).fill(0)));
  for(const p of S){
   const q=p.split(",").map(Number),x=q.slice(0,4),[a,b]=q.slice(4);
   for(const [y,j] of [[x,a],[x,b],[inc(x,a),b],[inc(x,b),a]])xor(boundary,[...y,j].join(","));
   if(a===0)flux[b][x[0]][x[b]]++;
  }
  ok(boundary.size===0);
  for(let i=1;i<4;i++){
   const par=(trial>>(i-1))&1;
   flux[i].flat().forEach(v=>ok((v&1)===par));
   if(par)ok(S.size>=D[0]*D[i]);
  }
 }
}
console.log("Exact cubical boundary and wrapping-area assertions: "+checks);