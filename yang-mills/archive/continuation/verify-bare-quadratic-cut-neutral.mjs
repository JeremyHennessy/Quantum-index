import assert from 'node:assert/strict';
const I=[1,0,0,0,1,0,0,0,1], add=(x,y)=>x.map((v,i)=>v+y[i]), mul=(x,t)=>x.map(v=>v*t), sub=(x,y)=>add(x,mul(y,-1));
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0), len=x=>Math.sqrt(dot(x,x)), unit=x=>mul(x,1/len(x));
const outer=(x,y)=>x.flatMap(v=>y.map(w=>v*w)), ix=(x,i,j)=>x[3*i+j], tp=x=>I.map((_,i)=>ix(x,i%3,i/3|0));
const mm=(x,y)=>I.map((_,s)=>[0,1,2].reduce((v,k)=>v+ix(x,s/3|0,k)*ix(y,k,s%3),0));
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const rot=(n,t)=>tp([0,1,2].flatMap(j=>{const e=I.slice(3*j,3*j+3);return add(add(mul(e,Math.cos(t)),mul(cross(n,e),Math.sin(t))),mul(n,dot(n,e)*(1-Math.cos(t))));}));
let count=0;
for(let j=1;j<=512;j++){
 const u=unit([Math.sin(j*.131),Math.cos(j*.207),Math.cos(j*.17)]),v=unit([Math.sin(j*.217),Math.sin(j*.301),Math.cos(j*.29)]);
 const Z=n=>mul(sub(outer(n,n),mul(I,1/3)),Math.sqrt(1.5));
 const inner=dot(Z(u),Z(v)),t=dot(u,v);
 assert.ok(Math.abs(inner-(3*t*t-1)/2)<1e-12);count++;
 assert.ok(1-Math.abs(inner)>=.5*(1-t*t)-1e-12);count++;
 const theta=j*Math.PI/513,R=rot(u,2*theta);
 const k=[Math.sin(.71*j),Math.cos(.82*j),Math.sin(.93*j)],tens=outer(k,k),scal=mul(I,dot(k,k)/3);
 const rotated=mm(mm(R,tens),tp(R));
 assert.ok(Math.abs(dot(rotated,I)-dot(tens,I))<1e-12);count++;
 assert.ok(len(sub(mm(mm(R,scal),tp(R)),scal))<1e-12);count++;
 const w=sub(tens,scal),e=sub(mm(mm(R,w),tp(R)),w),trans=sub(w,mul(Z(u),dot(Z(u),w)));
 assert.ok(dot(e,e)+1e-12>=4*Math.min(Math.sin(theta)**2,Math.sin(2*theta)**2)*dot(trans,trans));count++;
}
console.log(count+" exact tensor decomposition and angular block checks passed");
