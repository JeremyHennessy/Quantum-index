import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};
const face=(x,y,z,i,j)=>{const a=[x,y,z],b=[x,y,z];a[i]++;b[j]++;return [[x,y,z,i],[x,y,z,j],[...a,j],[...b,i]].map(e=>e.map((v,k)=>k===3?v:(v+5)%5).join(':'))};
const all=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let x=0;x<5;x++)for(let y=0;y<5;y++)for(let z=0;z<5;z++)all.push(face(x,y,z,i,j));
for(const p of all)for(const [u,v] of [[p[0],p[3]],[p[1],p[2]]]){
 let count=0;for(const q of all){
  const e=q.includes(u)?-1:1,f=q.includes(v)?-1:1;
  const ans=1-e-f+e*f;
  ok(ans===(p===q?4:0));if(ans)count++;
 }ok(count===1);
}
// Central odd finite differences keep just odd affine-control Taylor terms.
for(let m=0;m<=10;m++)for(let j=1;j<=43;j++)ok(BigInt(j)**BigInt(m)-(-BigInt(j))**BigInt(m)===(m%2?2n*BigInt(j)**BigInt(m):0n));
// All 4 sign actions on an arbitrary linear combination are consistent with the mixed derivative.
for(let a=-10;a<=10;a++)for(let b=-10;b<=10;b++)for(let c=-10;c<=10;c++)ok((a+b+c)-(a-b-c)-(-a+b-c)+(-a-b+c)===4*c);
console.log(checks+' exact incidence, signed projection and finite-difference checks');
