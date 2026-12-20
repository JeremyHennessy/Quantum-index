import assert from "node:assert/strict";
let count=0;
const eq=(x,y)=>{assert.equal(x,y);count++};
const ok=x=>{assert.ok(x);count++};
const m=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((z,v,k)=>z+v*B[k][j],0n)));
for(let L=4;L<=20;L+=2){
  const used=new Set();
  const edge=(x,y,z,i)=>[x%L,y%L,z%L,i].join(",");
  for(let z=0;z<L;z++)for(let y=0;y<L;y+=2)for(let x=0;x<L;x+=2){
    for(const e of [edge(x,y,z,0),edge(x,y+1,z,0),edge(x,y,z,1),edge(x+1,y,z,1)]){
      ok(!used.has(e)); used.add(e);
    }
  }
  eq(used.size,L**3);
}
for(let a=1n;a<=9n;a++)for(let b=1n;b<=9n;b++) {
  // Unnormalized positive pair kernel; multiplying columns by z or 1/z.
  const K=[[a,b],[b,a]];
  for(let d=1n;d<=5n;d++)for(let f=d;f<=9n;f++){
    const Ct=[[a*f*f,b*d*d],[b*f*f,a*d*d]], Cd=[[a*d*d,b*d*d],[b*d*d,a*d*d]];
    let A=Ct,B=Cd;
    for(let N=1;N<=7;N++){
      ok(A[0][0]+A[1][1]>=B[0][0]+B[1][1]);
      A=m(A,Ct); B=m(B,Cd);
    }
  }
}
// Square identity behind the Young inequality, in common exact integer units.
for(let g=1n;g<=20n;g++)for(let s=-9n;s<=9n;s++)for(let a=0n;a<=9n;a++)for(let b=0n;b<=9n;b++){
  const debit=g*g*b*b+36n*s*s*a*a-12n*g*s*a*b;
  eq(debit,(g*b-6n*s*a)**2n);ok(debit>=0n);
}
console.log(count+" exact disjoint-plaquette, trace and quadratic-form assertions");
