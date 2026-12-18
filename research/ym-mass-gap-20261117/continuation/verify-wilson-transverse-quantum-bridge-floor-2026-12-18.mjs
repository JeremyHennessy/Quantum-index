import assert from 'node:assert/strict';
// Integer quaternion products and squared commutator identify the two normal directions.
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
let checks=0;
const Q=[];
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)Q.push([a,b,c,d]);
for(const p of Q)for(const q of Q){
 const r=mul(p,q),s=mul(q,p);
 const sq=r.reduce((v,x,i)=>v+(x-s[i])**2,0);
 const pp=p.slice(1).reduce((v,x)=>v+x*x,0),qq=q.slice(1).reduce((v,x)=>v+x*x,0),pq=p.slice(1).reduce((v,x,i)=>v+x*q[i+1],0);
 assert.equal(sq,4*(pp*qq-pq*pq));checks++;
}
// det of the disk metric numerator equals numerator times denominator as required:
// (d-v²)(d-u²)-(uv)² = d(d-u²-v²).
for(let d=1;d<=263;d++)for(let u=-11;u<=11;u++)for(let v=-11;v<=11;v++){
 if(d<=u*u+v*v)continue;
 assert.equal((d-v*v)*(d-u*u)-u*u*v*v,d*(d-u*u-v*v));checks++;
}
console.log(checks+' exact quaternion and circle-tube metric checks passed');
