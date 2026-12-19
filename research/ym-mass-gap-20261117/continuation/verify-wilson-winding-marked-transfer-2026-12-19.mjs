// Exact integer check of the Wilson plane-sign calculation.
import assert from "node:assert/strict";
const masks=n=>[...Array(1<<n).keys()];
const sg=(s,j)=>(s>>j&1)?-1:1;
let checks=0;
function kernel(planes, values, odd, marks){
 const B=planes.length, m=planes.flat().length, scale=3n**BigInt(2*m);
 let brute=0n, even=0n;
 for(const s of masks(B)){
  const ex=planes.reduce((a,P,j)=>a+sg(s,j)*P.reduce((b,e)=>b+values[e],0),0);
  const tag=marks.reduce((a,[j,e])=>a*sg(s,j)*values[e],1);
  const term=3n**BigInt(ex+2*m);
  brute+=BigInt(tag*(-1)**planes.reduce((a,_,j)=>a+((odd>>j&1)*(s>>j&1)),0))*term;
  even+=term;
 }
 let product=1n, ep=1n, markMax=1n, num=1n,den=1n;
 for(const [j,P] of planes.entries()){
  const S=P.reduce((a,e)=>a+values[e],0), L=2*P.length;
  const A=3n**BigInt(L+S), C=3n**BigInt(L-S), W=3n**BigInt(2*L);
  const M=marks.filter(([k])=>k===j).map(([,e])=>e);
  const c=M.reduce((a,e)=>a*BigInt(values[e]),1n);
  ep*=A+C;
  product*=c*(A+((-1)**((odd>>j&1)+M.length)===1?C:-C));
  markMax*=2n**BigInt(M.length);
  if((odd>>j&1)&&M.length===0){num*=W-1n;den*=W+1n;}
 }
 assert.equal(brute,product); assert.equal(even,ep);
 assert((brute<0n?-brute:brute)*den<=even*markMax*num);
 ++checks;
 return [brute,even,markMax*num,den,scale];
}
for(let i=0;i<625;i++){
 let j=i, v=Array.from({length:4},()=>{const e=j%5-2;j=(j-j%5)/5;return e;});
 for(const o of masks(3)) for(const M of [[],[[0,0]],[[1,2],[2,3]],[[0,0],[0,1]],[[0,0],[0,0],[1,2]]]) kernel([[0,1],[2],[3]],v,o,M);
}
// Separate exact cyclic sums for a signed two-slice insertion and traced-sector cap.
const P=[[0,1],[2],[3]];
for(let q=0;q<12;q++) for(let o=0;o<8;o++){
 let total=0n, base=0n, D,N;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
   const fixture=(x,y,z)=>[0,1,2,3].map((k)=>(x+2*y+3*k+q*z)%5-2);
   const A=kernel(P,fixture(a,b,1),o,[[0,0],[2,3]]);
   const B=kernel(P,fixture(b,c,2),o,[]);
   const C=kernel(P,fixture(c,a,3),o,[]);
   total+=A[0]*B[0]*C[0];base+=A[1]*B[1]*C[1];
   D=A[3]*B[3]*C[3]; N=A[2]*B[2]*C[2];
 }
 assert((total<0n?-total:total)*D<=base*N);
 ++checks;
}
console.log(JSON.stringify({passed:checks}));
