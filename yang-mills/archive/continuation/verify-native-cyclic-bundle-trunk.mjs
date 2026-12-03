import assert from 'node:assert/strict';
const p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...x])=>[a,...x.map(v=>-v)];
const q=(j)=>{const v=[Math.cos(j),Math.sin(j),Math.cos(.49*j),Math.sin(.73*j)],h=Math.hypot(...v);return v.map(x=>x/h);};
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
let n=0;
for(let j=1;j<=1024;j++){
 const V=q(.71*j),w=2+j%7,a=q(.65*j+4),b=q(.213*j),old=p(a,adj(b));
 let S=[0,0,0,0],c=0,lam=0;
 for(let i=0;i<w;i++){
  const Z=i?q(.3*i*j+4.2*j):[1,0,0,0],Q=q(.49*i+j),l=2+Math.cos(j+i),W=p(adj(Q),Z);
  S=S.map((x,k)=>x+l*W[k]);lam+=l;c+=l*p(p(Z,V),adj(Q))[0];
 }
 assert.ok(Math.abs(c-dot(V,adj(S)))<1e-12);n++;
 assert.ok(Math.hypot(...S)<=lam+1e-12);n++;
 assert.ok(Math.hypot(...p(old,b).map((x,i)=>x-a[i]))<1e-12);n++;
}
console.log(n+" conditional compact bundle score and coordinate checks passed");
