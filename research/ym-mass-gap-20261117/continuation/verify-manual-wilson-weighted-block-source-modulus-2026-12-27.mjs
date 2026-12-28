import assert from 'node:assert/strict';
let checks=0;
function ok(x){assert.ok(x);checks++}
function tuples(p, fn, arr=[]){if(arr.length===p){fn(arr);return}for(let k=0;k<8;k++)tuples(p,fn,[...arr,BigInt(k)])}
for(let p=1;p<=5;p++)tuples(p,x=>{const s=x.reduce((a,b)=>a+b,0n);for(let q=1;q<=7;q++){const Q=BigInt(q);ok(s**Q<=BigInt(p)**(Q-1n)*x.reduce((a,b)=>a+b**Q,0n))}});
const tr=M=>M[0][0]+M[1][1], mul=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r[0]*B[0][j]+r[1]*B[1][j])), sub=(A,B)=>A.map((r,i)=>r.map((v,j)=>v-B[i][j])), hs=M=>M.flat().reduce((a,b)=>a+b*b,0n);
for(let a=0n;a<=7n;a++)for(let c=0n;c<=7n;c++)for(let b=-7n;b<=7n;b++){
 if(a*c<b*b||a+c===0n)continue;
 const A=[[a,b],[b,c]], A2=mul(A,A);
 for(let x=-4n;x<=4n;x++)for(let y=-4n;y<=4n;y++)for(let z=-4n;z<=4n;z++){
  const G=[[x,y],[y,z]], G2=mul(G,G), v=tr(mul(A2,G2)), w=tr(mul(mul(A,G),mul(A,G))), C=sub(mul(A,G),mul(G,A));
  ok(2n*(v-w)===hs(C));ok(v>=w&&w>=0n)
 }
}
for(let a=0n;a<=32n;a++)for(let c=0n;c<=32n;c++)for(let b=-32n;b<=32n;b++)if(a*c>=b*b)ok(c*c+4n*b*b<=4n*(a+c)*c);
for(let p=1n;p<=32n;p++)for(let k=0n;k<=1000n;k++)ok(k*p<=p*(p+k));
console.log(checks+' exact convex-moment, two-copy norm, positive-cutoff and relative-weight assertions passed');
