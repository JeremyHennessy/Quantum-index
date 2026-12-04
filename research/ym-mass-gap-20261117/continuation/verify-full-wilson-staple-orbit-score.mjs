// Exact finite arithmetic checks. Neither a Wilson simulation nor a sampling run.
import assert from "node:assert/strict";
let checks=0;
for(let d=2;d<=60;d++){
  // Unit complex numbers embedded in SU(2), with Q denominator 1+d².
  const D=BigInt(1+d*d), c=BigInt(d*d-1), s=BigInt(2*d);
  assert.equal(c*c+s*s,D*D);checks++;
  const A=[c,s], B=[c,-s], I=[D,0n];
  for(const targets of [[A,B,I,I],[I,A,B,I],[I,I,A,B],[B,I,I,A]]) {
    assert.equal(targets.reduce((r,x)=>r+x[0],0n),2n*(D+c));
    assert.equal(targets.reduce((r,x)=>r+x[1],0n),0n);checks+=2;
  }
  assert(0n<c && c<D);checks++;
}
for(let mask=0;mask<128;mask++){
  // Conditional orbit probabilities p_i=A_i/(A_i+B_i) represented by integer weights.
  const [A,B,w,f,g]=[[],[],[],[],[]];
  for(let i=0;i<5;i++){
    A.push(BigInt(1+((i+3)*(i+mask+1))%13));B.push(BigInt(1+((i+1)*(3*mask+1))%17));
    w.push(BigInt((3*mask+2*i)%9-4));f.push(BigInt((mask+2*i)%11-5));g.push(BigInt((2*mask+5*i)%11-5));
  }
  const D=A.reduce((r,x,i)=>r*(x+B[i]),1n);
  let m=0n, m2=0n, mass=0n;
  for(let j=0;j<32;j++){
    let p=1n,y=0n;
    for(let i=0;i<5;i++){const b=(j>>i)&1;p*=b?A[i]:B[i];y+=w[i]*(b?f[i]:g[i]);}
    mass+=p;m+=p*y;m2+=p*y*y;
  }
  assert.equal(mass,D);checks++;
  const vari=A.reduce((r,x,i)=>r+x*B[i]*(w[i]*(f[i]-g[i]))**2n*(D/(x+B[i]))**2n,0n);
  assert.equal(m2*D-m*m,vari);checks++;
  const h=A.reduce((r,x,i)=>r+w[i]*(x*f[i]+B[i]*g[i])*(D/(x+B[i])),0n);
  assert.equal(m,h);checks++;
  const remote=13n*BigInt(mask)-355n;
  assert.equal(remote*(m-h),0n);checks++;
}
console.log(checks+" exact checks");
