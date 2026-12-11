import assert from "node:assert/strict";

export function verify(assert) {
  const pop = x => { let k=0; for (;x;x&=x-1) k++; return k; };
  const pairs = [], triples = [];
  for (let x=1;x<64;x++) {
    if (pop(x)===2) pairs.push(x);
    if (pop(x)===3 && (x&1)) triples.push(x);
  }
  const cuts=[...pairs,...triples];
  const edge=(a,b)=>{
    if (pop(a)===2&&pop(b)===2) return pop(a&b)===1;
    if (pop(a)===3&&pop(b)===3) return a!==b;
    if(pop(a)===3) [a,b]=[b,a];
    return pop(a&b)===1;
  };
  const count=[1,0,0,0,0];
  function grow(g,i) {
    if (g.length===4) throw Error("four compatible large cuts");
    for(let a=i;a<cuts.length;a++) if(g.every(b=>!edge(cuts[a],b))) {
      count[g.length+1]++;
      grow([...g,cuts[a]],a+1);
    }
  }
  grow([],0);
  assert.equal(count[3],105); // 15 perfect matchings + 10*3*3 internal choices
  const mc=pairs.flatMap((a,i)=>pairs.slice(i+1).flatMap((b,j)=>
     pairs.slice(i+j+2).filter(c=>!(a&b)&&!(a&c)&&!(b&c)).map(c=>[a,b,c])));
  assert.equal(mc.length,15);
  for(const a of mc) assert.equal(triples.filter(b=>a.every(c=>edge(b,c))).length,4);
  for(const a of triples) assert.equal(mc.filter(b=>b.every(c=>edge(a,c))).length,6);
  let envelopeCases=0;
  for (const n of [1007n,10007n,100003n,10000007n]) {
    const cut=cuts.map(b=>mc[0].includes(b)?n/1000n:2n);
    cuts.forEach((a,i)=>cuts.slice(i+1).forEach((b,k)=>{
      const j=i+1+k;
      if (edge(a,b)) {
        // exact 100*u<1, squared, with no floating-point rounding.
        assert(625n*(cut[i]+2n)**2n*(cut[j]+2n)**2n<(n+1n-cut[i])*(n+1n-cut[j]));
      } else if(pop(a)!==pop(b)) assert(cut[i]+cut[j]<n);
      envelopeCases++;
    }));
  }
  const fac=(m)=>{let p=1n;for(let j=2n;j<=m;j++)p*=j;return p;};
  let factCases=0;
  // Independently check each series coefficient against the factorial expression.
  for(let n=1n;n<=14n;n++) for(let i=0n;i<=n;i++) for(let j=0n;j<=n;j++) {
    let num=1n,den=1n;
    for(let k=0n;k<=i&&k<=j;k++){
      if(k) {
        const v=k-1n;
        num*=(i-v)*(i+v+1n)*(j-v)*(j+v+1n);
        den*=(n+1n-k)*(n+1n+k)*k*k;
      }
      const a=fac(i+k)*fac(j+k)*fac(n-k)*fac(n+1n);
      const b=fac(i-k)*fac(j-k)*fac(n)*fac(n+1n+k)*fac(k)**2n;
      assert.equal(num*b,den*a);
      factCases++;
    }
  }
  const racah=(n,i,j)=>{
    const d=n+1;let s=1,a=1;
    for(let k=1;k<=Math.min(i,j);k++){
      const v=k-1;
      a*=-(i-v)*(i+v+1)*(j-v)*(j+v+1)/((d-k)*(d+k)*k*k);
      s+=a;
    }
    return s;
  };
  const bessel=x=>{let s=1,a=1;for(let k=1;k<=36;k++){a*=-((x/2)**2)/(k*k);s+=a;}return s;};
  const legendre=(n,x)=>{if(!n)return 1;if(n===1)return x;let a=1,b=x;for(let i=2;i<=n;i++)[a,b]=[b,((2*i-1)*x*b-(i-1)*a)/i];return b;};
  const sample=(q,r,fn)=>{let max=0;for(let i=0;i<=20;i++)for(let j=0;j<=20;j++)max=Math.max(max,Math.abs(fn(Math.floor(q*i/20),Math.floor(r*j/20))));return max;};
  const limits=[];
  for(const p of [0.22,0.37,0.63,0.78]) {
    const errs=[];
    for(const n of [4095,65535,1048575]) {
      const d=n+1,q=Math.floor(d**p),r=Math.round(1.2*d/(q+1))-1;
      errs.push(sample(q,r,(i,j)=>racah(n,i,j)-bessel(2*(i+.5)*(j+.5)/d)));
      const smallq=Math.floor(d**(p/2)),smallr=Math.floor(d**((1-p)/2));
      const lam=(smallq+1)*(smallr+1)/d;
      assert(sample(smallq,smallr,(i,j)=>racah(n,i,j)-1)<2*lam**2);
    }
    assert(errs[2]<errs[0] && errs[2]<0.003);
    limits.push(errs);
  }
  for(const n of [511,8191,131071]) {
    const d=n+1,r=Math.floor(.37*d);
    assert(sample(4,r,(i,j)=>racah(n,i,j)-legendre(i,1-2*(j/d)**2))<20/d);
    let mass=0; for(let j=0;j<=r;j++) mass+=(2*j+1)*racah(n,0,j)**2/(d*d);
    assert(Math.abs(Math.sqrt(mass)-(r+1)/d)<1e-12);
  }
  return {compatibleSubsets:count,envelopeCases,exactFactorialIdentities:factCases,rectangularErrors:limits};
}
console.log(JSON.stringify(verify(assert),null,2));
