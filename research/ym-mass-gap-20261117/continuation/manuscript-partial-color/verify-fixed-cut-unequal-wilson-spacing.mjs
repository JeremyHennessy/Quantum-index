// Independent exact-arithmetic control for the fixed-cut seam scope.
const two=n=>1n<<BigInt(n);
const assert=(b,m)=>{if(!b)throw Error(m)};
const tr=x=>x[0]+x[3];
const mm=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const R=[[25n,0n,0n,0n],[9n,12n,12n,16n],[9n,-12n,-12n,16n]];
const rs=tr(mm(mm(R[0],R[1]),R[2]));
assert(rs*625n===-63n*25n**3n,"analytic scalar product");
function C(l,t) {
  const d=[5*l/2,l/2,2], r=[0,1,2], E=4*l*t+5*l/2;
  const id=25n*two(E-4*l*t), a=[id,0n,0n,id];
  for(let k=0;k<3;k++){
    const b=two(E-d[k]-r[k]*t)-two(E-d[k]-4*l*t);
    for(let j=0;j<4;j++)a[j]+=R[k][j]*b;
  }
  assert(a[0]>0n&&a[0]*a[3]-a[1]**2n>0n&&a[1]===a[2],"positive compression");
  return [a,25n*two(E)];
}
let three=0, reversal=0, twoSplits=0, equal=0, rarities=0;
for(let l=24;l<=48;l+=2){
  const n=4*l, g=[1,l,3*l-1], cells=g.map(t=>C(l,t)), [a,b,c]=cells.map(x=>x[0]);
  const v=tr(mm(mm(a,b),c)), d=cells.reduce((x,y)=>x*y[1],1n);
  assert(v<0n,"same-cut three-gap sign");
  assert(v*25n*two(4*l+4)<-d,"quantitative margin below minus 1/25");
  three++;
  for(const [i,j,k] of [[0,2,1],[1,0,2],[1,2,0],[2,1,0],[2,0,1]]){
    const m=[a,b,c];assert(tr(mm(mm(m[i],m[j]),m[k]))===v,"trace reflection/cyclic test");reversal++;
  }
  const midpoint=C(l,n/2)[0], mid=tr(mm(midpoint,midpoint));
  for(let t=1;t<n;t++){
    const b=tr(mm(C(l,t)[0],C(l,n-t)[0]));
    assert(b>=mid&&mid>0n,"exact identical two-seam floor");twoSplits++;
  }
  for(const k of [3,4,5,6,8]){
    const d=C(l,8)[0];let w=d;
    for(let j=1;j<k;j++)w=mm(w,d);
    assert(tr(w)>0n,"equal-gap repeated positivity");equal++;
  }
  const [h,den]=C(l,n);
  assert(tr(h)*two(5*l/2)<=2n*den,"small one-cut Gibbs mass with Z>=1");
  rarities++;
}
console.log(JSON.stringify({sameCutNegativeExamples:three,cyclicAndReflectionChecks:reversal,twoGapChecks:twoSplits,equalGapChecks:equal,rareCutChecks:rarities}));
