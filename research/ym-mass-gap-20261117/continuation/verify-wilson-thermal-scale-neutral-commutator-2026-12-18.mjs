import assert from 'node:assert/strict';
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const Q=[];
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)Q.push([a,b,c,d]);
let exact=0;
for(const p of Q)for(const q of Q){
 const r=mul(p,q),s=mul(q,p),diff=r.map((x,i)=>x-s[i]);
 const A=dot(p,p),x=p.slice(1),y=q.slice(1),B=dot(y,y),D=dot(x,y),C=dot(diff,diff);
 assert.equal(C,4*(dot(x,x)*B-D*D));exact++;
 const vec=x.map((k,i)=>8*(B*k-D*y[i])), pg=dot(vec,x);
 assert.equal(pg,2*C);exact++;
 // This is the clearing of the radial projection denominator on the unit sphere.
 assert.equal(A*dot(vec,vec)-pg*pg,16*A*B*C-4*C*C);exact++;
}
for(let L=3;L<48;L++){
 const used=new Set();
 for(let a=0;a+1<L;a+=2)for(let b=0;b+1<L;b+=2)for(let c=0;c+1<L;c+=2){
  for(const [x,y,z,dir] of [[0,0,0,0],[0,1,0,0],[0,0,0,1],[1,0,0,1],[0,0,1,0],[0,1,1,0],[0,0,1,1],[1,0,1,1],[0,0,0,2]]){
   const e=[a+x,b+y,c+z,dir].join('/');assert.ok(!used.has(e));used.add(e);exact++;
  }
 }
 assert.ok(used.size*27>=9*L**3);exact++;
}
console.log(exact+' exact neutral-gradient and patch-packing checks passed');
