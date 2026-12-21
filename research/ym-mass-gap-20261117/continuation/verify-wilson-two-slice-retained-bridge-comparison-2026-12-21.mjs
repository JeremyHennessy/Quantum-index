let n=0;const ok=(x,m)=>{if(!x)throw Error(m);n++};
for(let a=1n;a<18n;a++)for(let b=1n;b<18n;b++){
 const d=19n, A=a*d+b*d, B=d*d+a*b;
 ok(A<B,"finite-period contraction");
 ok(A*d-a*B===b*(d*d-a*a),"exact single-cell excess");
 for(let k=1n;k<=45n;k++){
  const num=A**k*d**k-a**k*B**k, den=B**k*d**k;
  ok(num>=0n,"nonnegative");
  // Difference <= (lambdaB-lambda0)/(1-lambdaB).
  ok(num*(B-A)*d<=den*(A*d-a*B),"tensor bound");
 }
 const theta=(d*d+a*b)**16n-d**32n;
 ok(theta>0n,"extensive heat trace");
}
console.log(JSON.stringify({checks:n}));