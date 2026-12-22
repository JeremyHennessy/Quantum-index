let checks=0;const ok=x=>{if(!x)throw Error('at '+checks);checks++};
const q=(n,d=1n)=>d<0n?[-n,-d]:[n,d],add=([a,b],[c,d])=>q(a*d+b*c,b*d),mul=([a,b],[c,d])=>q(a*c,b*d),eq=([a,b],[c,d])=>a*d===c*b,gt=([a,b],[c,d])=>a*d>c*b,sub=(x,[a,b])=>add(x,q(-a,b));
for(let n=5n;n<=4000n;n++){
 const D=n+1n,j2=n;
 const a=q(3n,(D*D-1n)*(4n*D*D-1n)), b=q(1n,4n*(D*D-4n));
 let raw=q(0n);
 for(const s of [-1n,1n]){
  const alpha=n+1n+s, ds=D+s;
  const base=q(alpha*alpha,2n*D*ds);
  const sing=add(base,q(n*(n+2n),2n*D*ds));
  const highest=sub(base,q(n*n,2n*D*ds));
  const rawTrace=q((alpha+s*j2)*(alpha-s*j2)*2n,4n*D*ds);
  ok(eq(sing,q(1n)));ok(eq(highest,rawTrace));
  const k=t=>4n*t*(t+2n);
  ok(k(n+s)-k(n)===4n*(1n+2n*s*D));
  raw=add(raw,q(2n,D*ds*(k(n+s)-k(n))));
 }
 ok(eq(raw,q(-a[0],a[1])));
 const low=sub(mul(q(2n),b),mul(a,q(D*D-1n,2n)));
 ok(eq(low,q(D*D+11n,2n*(D*D-4n)*(4n*D*D-1n))));
 ok(gt(low,q(1n,8n*D*D)));
 for(const ell of [1n,2n,n-1n]){
   const lower=sub(mul(q(2n*(ell+1n)),b),mul(a,q(n*D)));
   ok(gt(lower,q(1n,4n*D*D)));
 }
}
console.log(checks+' exact root contraction, active-face energy and spectral-gap inequalities');
