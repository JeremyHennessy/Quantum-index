// Independent arithmetic and Fourier checks for the scalar diagonal comparator.
const assert=q=>{if(!q)throw Error("identity failed")};
const pipes=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const mul=(A,B)=>A.map(a=>pipes(B[0].length,j=>a.reduce((s,v,i)=>s+v*B[i][j],0n)));
const t=A=>pipes(A[0].length,i=>A.map(a=>a[i]));
const diag=(x)=>x.map((a,i)=>x.map((_,j)=>i===j?a:0n));
const tr=(A)=>A.reduce((s,v,i)=>s+v[i],0n);
let recurrence=0,electricContact=0,constantJets=0,wickOrientations=0,badInvariant=0;
// With r=P/Q in (0,1), s=(1-r)^2/r, the recurrence multiplied
// through by PQ is (P^2+Q^2) G_n-PQ(G_{n-1}+G_{n+1})=0 at n != 0.
for(let u=2;u<40;u++)for(let v=1;v<u;v++) {
    const Q=BigInt(u),P=BigInt(v), S=(Q-P)**2n;
    for(let n=1;n<=9;n++) {
        const at=j=>P**BigInt(Math.abs(j))*Q**BigInt(10-Math.abs(j));
        const A=at(n),B=at(n-1),C=at(n+1);
        assert((P*P+Q*Q)*A===P*Q*(B+C));recurrence++;
        assert(P*Q*(2n*A-B-C)===-S*A);electricContact++;
    }
    // Origin has 2 sinh(omega) = (1/r-r), not the zero-away recurrence.
    const contact=(P*P+Q*Q)*Q-2n*P*Q*P;
    assert(contact===Q*(Q*Q-P*P));electricContact++;
}
const J=diag([-1n,-1n,-1n,1n,1n,1n]);
for(let seed=0;seed<256;seed++){
  const m=12+seed%9;
  const o=pipes(m,i=>i<6?i:(i*7+seed*5)%6);
  const s=pipes(m,i=>i<6?1n:(i*13+seed*7)%2?1n:-1n);
  const E=pipes(m,i=>pipes(6,j=>o[i]===j?s[i]:0n));
  const d=BigInt(1+seed%7);
  const A=pipes(m,i=>pipes(m,j=>i===j&&i<6?d:0n));
  // Signed high-pass rank-two updates with exact zero constant compression.
  for(let k=6;k<m;k++){
    const z=pipes(m,i=>i===k?1n:i===o[k]?-s[k]:0n);
    const r=pipes(m,i=>BigInt(((seed+31)*(i+3)*(k+5))%43-21));
    for(let i=0;i<m;i++)for(let j=0;j<m;j++)A[i][j]+=z[i]*r[j]+r[i]*z[j];
  }
  const Q=mul(mul(t(E),A),E);
  assert(Q.every((r,i)=>r.every((a,j)=>a===(i===j?d:0n))));constantJets+=36;
  const K=mul(mul(E,J),t(E));
  const viaTrace=2n*3n*tr(mul(mul(mul(A,K),A),t(K)));
  let viaContractions=0n;
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<m;k++)for(let l=0;l<m;l++)
    viaContractions+=A[i][j]*A[k][l]*(K[i][k]*K[j][l]+K[i][l]*K[j][k]);
  assert(3n*viaContractions===viaTrace&&viaTrace===36n*d*d);wickOrientations++;
}
const notScalar=pipes(6,i=>pipes(6,j=>i+j===3&&Math.min(i,j)===0?1n:0n));
assert(tr(mul(mul(mul(notScalar,J),notScalar),J))===-2n);badInvariant++;
function kernel(n, panels, Qmax){
  let sum=0;
  const step=Qmax/panels;
  const ls=pipes(panels,i=>4*Math.sin((i+.5)*step/(2*n))**2);
  for(const x of ls)for(const y of ls)for(const z of ls){
    const p=x+y+z;
    sum+=n*(x+y)*Math.exp(-2*n*Math.asinh(Math.sqrt(p)/2))/Math.sqrt(p*(p+4));
  }
  return sum*step**3/Math.PI**3;
}
const numerical=[8,16,32,64,128].map(n=>({n,scaled:kernel(n,112,Math.min(Math.PI*n,28))}));
const target=1/Math.PI**2;
assert(Math.abs(numerical[3].scaled-target)<0.00015);
assert(Math.abs(numerical[4].scaled-target)<0.00004);
const independent64=kernel(64,144,32);
assert(Math.abs(numerical[3].scaled-independent64)<0.00004);
console.log(JSON.stringify({recurrence,electricContact,constantJets,wickOrientations,badInvariant,numerical,independent64,continuum:target}));
