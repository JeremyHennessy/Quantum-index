import assert from 'node:assert/strict';
let z=547, count=0;
const ok=x=>{assert.ok(x);count++};
const rnd=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/2**32-.5;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const q=()=>{const a=Array.from({length:4},rnd),r=Math.hypot(...a);return a.map(x=>x/r)};
const mul=(a,b)=>[a[0]*b[0]-dot(a.slice(1),b.slice(1)),...cross(a.slice(1),b.slice(1)).map((x,i)=>x+a[0]*b[i+1]+b[0]*a[i+1])];
for(let i=0;i<3000;i++){
 const a=q(),b=q(),c=q();
 ok(Math.abs(a[0]*c[0]-mul(a,c)[0]-dot(a.slice(1),c.slice(1)))<3e-15);
 ok(Math.abs((mul(mul(b,a),c)[0]-mul(mul(a,b),c)[0])/2-dot(cross(a.slice(1),b.slice(1)),c.slice(1)))<3e-15);
}
for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){
 const a=i/200,r=j/200;
 ok(Math.sqrt(1-a*a)*r+a*Math.sqrt(1-r*r)<=Math.sqrt(3)/2+1e-14);
}
for(let N=4;N<=12;N++){
 const pivs=[[0,1,0],[N-1,N-1,0],[0,N-1,1],[N-1,1,1]];
 const is=(e,p)=>e.every((x,i)=>x===p[i]);
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let t=0;t<4;t++)for(const j of [1,2]){
  let u=[x,y,t];u[j]=(u[j]+1)%(j===1?N:4);
  ok(pivs.filter(p=>is(p,[x,y,t])||is(p,u)).length<=1);
 }
}
console.log(count+' invariant, tube and pivot fixtures passed');
