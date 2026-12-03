import assert from 'node:assert/strict';
const coords=Array.from({length:8},(_,v)=>[v&1,(v>>1)&1,(v>>2)&1]);
const edges=[];for(let u=0;u<8;u++)for(let d=0;d<3;d++)if(!coords[u][d]) edges.push([u,u+(1<<d)]);
const b=[];
for(let d=0;d<3;d++)for(let side=0;side<2;side++){
 const j=(d+1)%3,k=(d+2)%3,u=side<<d;
 let path=[u,u+(1<<j),u+(1<<j)+(1<<k),u+(1<<k),u];
 if(!side)path.reverse(); 
 b.push(edges.map(([a,c])=>{let x=0;for(let e=0;e<4;e++){if(path[e]===a&&path[e+1]===c)x++;if(path[e]===c&&path[e+1]===a)x--;}return x;}))
}
const tr=a=>a[0].map((_,j)=>a.map(x=>x[j]));
const mm=(a,b)=>a.map(row=>tr(b).map(col=>row.reduce((s,x,i)=>s+x*col[i],0)));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const lap=mm(b,tr(b));
for(let i=0;i<6;i++)for(let j=0;j<6;j++)assert.equal(lap[i][j],i===j?4:(i>>1)===(j>>1)?0:-1);
const D=edges.map(([u,v])=>Array.from({length:7},(_,i)=>(v===i+1?1:0)-(u===i+1?1:0)));
for(const row of mm(b,D))for(const x of row)assert.equal(x,0);
const p4=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j?.5:(i>>1)===(j>>1)?-.5:0));
const p6=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>Number(i===j)-1/6-p4[i][j]));
for(const [z,p,t] of [[4,p4,3],[6,p6,2]]){
 const y=mm(lap,p);
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)assert(Math.abs(y[i][j]-z*p[i][j])<1e-12);
 assert(Math.abs(p.reduce((s,r,i)=>s+r[i],0)-t)<1e-12);
}
const r=3-Math.sqrt(8);
assert(Math.abs(r-Math.exp(-2*Math.asinh(1)))<1e-14);
for(let i=0;i<6;i++){
 const v=4*dot(p4[i],p4[i])/(2*Math.sqrt(8));assert(Math.abs(1.5*v*v-3/16)<1e-14);
 assert(dot(p4[i],p4[i^1])===-0.5);
}
console.log({edges:edges.length,faces:b.length,cubeCurlExact:true,curlEigenvalues:[4,4,4,6,6],physicalRatio:r*r,magneticSourceWeight:3/16});
