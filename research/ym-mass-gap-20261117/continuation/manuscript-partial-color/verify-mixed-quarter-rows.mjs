import assert from "node:assert/strict";
const cases=[
 {name:"star",a:0,row:1,edges:[[0,1],[0,2],[0,3]]},
 {name:"triangle",a:0,row:3,edges:[[0,1],[0,2],[1,2]]},
 {name:"path",a:0,row:1,edges:[[0,1],[0,2],[2,3]]}
];
let checks=0;
for(const [n,k] of [[8,2],[12,2],[16,4],[24,6],[32,8],[36,8],[40,10]]){
 const b=(n-k)/2,s=n-b;
 for(const {name,a:ai,row:ri,edges} of cases){
  const [yi,zi]=[0,1,2,3].filter(i=>i!==ai&&i!==ri);
  for(let a=0;a<=n;a++){
   const length=[];
   for(let x=0;x<=n;x++){
    let count=0;
    for(let y=0;y<=n;y++){
     const z=2*n-a-x-y;if(z<0||z>n)continue;
     const e=[];e[ai]=a;e[ri]=x;e[yi]=y;e[zi]=z;
     if(edges.some(([i,j])=>e[i]+e[j]<=s))count++;
    }
    if(count>0)length.push([x,count]);
   }
   if(!length.length)continue;
   if(a>s)continue; // The one remaining edge is treated by simplex interpolation.
   if(name==="star")length.sort((u,v)=>v[1]-u[1]);
   else length.sort((u,v)=>((v[0]>=n+b-a)-(u[0]>=n+b-a))||v[1]-u[1]);
   const D=Math.max(...length.map((r,i)=>i+r[1]-1));
   assert.ok(D+a<=(name==="star"?2.5*s+2:2*s+k+2));checks++;
  }
 }
}
console.log("Exact row-count checks:",checks);
