import assert from "node:assert/strict";
let n=0;
// Rational quaternion chart leading energies, at v=1/u, with exact integer coefficients.
// Cayley quaternion z(x)=((L²−|x|²),2L x)/(L²+|x|²): 1−dot has the indicated exact squared contrast.
for(let L=7n;L<=31n;L+=3n)for(let i=-3n;i<=3n;i++)for(let j=-3n;j<=3n;j++){
 const aa=[L*L-i*i,2n*L*i],bb=[L*L-j*j,2n*L*j];
 const A=L*L+i*i,B=L*L+j*j;
 assert.equal(A*B-aa[0]*bb[0]-aa[1]*bb[1],2n*L*L*(i-j)**2n);n++;
}
// Neumann path support and exact geometric spectral bounds for open Gaussian precision.
// D−adjacency, D diagonal 4 plus degree and optional anchors.
for(let N=3;N<=24;N++)for(const anchored of [false,true]){
 let mats=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?1n:0n));
 const den=60n; // uniform integer denominator for 1/5 or 1/6
 for(let k=1;k<=14;k++){
   mats=mats.map((row,i)=>row.map((_,j)=>{
     const deg=Number(i>0)+Number(i<N-1);
     return den/BigInt(4+deg+(anchored&&deg===1?1:0))*((i>0?mats[i-1][j]:0n)+(i<N-1?mats[i+1][j]:0n));
   }));
   for(let i=0;i<N;i++){
     assert(mats[i].reduce((x,y)=>x+y,0n)<= (den/3n)**BigInt(k));n++;
     for(let j=0;j<N;j++)if(Math.abs(i-j)>k){assert.equal(mats[i][j],0n);n++;}
   }
 }
}
console.log(n+" exact assertions");
