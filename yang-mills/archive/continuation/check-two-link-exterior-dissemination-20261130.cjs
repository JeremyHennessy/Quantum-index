const assert=require("node:assert/strict");
for(const L of [4,8,16]){
 const faces=[];
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const d=3-i-j;
  for(const v of [0,1]){const x=[0,0,0,0];x[d]=v;faces.push({i,j,x});}
 }
 const seen=new Map;
 for(let k=0;k<L**4;k++){
  const z=Array.from({length:4},(_,d)=>Math.floor(k/L**d)%L);
  for(const {i,j,x} of faces){
   const base=z.map((s,d)=>(s+([i,j].includes(d)?0:s%2?1-x[d]:x[d]))%L);
   const key=[i,j,...base].join();
   seen.set(key,(seen.get(key)||0)+1);
  }
 }
 assert.equal(seen.size,6*L**4/4);
 assert([...seen.values()].every(v=>v===4));
 console.log("L",L,"distinct",seen.size,"multiplicity 4");
}
const a=6*(1-Math.cos(.3)),b=1-Math.cos(.45);assert(a>b);assert(a<1);console.log({a,b,rate:a/8,baseline:b/8});
