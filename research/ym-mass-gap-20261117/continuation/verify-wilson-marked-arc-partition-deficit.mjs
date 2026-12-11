import assert from 'node:assert/strict';
const mul=(a,b)=>[[a[0][0]*b[0][0]+a[0][1]*b[1][0],a[0][0]*b[0][1]+a[0][1]*b[1][1]],[a[1][0]*b[0][0]+a[1][1]*b[1][0],a[1][0]*b[0][1]+a[1][1]*b[1][1]]];
const add=(a,b,s=1n)=>a.map((row,i)=>row.map((v,j)=>v+s*b[i][j]));
const pow=(m,k)=>{let u=[[1n,0n],[0n,1n]];for(let i=0;i<k;i++)u=mul(u,m);return u;};
const tr=m=>m[0][0]+m[1][1], gram=(a,b,c,d)=>mul([[a,c],[b,d]],[[a,b],[c,d]]);
let matrixCases=0,noncommuting=0,hilbert=0;
for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=0n;c<=2n;c++)for(let d=-2n;d<=2n;d++){
  const C=gram(a,b,c,d),D=gram(d,a,b,1n),B=add(C,D);
  if(mul(B,C)[0][1]!==mul(C,B)[0][1])noncommuting++;
  for(const k of [1,2,3])for(const p of [2,4,6,8]){
    const gap=tr(pow(B,k*p))-tr(pow(C,k*p)), delta=add(pow(B,k),pow(C,k),-1n);
    const error=tr(pow(delta,p));
    assert(gap>=0n && error>=0n && error<=(p===2?1n:2n**BigInt(p-1))*gap);
    if(p===2)hilbert++;
    matrixCases++;
  }
}
const I=(n,x)=>{
  let term=1;
  for(let i=1;i<=n;i++)term*=x/(2*i);
  let result=term;
  for(let k=1;k<200;k++){
    term*=x*x/(4*k*(n+k));result+=term;
    if(term<=Number.EPSILON*result)break;
  }
  return result;
};
let wilsonCases=0;
for(const beta of [1,0.5,0.25,0.125,0.0625]){
  const lambda=Array.from({length:24},(_,j)=>(I(j+1,beta)/I(1,beta))**4);
  for(const [N,k] of [[4,1],[6,1],[8,1],[8,2],[12,2],[12,3]]){
    const r=N/2-k, p=lambda[1]**N, Z=lambda.reduce((v,x)=>v+x**N,0), Zq=lambda.reduce((v,x,j)=>v+(j===1?0:x**N),0);
    let ss=0;
    for(let j=0;j<lambda.length-1;j++)for(const [i,l] of [[j,j+1],[j+1,j]]){
      const M=0.5*lambda[i]**k*lambda[l]**r/Math.sqrt(Z), C=(i===1||l===1)?0:0.5*lambda[i]**k*lambda[l]**r/Math.sqrt(Zq);
      ss+=(M-C)**2;
    }
    const error=Math.sqrt(ss), debt=p/Z, leading=debt**(k/N);
    assert(error>=0.5*lambda[1]**k/Math.sqrt(Z)*(1-1e-14));
    assert(error<=2**(1-k/N)*debt**(k/N)+2**(1-r/N)*debt**(r/N)+debt);
    assert(error/leading>0.49 && error/leading<0.72);
    wilsonCases++;
  }
}
console.log({matrixCases,noncommutingPairs:noncommuting,sharpHilbertCases:hilbert,wilsonCases});
