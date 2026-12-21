import assert from 'node:assert/strict';
let n=0;
const check = (v) => { assert(v); n++; };
// Count actual undirected plaquette-to-edge incidence on periodic cubes.
for (const L of [4,8,16]) {
  const edges=new Map();
  const shift=(x,i)=>x.map((k,j)=>(k+(j===i?1:0))%L);
  const add=(x,i)=>{const key=[...x,i].join(); edges.set(key,(edges.get(key)||0)+1);};
  for(let x=0;x<L;x++) for(let y=0;y<L;y++) for(let z=0;z<L;z++) {
    let v=[x,y,z];
    for(let i=0;i<3;i++) for(let j=i+1;j<3;j++) {
      add(v,i);add(v,j);add(shift(v,i),j);add(shift(v,j),i);
    }
  }
  check(edges.size===3*L**3);
  for(const k of edges.values()) check(k===4);
}
// Cauchy bound per edge, including exactly coherent alignment/signed cancellations.
for(let a=-5;a<=5;a++) for(let b=-5;b<=5;b++)
 for(let c=-5;c<=5;c++) for(let d=-5;d<=5;d++)
   check((a+b+c+d)**2<=4*(a*a+b*b+c*c+d*d));
// Exact Bohr identity with x=e^{-unit*omega}=a/q.
for(let q=2n;q<=12n;q++) for(let a=1n;a<q;a++)
 for(let N=2;N<=24;N++) for(let t=1;t<N;t++){
  const p=BigInt(t),s=BigInt(N-t),K=BigInt(N);
  check(q**K+a**K-a**p*q**s-a**s*q**p === (q**p-a**p)*(q**s-a**s));
 }
console.log(n+" exact incidence, coherent stencil, and KMS structural checks");
