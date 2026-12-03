import assert from 'node:assert/strict';
const I=[1,0,0,0],mul=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...z])=>[a,...z.map(x=>-x)];
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i])),move=(x,j)=>x.map((v,i)=>v+(i===Math.abs(j)-1?Math.sign(j):0)),k=x=>x.join(',');
const U=(x,j,id)=>{const s=2.42*j+id*1.66+x.reduce((r,v,i)=>r+(i+1.488)*v,0),q=[Math.cos(s),Math.sin(s+.13),Math.cos(1.47*s),Math.sin(.71*s+.5)],h=Math.hypot(...q);return q.map(y=>y/h);};
const edge=(x,j,id)=>j>0?U(x,j,id):adj(U(move(x,j),-j,id));
const word=(x,a,id)=>{let y=x,q=I;for(const j of a){q=mul(q,edge(y,j,id));y=move(y,j);}return [y,q];};
const route=(x,y)=>x.flatMap((v,i)=>Array(Math.abs(y[i]-v)).fill(Math.sign(y[i]-v)*(i+1)));
let checks=0;
for(const H of [2,3,4]){
 const N=H**4,S=Array.from({length:N},(_,n)=>[0,1,2,3].map(i=>Math.floor(n/H**i)%H)),freq=new Map();
 for(const r of S)for(const x of S)for(let j=1;j<=4;j++){
  if(x[j-1]===H-1)continue;
  const y=move(x,j),a=route(r,x);a.push(j);let i=a.length-1,prod=I,raw=word(r,a,1)[1],rs=word(r,route(r,y),1)[1],cost=0,swaps=0;
  while(i>0&&Math.abs(a[i-1])>j){
   const b=a[i-1],[z,P]=word(r,a.slice(0,i-1),1),e=word(z,[b,j,-b,-j],1)[1];
   const b0=b>0?z:move(z,b),key=k(b0)+':'+j+':'+Math.abs(b);
   freq.set(key,(freq.get(key)||0)+1);
   prod=mul(prod,mul(mul(P,e),adj(P)));
   const [w,Q]=word(r,a.slice(0,i-1),2),f=word(w,[b,j,-b,-j],2)[1];
   cost+=dist(mul(mul(P,e),adj(P)),mul(mul(Q,f),adj(Q)));
   [a[i-1],a[i]]=[a[i],a[i-1]];i--;swaps++;
  }
  assert.ok(k(word(r,a,1)[0])===k(y));checks++;
  assert.ok(dist(word(r,a,1)[1],rs)<1e-12);checks++;
  assert.ok(dist(mul(raw,adj(rs)),prod)<1e-12);checks++;
  const b=mul(word(r,route(r,x),2)[1],edge(x,j,2)),s=word(r,route(r,y),2)[1];
  assert.ok(dist(mul(raw,adj(rs)),mul(b,adj(s)))<=cost+1e-12&&swaps<=3*(H-1));checks++;
 }
 assert.ok(Math.max(...freq.values())/N<=4*H);checks++;
}
console.log(checks+" compact plaquette swaps, rooted holonomy and congestion checks passed");
