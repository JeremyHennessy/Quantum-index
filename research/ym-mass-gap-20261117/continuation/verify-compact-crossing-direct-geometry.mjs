import assert from 'node:assert/strict';
const dot=(a,b)=>a.reduce((t,v,i)=>t+v*b[i],0);
const add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>k*v);
const vec=(n,i)=>Array.from({length:n},(_,k)=>Number(k===i));
const sum=(a)=>a.reduce(add);
const inv=[[56,15,4,1],[15,60,16,4],[4,16,60,15],[1,4,15,56]].map(r=>mul(r,1/209));
const D=Array.from({length:4},(_,i)=>add(add(mul(vec(13,i),-1),vec(13,4+i)),add(mul(vec(13,5+i),-1),vec(13,9+i))));
const C=D.map(x=>D.map(y=>dot(x,y)));
for(let i=0;i<4;i++)for(let j=0;j<4;j++)assert.ok(Math.abs(dot(C[i],inv[j])-Number(i===j))<1e-14);
const path=Array.from({length:4},(_,i)=>sum([...Array.from({length:i},(_,j)=>vec(13,j)),vec(13,4+i)]));
const A=D.map((x,i)=>add(mul(x,-1),mul(path[i],2)));
const B=D.map((x,i)=>add(mul(x,2/3),mul(path[i],-2)));
const L=D.map((_,i)=>vec(13,9+i));
// A hard endpoint covariance deficit is exactly rank two in the limit.
const hard=[[1,-.25,-.25,1],[1,-.25,.25,-1]].map(r=>mul(r,Math.sqrt(2)));
const h=hard.map(x=>sum(inv.map((r,i)=>mul(D[i],dot(r,x)))));
const v=1/Math.sqrt(2);
const Cov=(x,y)=>dot(x,y)-v*h.reduce((s,hh)=>s+dot(x,hh)*dot(y,hh),0);
const abc=[Math.sqrt(11)/2,Math.sqrt(19)/2];
const soft=[[0,1,1,0],[0,1,-1,0]];
function qualified(k,l){
 const m=mul(soft[k],Math.sqrt(abc[k])/2), d=mul(soft[l],abc[l]/Math.sqrt(2));
 const u=sum(inv.map((r,i)=>mul(D[i],dot(r,d))));
 const a=A.map(x=>dot(x,u)), b=B.map(x=>dot(x,u)), t=L.map(x=>dot(x,u));
 const g=sum(m.map((p,i)=>mul(add(mul(L[i],a[i]),mul(A[i],-t[i])),p)));
 const quad=m.reduce((ss,p,i)=>ss+p*p*(t[i]*b[i]-.5*a[i]*a[i]),0);
 const G=.5*Cov(g,g)+quad;
 // Independent Wick expansion in face pairs, then alternate r and q expression.
 let ss=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)ss+=m[i]*m[j]*(a[i]*a[j]*Cov(L[i],L[j])-a[i]*t[j]*Cov(L[i],A[j])-t[i]*a[j]*Cov(A[i],L[j])+t[i]*t[j]*Cov(A[i],A[j]));
 assert.ok(Math.abs(G-(ss/2+quad))<1e-12);
 return {k,l,G,a,b,t,h:dot(g,g),curv:h.reduce((s,r)=>s+dot(g,r)**2,0),quad,off:80*abc[l]*G/Math.sqrt(180)};
}
// Exact Gaussian H2 tensor contraction with -(u dot v)^2.
const delta=(a,b)=>Number(a===b), ix=[0,1,2];
const W=(i,j,a,b)=>delta(i,a)*delta(j,b)+delta(i,b)*delta(j,a);
let wf=0;
for(const i of ix)for(const j of ix)for(const a of ix)for(const b of ix)
 wf+=3*W(i,j,a,b)**2-W(i,i,a,b)*W(j,j,a,b);
assert.equal(wf,60);
const x=qualified(0,1),y=qualified(1,0);console.log(JSON.stringify({x,y,off:x.off+y.off,spatial:Math.sqrt(5)*abc[0]*abc[1]/9,virtual:-.11325599101871198,total:x.off+y.off+Math.sqrt(5)*abc[0]*abc[1]/9-.11325599101871198}));

function exact(k,l){
const J=inv.map(r=>r.map(x=>Math.round(209*x)));
const mi=soft[k], di=soft[l], uu=sum(J.map((r,i)=>mul(D[i],dot(r,di))));
const a=A.map(z=>dot(z,uu)), B3=B.map(z=>z.map(x=>Math.round(3*x))), t=L.map(z=>dot(z,uu)), b=B3.map(z=>dot(z,uu));
const g=sum(mi.map((p,i)=>mul(add(mul(L[i],a[i]),mul(A[i],-t[i])),p)));
const hh=[[4,-1,-1,4],[4,-1,1,-4]].map(y=>sum(J.map((r,i)=>mul(D[i],dot(r,y)))));
const N=3*dot(g,g)+mi.reduce((z,p,i)=>z+p*p*(2*t[i]*b[i]-3*a[i]*a[i]),0);
const R=hh.reduce((z,hi)=>z+dot(g,hi)**2,0);
const G=abc[k]*abc[l]**2/8*(N/(6*209**2)-Math.SQRT2*R/(32*209**4));
assert.ok(Math.abs(G-qualified(k,l).G)<1e-13);
assert.deepEqual([N,R],k===0?[-1936,338265664]:[40432,1009205824]);
return {N,R,G};
}
console.log({exact01:exact(0,1),exact10:exact(1,0)});

const cross=(u,w)=>[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
function bch(word){
 let L=[0,0,0],q=L,r3=L;
 for(const u of word){
  r3=add(r3,add(mul(cross(q,u),3),add(cross(L,cross(L,u)),cross(u,cross(u,L)))));
  q=add(q,cross(L,u));L=add(L,u);
 }
 return {q,r3};
}
for(let trial=1;trial<=256;trial++){
 const V=j=>[0,1,2].map(i=>((trial*(j+3)+i*39+trial*i*j)%29)-14);
 const m=V(15),d=mul(V(1),2),h=mul(d,.5),mid=Array.from({length:trial%7},(_,i)=>V(2+i)),last=[V(10),V(11),V(12)];
 const root=mul(mid.reduce(add,[0,0,0]),-1);
 const f=(a)=>bch([add(mul(m,-a),h),...mid,add(mul(m,a),h),...last]);
 assert.ok(dot(add(add(f(1).q,f(-1).q),mul(f(0).q,-2)),add(add(f(1).q,f(-1).q),mul(f(0).q,-2)))===0);
 assert.deepEqual(f(1).q.map((v,i)=>v-f(0).q[i]),cross(m,add(mul(d,-1),mul(root,2))));
 assert.deepEqual(mul(add(add(f(1).r3,f(-1).r3),mul(f(0).r3,-2)),.5),cross(m,cross(m,add(mul(d,2),mul(root,-6)))));
}
