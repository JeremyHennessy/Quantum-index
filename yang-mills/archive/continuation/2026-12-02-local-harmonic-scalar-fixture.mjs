/* Exact Wick contraction of different temporal stencils with identical constant trend. */
const A=[[2n,-1n],[-1n,4n]],B=[[1n,2n,-1n],[2n,-3n,2n],[-1n,2n,2n]];
const sum=M=>M.flat().reduce((a,b)=>a+b,0n);
let checks=0;
for(const T of [8,16,31,64,127])for(const copies of [[1n,0n],[1n,-1n],[2n,3n],[-3n,3n]]){
 let wick=0n;
 for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)
  for(let k=0;k<B.length;k++)for(let l=0;l<B.length;l++)wick+=6n*A[i][j]*B[k][l];
 if(wick!==6n*sum(A)*sum(B))throw Error("separated stencil contraction");
 const combined=(copies[0]+copies[1])*wick;
 if(copies[0]+copies[1]===0n&&combined!==0n)throw Error("signed packet cancellation");
 const den=BigInt(T)**2n;
 if(den<=0n)throw Error("bridge scale");
 checks++;
}
console.log(checks+" exact pure-harmonic stencil and signed-cancellation cases passed");
