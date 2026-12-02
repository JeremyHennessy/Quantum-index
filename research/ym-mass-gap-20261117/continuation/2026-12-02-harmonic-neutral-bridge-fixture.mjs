/* Exact integer-numerator Wick check for the three-color zero-mode bridge. */
for(let T=4;T<=128;T++){
 const K=(i,j,c,d)=>c===d?BigInt((i===j?T:0)-1):0n;
 for(let i=0;i<T;i++){
  let row=0n;
  for(let j=0;j<T;j++)row+=K(i,j,0,0);
  if(row!==0n)throw Error("projection kills constant");
 }
 let joint=0n,prod=0n;
 for(let c=0;c<3;c++)for(let d=0;d<3;d++){
  prod+=K(1,1,c,c)*K(2,2,d,d);
  joint+=K(1,1,c,c)*K(2,2,d,d)+2n*K(1,2,c,d)**2n;
 }
 if(joint-prod!==6n)throw Error("distinct-step Wick covariance numerator before 1/4");
}
console.log("125 exact three-color harmonic bridge identities passed");
