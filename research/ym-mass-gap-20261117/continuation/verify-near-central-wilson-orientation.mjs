import assert from 'node:assert/strict';
const dim=2, V=8, v=i=>[i%2,(i>>1)%2,(i>>2)%2], E=[];
for(let x=0;x<V;x++)for(let k=0;k<3;k++)if(v(x)[k]===0)E.push([x,x+(1<<k)]);
const faces=[];for(let x=0;x<V;x++)for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)if(!v(x)[j]&&!v(x)[k])faces.push([x,x+(1<<j),x+(1<<j)+(1<<k),x+(1<<k)]);
const norm=x=>Math.hypot(...x), add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), sc=(a,t)=>a.map(x=>x*t);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const exp=x=>{const l=norm(x);return [Math.cos(l),...sc(x,l?Math.sin(l)/l:1)];};
const prod=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X];
const adj=([a,...x])=>[a,...sc(x,-1)];
const energy=(q,e)=>norm(sub(q,[1,0,0,0]))**2/(2*e*e);
let count=0;
for(let j=1;j<=64;j++){
 const T=2+j%7, h=Array.from({length:V},(_,x)=>[Math.sin(j*(1+x/3)),Math.cos(j/5+x),Math.sin(x*j/7)]);
 const q=(x,y)=>sub(h[x],h[y]), U=(t,x,y,e)=>exp(sc(q(x,y),e*t/T)), H=(x,e)=>exp(sc(h[x],e));
 const target=E.reduce((s,[x,y])=>s+norm(q(x,y))**2/(2*T),0);
 const coupling=E.reduce((s,[x,y])=>s+dot(h[x],h[y])/T,0);
 const constTerm=E.reduce((s,[x,y])=>s+(norm(h[x])**2+norm(h[y])**2)/(2*T),0);
 assert.ok(Math.abs(target-constTerm+coupling)<1e-12);
 const action=e=>{
  let A=0;
  for(let t=0;t<T;t++){
   for(const [x,y] of E)A+=energy(t+1<T?prod(U(t+1,x,y,e),adj(U(t,x,y,e))):prod(prod(H(x,e),adj(H(y,e))),adj(U(t,x,y,e))),e);
   for(const [w,x,y,z] of faces)A+=energy(prod(prod(U(t,w,x,e),U(t,x,y,e)),prod(adj(U(t,z,y,e)),adj(U(t,w,z,e)))),e);
  }return A;
 };
 assert.ok(Math.abs(action(1e-5)-target)<1e-7);
 const excess=(3*T*E.length-3*(V-1))/2;
 assert.ok(excess>0);
 count++;
}
console.log(count+" compact Wilson full-cube crossover checks passed");
