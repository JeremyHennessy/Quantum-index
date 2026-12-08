// Exact compact Haar moments for even/odd character cycle tests.
import assert from 'node:assert/strict';
const Q=[];
for(let i=0;i<4;i++)for(const sign of [-1n,1n])Q.push([0,1,2,3].map(j=>i===j?2n*sign:0n));
for(let bits=0;bits<16;bits++)Q.push([0,1,2,3].map(j=>bits&(1<<j)?1n:-1n));
const N=Q.length, size=BigInt(N);
const dot=(a,b)=>a.reduce((sum,x,i)=>sum+x*b[i],0n);
const scaled=Q.map(a=>Q.map(b=>[0n,3n*dot(a,b),dot(a,b)**2n-4n]));
const C=[null,...[1,2].map(k=>scaled.map(row=>row.map(x=>x[k])))];
let moments=0,triangles=0,mixed=0,cycleTraces=0,forest=0;
const df=(k)=>Array.from({length:k},(_,i)=>BigInt(2*i+1)).reduce((a,b)=>a*b,1n);
for(let s=0;s<=4;s++)for(let t=0;t<=4-s;t++)for(let u=0;u<=4-s-t;u++)for(let v=0;v<=4-s-t-u;v++){
 const m=[s,t,u,v],d=s+t+u+v,lhs=Q.reduce((a,x)=>a+x.reduce((q,z,j)=>q*z**BigInt(m[j]),1n),0n);
 if(m.some(j=>j%2))assert.equal(lhs,0n);
 else {const denom=[4n,6n].slice(0,d/2).reduce((a,z)=>a*z,1n);
   assert.equal(lhs*denom,size*2n**BigInt(d)*m.reduce((a,z)=>a*df(z/2),1n));}moments++;
}
for(let i=0;i<N;i++)for(const k of [1,2]){
 assert.equal(C[k][i].reduce((a,b)=>a+b,0n),0n);
 for(let j=0;j<N;j++)for(const ell of [1,2]){
  const score=C[k][i].reduce((sum,x,v)=>sum+x*C[ell][v][j],0n);
  assert.equal(score*BigInt((k+1)**2),k===ell?12n*size*C[k][i][j]:0n);forest++;
 }
}
for(const k of [1,2])for(const m of [1,2])for(const n of [1,2]){
 let full=0n,part1=0n,part2=0n,part3=0n;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let z=0;z<N;z++){
  const a=C[k][i][j],b=C[m][j][z],c=C[n][z][i];
  full+=a*b*c;part1+=a*b;part2+=b*c;part3+=c*a;triangles++;
 }
 assert.equal(part1,0n);assert.equal(part2,0n);assert.equal(part3,0n);
 assert.equal(full*BigInt(k+1)**4n,k===m&&m===n?(12n*size)**3n:0n);mixed++;
}
const mm=(a,b)=>a.map(row=>[...Array(N).keys()].map(j=>row.reduce((s,x,i)=>s+x*b[i][j],0n)));
const trace=a=>a.reduce((s,row,i)=>s+row[i],0n);
for(const n of [1,2]){
 let P=C[n];
 for(let k=2;k<=10;k++){
  P=mm(P,C[n]);
  assert.equal(trace(P)*BigInt(n+1)**BigInt(2*k-2),(12n*size)**BigInt(k));cycleTraces++;
 }
}
console.log(JSON.stringify({moments,triangles,mixed,cycleTraces,forest,triangleFundamental:"1/16",triangleAdjoint:"1/81"}));
