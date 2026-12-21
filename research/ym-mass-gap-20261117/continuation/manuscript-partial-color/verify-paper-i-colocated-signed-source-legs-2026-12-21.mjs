
import assert from 'node:assert/strict';
const I=[[1n,0n],[0n,1n]];
const mm=(x,y)=>x.map((r,i)=>r.map((v,j)=>x[i][0]*y[0][j]+x[i][1]*y[1][j]));
const sub=(x,y)=>x.map((r,i)=>r.map((v,j)=>v-y[i][j]));
const sc=(c,x)=>x.map(r=>r.map(v=>v*c));
const tr=x=>x[0][0]+x[1][1];
const power=(x,n)=>{let b=I;for(let i=0;i<n;i++)b=mm(b,x);return b};
function byCycles(x,n){let z=0n;
 for(let seq=0;seq<(1<<n);seq++){let m=1n;for(let i=0;i<n;i++)m*=x[seq>>i&1][seq>>((i+1)%n)&1];z+=m}return z}
let checks=0;
for(let a=1n;a<=7n;a++)for(let b=1n;b<=7n;b++)
for(let u=-3n;u<=3n;u++)for(let v=-3n;v<=3n;v++)
for(let s=-2n;s<=2n;s++)for(let t=-2n;t<=2n;t++){
 const A=[[a*a+1n,a*b],[a*b,b*b+1n]],M=[[u,0n],[0n,v]],L=[[s,0n],[0n,t]],P=[[1n,1n],[1n,1n]],twoQ=sub(sc(2n,I),P);
 const D=[[1n,0n],[0n,0n]], Dm=mm(D,M), inc=mm(M,mm(A,M)), marked=mm(A,mm(M,M));
 for(let n=1;n<=4;n++){
  assert.equal(tr(power(inc,n)),byCycles(marked,n));assert.equal(tr(power(mm(Dm,mm(A,Dm)),n)),byCycles(mm(A,mm(Dm,Dm)),n));checks+=2;
 }
 assert.deepEqual(sub(sc(2n,mm(L,M)),mm(L,mm(twoQ,M))),mm(mm(L,P),mm(P,M)).map(r=>r.map(z=>z/2n))); checks++;
}
console.log(checks);
