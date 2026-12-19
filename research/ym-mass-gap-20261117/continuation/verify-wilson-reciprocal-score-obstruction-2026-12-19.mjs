// Isolated JS arithmetic; no Wilson simulation or external dependencies.
let checks=0; const check=(ok,label)=>{++checks;if(!ok)throw Error(label);};
const coeff=[3,-6,1,3,-1],mult=[1,2,3,4,6];
const W=(n,d)=>coeff.reduce((s,c,i)=>s+c*Math.max(0,n*mult[i]-d),0);
for(let n=1;n<=100;n++){
  let signed=0,abs=0;
  for(let d=0;d<=6*n+1;d++){
    const expect=d<=n?0:d<=2*n?3*(d-n):d<=3*n?3*(3*n-d):
      d<=4*n?2*(3*n-d):d<=6*n?d-6*n:0;
    const w=W(n,d);
    check(w===expect,"piecewise lag");signed+=w;abs+=Math.abs(w);
  }
  check(signed===0 && abs===6*n*n,"exact lag mass");
}
const N=14,n=2;
let Z=0n, A=Array(5).fill(0n), B=Array.from({length:5},()=>Array(5).fill(0n)),
    FS=Array(N).fill(0n), SF=FS.slice(), SS=FS.slice();
const pars=[0,1,-2,1,1];
for(let word=0;word<2**N;word++){
  const x=Array.from({length:N},(_,i)=>word>>i&1?1:-1);
  let p=1n;const f=[],s=[];
  for(let i=0;i<N;i++){
    const a=x[(i+N-1)%N],b=x[i],c=x[(i+1)%N];
    p*=BigInt((b===1?2:1)*(b===c?2:1));
    f.push(b*c+2*b);
    s.push(b*(b===1?1:2)*(a===-b?2:1)*(-b===c?2:1));
  }
  Z+=p;
  for(let d=0;d<N;d++){
    FS[d]+=p*BigInt(f[0]*s[d]);
    SF[d]+=p*BigInt(s[0]*f[d]);
    SS[d]+=p*BigInt(s[0]*s[d]);
  }
  for(let k=0;k<pars.length;k++){
    let total=0;
    for(let i=0;i<N;i++){
      const past=2+x[(i+N-3)%N],future=2+x[(i+3)%N];
      total+=f[i]+pars[k]*s[i]*(k===3?past:k===4?past*future:1);
      for(let j=0;j<mult.length;j++)if(i+1===mult[j]*n)
        B[k][j]+=p*BigInt(total*total);
    }
    const past=2+x[N-3],future=2+x[3];
    A[k]+=p*BigInt(f[0]+pars[k]*s[0]*(k===3?past:k===4?past*future:1));
  }
}
check(Z>0n && A.every(a=>a===A[0]),"one point unchanged");
for(let d=2;d<N-1;d++)check(FS[d]===0n && SF[d]===0n && SS[d]===0n,"vanishing separated interactions");
check(SS[0]>0n && FS[0]!==0n,"not a vacuous score");
const Ds=B.map((row,k)=>coeff.reduce((total,c,i)=>{
  const j=BigInt(mult[i]*n);
  return total+BigInt(c)*(Z*row[i]-j*j*A[k]*A[k]);
},0n));
check(Ds.slice(0,4).every(d=>d===Ds[0]) && Ds[0]!==0n,"literal nonzero block contrast unchanged under local/causal scores");
check(Ds[4]!==Ds[0],"reciprocal dependence can change the block response");
const result={checks,N,n,Z:String(Z),numerator:String(Ds[0]),reciprocalNumerator:String(Ds[4]),denominator:String(Z*Z)};
if(typeof console!=="undefined")console.log(JSON.stringify(result));
