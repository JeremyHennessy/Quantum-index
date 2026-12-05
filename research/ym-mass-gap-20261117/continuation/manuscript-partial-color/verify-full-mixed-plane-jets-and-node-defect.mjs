// Exact combinatorial checks of the full-family support thresholds and node action.
import assert from "node:assert/strict";
const pairs=(n)=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const P=pairs(5), E=P;
let vand=0, threshold=0, nodes=0, saturation=0, jets=0;
for(let mask=0;mask<1<<E.length;mask++){
 let d=[0,0,0,0,0];
 E.forEach(([i,j],k)=>d[mask&1<<k?i:j]++);
 for(const [i,j] of P){assert.ok(d[i]+d[j]<=7);vand++;}
}
for(let n=4;n<=5000;n++){
 const K=Math.floor(n/4),q=Math.floor(K/2),k=K-((K-n)%2+2)%2,s=(n+k)/2;
 const r=2*Math.ceil((n+q+1)/12),e=r;
 assert.ok(3*(r+e)>n+q && 2*e>q && 4*e>s);
 assert.ok(r<2 || 6*(r-2)<=n+q);
 if(n>=160)assert.ok(5*r<=n);
 threshold++;
}
for(let L=1;L<=1000;L++){
 const n=32*L,r=6*L,m=n-5*r,q=Math.floor(n/8);
 assert.equal(6*r,n+q);assert.equal(m,2*L);
 assert.ok(2*r>q&&4*r>(n+n/4)/2);
 for(const [i,j] of P){
  const d=Array.from({length:5},(_,k)=>k===i||k===j?m:0);
  assert.equal(d.reduce((a,b)=>a+b),2*m);
  assert.equal(P.filter(([a,b])=>d[a]+d[b]>=2*m).length,1);
  assert.equal((3*m)%2,0);nodes++;
 }
}
const A=P.map(([i,j])=>(1<<i)|(1<<j)|(1<<5));
const permutations=x=>x.length===0?[[]]:x.flatMap((v,i)=>permutations([...x.slice(0,i),...x.slice(i+1)]).map(w=>[v,...w]));
const mask0=A[0],orbit=new Set();
for(const p of permutations([0,1,2,3,4,5])){
 const f=m=>p.reduce((u,a,i)=>u|(m&1<<i?1<<a:0),0);
 const canon=m=>m&(1<<5)?m:63^m;
 if(canon(f(mask0))===mask0)orbit.add(canon(f(A[1])));
}
assert.equal(orbit.size,9);
for(let D=0;D<=1000;D++){
 let t=0,u=0;
 for(let d=0;d<=D;d++){t+=(d+1)**2;u+=(d+1)*(d+1)*(d+2)/2;}
 assert.equal(t,(D+1)*(D+2)*(2*D+3)/6);
 assert.equal(u,3*(D+4)*(D+3)*(D+2)*(D+1)/24-2*(D+3)*(D+2)*(D+1)/6);
 jets++;saturation++;
}
console.log(JSON.stringify({vand,threshold,nodes,orbit:orbit.size,jets,saturation}));
