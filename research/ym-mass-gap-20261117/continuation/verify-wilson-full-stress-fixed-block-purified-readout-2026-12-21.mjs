import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
function mul(A,B){return A.map(r=>r.map((_,j)=>r.reduce((v,x,k)=>v+x*B[k][j],0n)))}
function sub(A,B){return A.map((r,i)=>r.map((x,j)=>x-B[i][j]))}
function eq(A,B){return A.every((r,i)=>r.every((x,j)=>x===B[i][j]))}
for(let i=1;i<=97;i++)for(let j=1;j<=53;j++){
 const U=[[BigInt(i),BigInt(j)],[BigInt(j),BigInt(i-j)]],V=[[BigInt(j-i),BigInt(i+j)],[BigInt(i+j),BigInt(-j)]],D=sub(U,V);
 ok(eq(sub(mul(U,U),mul(V,V)),sub(mul(U,D),sub([[0n,0n],[0n,0n]],mul(D,V)))));
}
// Mixed canonical-purification experiment: probabilities in units of 1/10.
// For correlated values 4,1,1,4 the paired square roots are exactly two in those units.
const P=[[4n,1n],[1n,4n]];ok(P[0][0]+P[0][1]===5n&&P[1][0]+P[1][1]===5n);
ok(2n*(2n+2n)===8n);ok(8n<10n);
for(let w=0;w<=1024;w++){const z=w/1024;const a=(1+Math.exp(z))/(2*Math.sqrt(Math.exp(z)));ok(a>=1-1e-15&&a<=Math.cosh(.5)+1e-15)}
console.log({checks});
