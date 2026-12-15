// Exact dyadic Laurent-Fourier algebra: [k1,k2, I1,I2,x,y], complex coefficients.
import assert from 'node:assert/strict';
const term=(k,c=1,d=0)=>new Map([[k.join(','),[c,d]]]);
const add=(a,b,s=1)=>{let r=new Map(a); for(const [k,[x,y]] of b){let [u,v]=r.get(k)||[0,0]; u+=s*x;v+=s*y;if(u||v)r.set(k,[u,v]);else r.delete(k);}return r;};
const times=(a,b)=>{let r=new Map();for(const [p,[x,y]]of a)for(const[q,[u,v]]of b){const w=q.split(',').map(Number),k=p.split(',').map((n,i)=>+n+w[i]);const c=x*u-y*v,d=x*v+y*u;if(c||d)r=add(r,term(k,c,d));}return r;};
const deriv=(a,j)=>{let r=new Map();for(const[k,[x,y]]of a){let v=k.split(',').map(Number),n=v[j];if(!n)continue;if(j<2)r=add(r,term(v,-n*y,n*x));else {v[j]--;r=add(r,term(v,n*x,n*y));}}return r;};
const pair=(a,b,j,l)=>add(times(deriv(a,j),deriv(b,l)),times(deriv(a,l),deriv(b,j)),-1);
const br=(a,b)=>add(add(pair(a,b,2,0),pair(a,b,3,1)),pair(a,b,4,5));
const avg=a=>new Map([...a].filter(([k])=>k.startsWith('0,0,')));
const K=add(term([0,0,2,0,0,0]),term([0,0,0,2,0,0]));
const P=(j)=>{let a=[0,0,0,0,0,0];a[j]=1;a[4+j]=1;let b=[...a];b[j]=-1;return add(term(a,.5),term(b,.5));};
const Z=(j)=>{let a=[0,0,0,0,0,0];a[j]=1;a[4+j]=1;a[j+2]=-1;let b=[...a];b[j]=-1;return add(term(a,0,-.25),term(b,0,.25));};
const f=P(0),g=P(1),p=add(f,g),a=Z(0),b=Z(1),zero=new Map();
assert.deepEqual(br(K,a),f);assert.deepEqual(br(K,b),g);
assert.deepEqual(avg(br(f,b)),zero);assert.deepEqual(avg(br(g,a)),zero);
let checks=0;
for(const ca of [0,.25,.5,1])for(const cb of [0,.25,.5,1]){
const c=add(add(zero,a,ca),b,cb), m=br(K,c), r=add(p,m,-1);
const n1=add(zero,avg(br(f,a)),ca),n2=add(zero,avg(br(g,b)),cb),n=add(n1,n2);
assert.deepEqual(avg(br(p,c)),n);
for(const [u,v] of [[1,1],[1,0],[0,1],[2,-1]]){
 const s=add(add(zero,n1,u),n2,v);
 const lhs=avg(br(p,br(c,s)));
 const cross=add(zero,br(n1,n2),v-u);
 const err=avg(add(br(r,br(c,s)),br(c,br(r,s))));
 assert.deepEqual(add(add(lhs,lhs),add(cross,err),-1),zero);
 if(ca===1&&cb===1){if(u===v)assert.deepEqual(lhs,zero);else assert.notEqual(lhs.size,0);}
 checks++;
}
}
console.log(JSON.stringify({exact_dyadic_checks:checks,mixed_weight_flux_nonzero:true,flat_profile_zero_on_uncut_model:true}));
