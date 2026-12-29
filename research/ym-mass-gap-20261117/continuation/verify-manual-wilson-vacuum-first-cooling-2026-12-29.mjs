// Finite exact checks for the Dec 29 manual vacuum-first cooling argument.
// No numerical Wilson spectrum and no assertion of continuum proof.
import assert from 'node:assert/strict';
let checks=0;
const ok=(x)=>{assert.ok(x);checks++};
const eq=(a,b)=>{assert.equal(a,b);checks++};
const abs=x=>x<0n?-x:x;
// Taylor degree four: 24 exp(3) > 24*16; then heat-series majorant.
eq(24n+72n+108n+108n+81n,393n);
ok(393n>384n);
for(let n=1n;n<=128n;n++){
  ok((n+1n)**2n<=4n**n);
  ok(n*(n+2n)>=3n*n);
  const v=4n**n;
  let geometricNumerator=0n;
  for(let k=1n;k<=n;k++)geometricNumerator+=4n**(n-k);
  eq(3n*geometricNumerator,v-1n);
}
for(let N=1n;N<=36n;N++)eq((2n**N)*(2n**N),4n**N);
// Exact reversible Markov decomposition, ν_i proportional to positive integer m_i.
// P_{ij}=(r Π)_ij+(1-r) Q_ij, Q a reversible lazy resampling operator.
for(let s=2n;s<=9n;s++)for(let h=1n;h<s;h++){
 const m=[1n,2n,3n,4n], total=10n, rowDen=s*total;
 for(let i=0;i<m.length;i++){
   let row=0n;
   for(let j=0;j<m.length;j++){
     const p=h*m[j]+(s-h)*total*BigInt(i===j);
     ok(p>=h*m[j]);
     const pji=h*m[i]+(s-h)*total*BigInt(i===j);
     eq(m[i]*p,m[j]*pji);
     const q=p-h*m[j];
     ok(q>=0n); row+=p;
   }
   eq(row,rowDen);
 }
 // weighted-zero vector: P f=(1-r) f
 const f=[2n,-1n,0n,0n];
 eq(f.reduce((v,x,i)=>v+m[i]*x,0n),0n);
 for(let i=0;i<m.length;i++){
   const pf=f.reduce((v,x,j)=>v+(h*m[j]+(s-h)*total*BigInt(i===j))*x,0n);
   eq(pf,(s-h)*total*f[i]);
 }
}
// Exact rational thermal probabilities on integer energy levels, degeneracies included.
// p_i=q^E_i/Z with a common integer denominator. R is Hermitian real;
// use sum |q_i| times actual row-squared norms (no claimed norm of R).
for(let seed=1n;seed<=48n;seed++){
 const E=[0n,1n,1n,2n+seed%3n,5n+seed%4n];
 const R=E.map((_,i)=>E.map((_,j)=>((BigInt(i+j+1)*seed+BigInt(i*j+3))%13n)-6n));
 const maxE=E[E.length-1];
 for(let den=2n;den<=7n;den++){
  const num=den-1n;
  const w=E.map(e=>num**e*den**(maxE-e));
  const Z=w.reduce((a,b)=>a+b,0n);
  const q=w.map((x,i)=>i===0?x-Z:x);
  eq(q.reduce((a,b)=>a+b,0n),0n);
  eq(q.reduce((a,b)=>a+abs(b),0n),2n*(Z-w[0]));
  let fullTV=0n; const grouped=new Map();
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
   eq(R[i][j],R[j][i]);
   // exact original signed rest matrix entry S=2V-H, H diagonal in this basis.
   const Sij=R[i][j]-BigInt(i===j)*E[i];
   eq(Sij,R[i][j]);
   if(E[i]===E[j])continue;
   const ω=E[j]-E[i], delta=(q[i]-q[j])*R[i][j]**2n;
   fullTV+=abs(delta);
   grouped.set(ω,(grouped.get(ω)??0n)+delta);
  }
  const weightedRow=q.reduce((v,x,i)=>v+abs(x)*R[i].reduce((a,b)=>a+b*b,0n),0n);
  const maxRow=R.reduce((a,row)=>{const b=row.reduce((c,d)=>c+d*d,0n);return a>b?a:b},0n);
  const groupedTV=[...grouped.values()].reduce((a,b)=>a+abs(b),0n);
  ok(groupedTV<=fullTV);ok(fullTV<=weightedRow);ok(weightedRow<=maxRow*2n*(Z-w[0]));
  // An inverse fifth with integer cutoff; multiply by a common positive denominator.
  for(let cutoff=1n;cutoff<=maxE;cutoff++){
    const kept=[...grouped].filter(([ω])=>ω>=cutoff);
    const common=kept.reduce((p,[ω])=>p*ω**5n,1n);
    const result=kept.reduce((sum,[ω,m])=>sum+m*(common/(ω**5n)),0n);
    ok(abs(result)*cutoff**5n<=weightedRow*common);
  }
 }
}
// A genuine finite Gibbs near-tie at energies 0,1,1+1/d and period
// B=d log(d/(d-1)). q=(d-1)/d, probabilities proportional to 1,q^d,q^(d+1).
// Positive line weight q^d(1-q)/Z, inverse fifth d^4 q^d/Z.
for(let d=2n;d<=128n;d++){
 const den=d**(d+1n), w1=(d-1n)**d*d, w2=(d-1n)**(d+1n), Z=den+w1+w2;
 ok(w1>w2);eq((w1-w2)*d,w1);
 // q^d >= 1/4 by monotonicity, not assumed: integer check on sample.
 ok(4n*w1>=den);ok(Z<=3n*den);
 // inverse-fifth contribution >= d^4/12 on this sample, even with vacuum gap 1.
 ok(12n*(w1-w2)*d**5n>=Z*d**4n);
}
console.log(`PASS: ${checks.toLocaleString('en-US')} exact structural assertions (finite checks only)`);
