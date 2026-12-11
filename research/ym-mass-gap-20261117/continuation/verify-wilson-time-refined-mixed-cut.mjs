// Exact algebra controls; these are not a simulation of the native Wilson lattice.
function run(){
 const abs=x=>x<0n?-x:x;
 function gcd(x,y){while(y)[x,y]=[y,x%y];return abs(x)}
 const f=(n,d=1n)=>{if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]};
 const add=([a,b],[c,d])=>f(a*d+c*b,b*d), neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>f(a*c,b*d), div=([a,b],[c,d])=>f(a*d,b*c);
 const S=a=>a.reduce(add,f(0n)), square=a=>mul(a,a), val=i=>f(BigInt(i)), prod=a=>a.reduce(mul,f(1n)), eq=(a,b,why)=>{if(a[0]!==b[0]||a[1]!==b[1])throw Error(why+": "+a+" != "+b)}, le=(a,b,why)=>{if(a[0]*b[1]>b[0]*a[1])throw Error(why+": "+a+" > "+b)}, I=[0,1];
 const ar=(n)=>Array.from({length:n},(_,i)=>i);
 const counts={haar:0,spreadScore:0,kernelMix:0,mixedDerivative:0,originalPeriod:0};
 function moment(p){if(p.some(x=>x%2))return f(0n);let n=1n,d=1n;
  for(const x of p)for(let j=1;j<x;j+=2)n*=BigInt(j);
  for(let j=0;j<p.reduce((a,b)=>a+b,0)/2;j++) d*=BigInt(4+2*j);
  return f(n,d)}
 for(let p=0;p<121;p++){
  eq(moment([p+2,0,0,0]),mul(val(p+1),moment([p,2,0,0])),"Haar score coefficient");
  eq(moment([p,1,0,0]),f(0n),"Haar score is centered");counts.haar+=2;
 }
 for(let m=1;m<=8;m++)for(let strength=1;strength<=7;strength++){
  let z=f(0n), w=f(0n), total=0;
  // A two-sided rational surrogate for a centered kinetic increment, with
  // different magnitudes across links, tests the order of the split score.
  function walk(j,x){if(j===m){z=add(z,x);w=add(w,square(x));total++;return;}
    const v=f(BigInt(strength+(j%3)),BigInt(m));walk(j+1,add(x,v));walk(j+1,sub(x,v));}
  walk(0,f(0n));
  eq(z,f(0n),"split all-sign centered sum");
  eq(div(w,val(total)),S(ar(m).map(j=>square(f(BigInt(strength+(j%3)),BigInt(m))))),"split score variance sums link-by-link");
  counts.spreadScore+=2;
 }
 for(const p of [f(1n,2n),f(1n,3n),f(1n,4n),f(2n,5n),f(4n,7n)]){
  const pi=[p,sub(f(1n),p)], g=[pi[1],neg(p)], g2=S(I.map(i=>mul(pi[i],square(g[i]))));
  const Q=t=>I.map(i=>I.map(j=>add(f(1n),mul(t,mul(g[i],g[j])))));
  const compose=(A,B)=>I.map(i=>I.map(j=>S(I.map(k=>prod([A[i][k],B[k][j],pi[k]])))));
  const row=a=>S(I.map(i=>mul(pi[i],a[i])));
  for(const t of [f(1n,3n),f(1n,2n),f(2n,3n),f(-1n,3n)]){
   const e=f(1n,2n);let q=Q(t), r=t;
   for(let k=1;k<=12;k++){
    const formula=Q(r);
    for(const i of I){
     eq(row(q[i]),f(1n),"strict Markov normalizer");
     for(const j of I){
      eq(q[i][j],formula[i][j],"direct power and centered spectrum");
      const residual=sub(q[i][j],f(1n));
      const absResidual=residual[0]<0n?neg(residual):residual;
      le(absResidual,f(1n,2n**BigInt(k-1)),"minorization contraction");
      counts.kernelMix+=2;
     }
    }
    const boundaryDerivative=g.map(v=>mul(v,f(3n,7n))), oppositeDerivative=g.map(v=>mul(v,f(-5n,11n)));
    eq(row(boundaryDerivative),f(0n),"outer derivative centered");
    eq(row(oppositeDerivative),f(0n),"opposing derivative centered");
    const two=kernel=>S(I.flatMap(i=>I.map(j=>prod([pi[i],pi[j],boundaryDerivative[i],oppositeDerivative[j],kernel[i][j]]))));
    eq(two(q),two(q.map(l=>l.map(v=>sub(v,f(1n))))),"mixed derivative removes stationary term");
    eq(two(q),prod([r,row(I.map(j=>mul(g[j],boundaryDerivative[j]))),row(I.map(j=>mul(g[j],oppositeDerivative[j])))]),"mixed derivative remains signed");
    counts.mixedDerivative+=4;
    const qOther=compose(q,Q(t)), vals=[];
    const inside=Q(f(2n,9n));
    for(const x0 of I)for(const x1 of I)for(const y0 of I)for(const y1 of I){
      const xa=mul(prod([pi[x0],pi[x1]]),inside[x0][x1]);
      const ya=mul(prod([pi[y0],pi[y1]]),inside[y0][y1]);
      vals.push({F:prod([g[x0],g[x1]]),G:prod([g[y0],g[y1]]),
      direct:prod([pi[x0],inside[x0][x1],pi[x1],q[x1][y0],pi[y0],inside[y0][y1],pi[y1],qOther[y1][x0]]),
      product:prod([xa,ya,q[x1][y0],qOther[y1][x0]])});
    }
    const Zr=S(vals.map(v=>v.direct)), Zp=S(vals.map(v=>v.product));
    eq(Zr,Zp,"same original cylinder normalizer");
    for(const p of vals)eq(div(p.direct,Zr),div(p.product,Zp),"no independent-cycle substitution");
    const ef=S(vals.map(v=>mul(div(v.direct,Zr),v.F)));
    const eg=S(vals.map(v=>mul(div(v.direct,Zr),v.G)));
    eq(sub(S(vals.map(v=>prod([div(v.direct,Zr),v.F,v.G]))),mul(ef,eg)),
       S(vals.map(v=>prod([div(v.product,Zp),sub(v.F,ef),sub(v.G,eg)]))),"original covariance centered with actual marginals");
    counts.originalPeriod+=18;
    q=compose(q,Q(t));r=prod([r,t,g2]);
   }
  }
 }
 return counts;
}
console.log(JSON.stringify(run()));
