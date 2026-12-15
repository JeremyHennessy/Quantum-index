import assert from 'node:assert/strict';
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mod=(v,L)=>(v+L)%L,N=8;
const p=(x,i,s)=>x.map((v,j)=>mod(v+(j===i?s:0),N));
const key=x=>x.join(',');
const edge=(v,i)=>key(v)+'|'+i;
let count=0;
for(let i=0;i<3;i++)for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++){
const v=[a,b,c], head=p(v,i,1),[j,k]=[0,1,2].filter(x=>x!==i);
const opp=new Set(), off=new Set();
for(const [d,s] of [[j,1],[j,-1],[k,1]]){
 const other=p(v,d,s), otherHead=p(head,d,s);
 const A=s>0?v:other,B=s>0?head:otherHead;
 for(const e of [edge(A,d),edge(B,d),edge(other,i)]){assert.ok(!off.has(e));off.add(e);}
 for(const x of [other,otherHead]){assert.ok(!opp.has(key(x)));opp.add(key(x));}
}
assert.equal(off.size,9);assert.equal(opp.size,6);count++;
}
let gram=0;
for(let h=1;h<=256;h++){
const q=h/13,r=h/7,t=h/19,n1=[1,0,0],n2=[Math.cos(q),Math.sin(q),0],n3=[Math.cos(r)*Math.sin(t),Math.sin(r)*Math.sin(t),Math.cos(t)];
const D=dot(n1,cross(n2,n3));
const a=dot(n1,n2),b=dot(n1,n3),c=dot(n2,n3);
assert.ok(Math.abs((1+2*a*b*c-a*a-b*b-c*c)-D*D)<1e-12);gram++;
}
// The transverse cosine is uniform. Substitution u=t^3 makes its inverse 2/3 moment exactly 3.
const m=1024;
const horiz=Array.from({length:m},(_,i)=>{let t=(i+.5)/m,u=t**3;return u**(-2/3)*3*t*t;}).reduce((a,b)=>a+b,0)/m;
assert.ok(Math.abs(horiz-3)<1e-12);
console.log({stars:count,axis_gram:gram,transverse_inverse_moment:horiz});