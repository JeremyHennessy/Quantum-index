import assert from 'node:assert/strict';
let count=0;
function ok(a){assert(a);count++}
const mul=(A,B)=>A.map((row,i)=>row.map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0n)));
const tr=A=>A[0][0]+A[1][1],I=[[1n,0n],[0n,1n]];
for(let a=2n;a<9n;a++)for(let b=1n;b<a;b++)for(let N=2n;N<11n;N++)
for(let u=-2n;u<=2n;u++)for(let v=-2n;v<=2n;v++)for(let w=-2n;w<=2n;w++){
 const T=[[a,b],[b,a]],D=[[u*a,v*b],[v*b,w*a]],m=2n;
 let H=I; for(let i=0n;i<N-2n;i++)H=mul(H,T);
 for(const mask of [[1,0],[0,1],[1,1],[0,0]]){
  const R=D.map((r,i)=>r.map((x,j)=>mask[i]||mask[j]?x:0n));
  const M=T.map((r,i)=>r.map((x,j)=>mask[i]||mask[j]?x:0n));
  const raw=tr(mul(H,mul(R,R))),path=tr(mul(H,mul(M,T)));
  const F=(a+b)**(N-2n)*(R[0][0]-R[1][1])**2n;
  ok(F<=4n*raw);ok(raw<=m*m*path);
 }
}
for(let L=3;L<=30;L++){
 const V=L**3,M=L*Math.floor(L/2)**2,visited=new Set();
 for(let z=0;z<L;z++)for(let i=0;i+1<L;i+=2)for(let j=0;j+1<L;j+=2)
  for(const [x,y] of [[i,j],[i+1,j],[i,j+1],[i+1,j+1]]){
   const key=x+L*(y+L*z);ok(!visited.has(key));visited.add(key);
  }
 ok(M>=V/9);ok(visited.size===4*M);
}
console.log(count+' exact trace, path-mask and disjoint-plaquette assertions');

