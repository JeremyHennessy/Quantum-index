// Exact coefficient and adverse two-branch controls; not a simulation.
import assert from "node:assert/strict";
let count=0;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), scale=(c,a)=>a.map(v=>c*v), tr=a=>[a[0],a[2],a[1],a[3]], m=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]], comm=(a,b)=>sub(m(a,b),m(b,a));
const eq=(a,b)=>{assert.deepEqual(a,b);count++;};
const vec=(x,y)=>[x*x,x*y,x*y,y*y];
for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++)for(let d=-4;d<=4;d++){
  const g=[a,b,c,d];
  for(let z=-2;z<=2;z++){
    // Doubling the connection coefficient avoids halves.
    const sym=add(scale(a*c,vec(b,z)),scale(b*d,vec(z,a)));
    eq(sub(sym,tr(sym)),[0,0,0,0]);
    const A=[a,0,0,b], Ap=scale(c,A), C=add(g,tr(g)), Cp=[d,z,z,a];
    const D2=scale(-1,add(scale(2,A),Ap)),D4=scale(-1,add(scale(4,C),Cp));
    const leading=add(comm(A,D4),comm(C,D2));
    eq(leading,comm(A,sub(D4,scale(-2-c,C))));
  }
}
// H=lambda I+s² diag(0,1)+s⁴ X; D=-s∂_s H.
// [H,D]_12 = 2s^6 exactly. Evaluate integer-scaled operators at s=1/q.
for(let q=2;q<=32;q++){
  const Q=BigInt(q), q2=Q*Q, q4=q2*q2;
  const H=[q4,2n,2n,q4+2n*q2],D=[0n,-8n,-8n,-4n*q2];
  const v=8n*q2;
  eq(comm(H,D),[0n,v,-v,0n]);
  assert.ok(H[0]*H[3]>H[1]*H[2]);count++;
  assert.ok((2n*q4-H[0])*(2n*q4-H[3])>H[1]*H[2]);count++;
}
console.log(count+" exact coefficient, commutator and positive-transfer assertions");
