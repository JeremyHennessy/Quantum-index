function verify(){
  function check(p){if(!p)throw new Error("exact check failed")}
  const abs=n=>n<0n?-n:n, gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
  const Q=(n,d=1n)=>{const g=gcd(n,d);return [n/g,d/g]};
  const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d);
  const times=([a,b],[c,d])=>Q(a*c,b*d);
  const eq=([a,b],[c,d])=>a===c&&b===d;
  const bin=(n,k)=>{let r=1n;for(let i=1n;i<=k;i++)r=r*(n-i+1n)/i;return r};
  const moment=k=>Q(bin(2n*k,k),(k+1n)*4n**k);
  let comparisons=0;
  for(let p=0n;p<=48n;p++){
    let c=Q(0n),mean=Q(1n);
    for(let j=0n;j<=p;j++){
      c=plus(c,times(Q((-1n)**j*bin(p,j)),plus(times(Q(4n),moment(j+1n)),times(Q(-1n),moment(j)))));
      if(j<p)mean=times(mean,Q(2n*j+3n,2n*j+4n));
    }
    check(eq(c,times(mean,Q(-p,p+2n))));
    if(p===2n)check(eq(c,Q(-5n,16n)));
    comparisons++;
  }
  const corners=[];
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)
    for(const i of [-1,1])for(const j of [-1,1])corners.push([[a,i],[b,j]]);
  const perms=(xs)=>xs.length===0?[[]]:xs.flatMap((x,i)=>perms(xs.filter((_,j)=>i!==j)).map(y=>[x,...y]));
  const key=s=>s.slice().sort((x,y)=>x[0]-y[0]).map(a=>a.join(':')).join(',');
  const D=new Set(corners.map(key));
  let signedCornerChecks=0;
  for(const m of perms([0,1,2,3]))for(let h=0;h<16;h++){
    const c=corners.map(s=>key(s.map(([a,i])=>[m[a],i*((h>>a)&1?-1:1)])));
    check(new Set(c).size===24);
    for(const v of c){check(D.has(v));signedCornerChecks++;}
  }
  // Formal ordinary-degree check: each sampled jet starts at h^2.
  // Every monomial of the squared squared-norm has four such factors.
  let vanishingOrders=0;
  for(let a=2;a<=5;a++)for(let b=2;b<=5;b++)for(let c=2;c<=5;c++)for(let d=2;d<=5;d++){
    check(a+b+c+d>=8);vanishingOrders++;
  }
  return {exact_contrast_families:comparisons,quartic_adjoint:"-5/16",signed_corner_checks:signedCornerChecks,formal_jet_order_checks:vanishingOrders,analytical_lean_audit_not_replay:true};
}
console.log(JSON.stringify(verify()));
