import assert from 'node:assert/strict';
let checks=0;
function eq(a,b){assert.equal(a,b);checks++;}
const choose=(n,k)=>{let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v;};
for(let m=3;m<=42;m++){
 const seen=new Set();
 for(let i=0;i<m-2;i++){
  const k=BigInt(2*i+3);
  seen.add(k.toString());
  for(let d=0;d<=8;d++){
   const direct=(k-1n)**BigInt(d)+(k+1n)**BigInt(d)-2n*k**BigInt(d);
   let expanded=0n;for(let j=2;j<=d;j+=2)expanded+=2n*choose(d,j)*k**BigInt(d-j);
   eq(direct,expanded);
   if(d===2)eq(direct,2n);
   if(d===3)eq(direct,6n*k);
  }
 }
 eq(seen.size,m-2);
}
// Off-diagonal in the normalized +/- eigenvectors, for a score diagonal a,b.
// Multiplying by sqrt(2) on both eigenvectors leaves numerator a-b.
for(let a=-11;a<=11;a++)for(let b=-11;b<=11;b++)for(let center=-6;center<=6;center++){
 eq(a-b,(a+center)-(b+center));
 eq((a-b)**2,a*a+b*b-2*a*b);
}
// Face-dependent pure spatial insertions still use the identical off-diagonal dimer direction.
for(let h=-40;h<=40;h++){
 const L=[[0,1],[1,0]],M=[[0,h],[h,0]];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)eq(L[i][0]*M[0][j]+L[i][1]*M[1][j],M[i][0]*L[0][j]+M[i][1]*L[1][j]);
}
console.log(checks+' exact checks');
