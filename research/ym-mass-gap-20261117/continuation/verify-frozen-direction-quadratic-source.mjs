import assert from 'node:assert/strict';
const zero=(n,m=n)=>Array.from({length:n},()=>Array(m).fill(0));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0);
const T=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const mm=(A,B)=>A.map(r=>T(B).map(c=>r.reduce((s,x,i)=>s+x*c[i],0)));
const close=(x,y)=>assert.ok(Math.abs(x-y)<=2e-9*Math.max(1,Math.abs(y)),[x,y]);
const hs=A=>A.flat().reduce((s,x)=>s+x*x,0);
let seed=32497;
const rand=(n)=>{ seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n; };
const gauss=(...i)=>{
  const c={};for(const j of i) c[j]=(c[j]??0)+1;
  return Object.values(c).reduce((s,v)=>v%2?0:s*(v===4?3:1),1);
};
function wk(A,B){
  const n=A.length;
  let s=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++)
    s+=A[i][j]*B[k][l]*gauss(i,j,k,l);
  return s-tr(A)*tr(B);
}
let projection=0,pairs=0;
for(let n=2;n<=8;n++)for(let t=0;t<32;t++){
  const A=zero(n), B=zero(n);
  for(let i=0;i<n;i++)for(let j=i;j<n;j++) A[i][j]=A[j][i]=rand(15)-7;
  for(let k=0;k<=n;k++){
    const M=A.map((r,i)=>r.map((a,j)=>i<k?(j<k?a:2*a):0));
    const C=M.map((r,i)=>r.map((a,j)=>(a+M[j][i])/2));
    const R=A.map((r,i)=>r.map((a,j)=>a-C[i][j]));
    assert.equal(tr(M)+tr(R),tr(A));
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      assert.equal(R[i][j],i>=k&&j>=k?A[i][j]:0);
      B[i][j]=i>=k&&j>=k?A[i][j]+(i===j?2:1):0;
    }
    assert.equal(wk(R,R),2*hs(R));
    assert.equal(wk(C,B),0);
    assert.equal(wk(A,A),wk(C,C)+wk(R,R));
    projection++;
  }
}
for(let p=0;p<=6;p++)for(let q=0;q<=6;q++){
  const n=p+q+2;
  const pos=Array.from({length:p},(_,j)=>23-3*j), neg=Array.from({length:q},(_,j)=>21-2*j);
  const D=zero(n);
  [...pos,...neg.map(x=>-x),0,0].forEach((x,i)=>D[i][i]=x);
  const basis=(j)=>Array.from({length:n},(_,i)=>Number(i===j));
  for(let k=0;k<n;k++){
    const m=Math.min(k,p,q), row=[];
    for(let j=0;j<m;j++){
      const v=basis(j);v[j]=Math.sqrt(neg[j]/(pos[j]+neg[j]));
      v[p+j]=Math.sqrt(pos[j]/(pos[j]+neg[j]));row.push(v);
    }
    for(let j=k;j<p;j++)row.push(basis(j));
    for(let j=k;j<q;j++)row.push(basis(p+j));
    row.push(basis(p+q),basis(p+q+1));
    row.length=n-k;
    assert.ok(row.every(x=>x!==undefined));
    mm(row,T(row)).forEach((r,i)=>r.forEach((x,j)=>close(x,Number(i===j))));
    close(hs(mm(mm(row,D),T(row))),[...pos.slice(k),...neg.slice(k)].reduce((s,x)=>s+x*x,0));
    pairs++;
  }
}
let grams=0;
const unif=(k,l)=>k===0?l:Math.sin(k*l)/k;
for(const l of [Math.PI/11,Math.PI/4,Math.PI/2])for(let i=1;i<=8;i++)for(let j=1;j<=8;j++){
  const N=4096;
  let sum=0;
  for(let m=0;m<N;m++){const x=l*(m+0.5)/N;sum+=Math.cos(i*x)*Math.cos(j*x)*l/N;}
  const exact=(unif(i-j,l)+unif(i+j,l))/2;
  assert.ok(Math.abs(sum-exact)<1e-6);
  grams++;
}
console.log(JSON.stringify({exactWickProjectionCases:projection,signedTailCases:pairs,patchGramComparisons:grams}));
