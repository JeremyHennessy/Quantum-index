// Exact rational checks: transfer identity, thermal reverse orientation, degeneracies, band enclosure and constants. Not Wilson ensemble sampling.
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>F(a[0]**BigInt(k),a[1]**BigInt(k)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
 const sum=xs=>xs.reduce(add,F(0));
 let checks=0;const check=x=>{if(!x)throw Error("failed assertion "+checks);checks++};
 const R=[F(1,20),F(1,4),F(1,2),F(2,3),F(3,4),F(9,10),F(31,32),F(99,100),F(999,1000),F(1)];
 for(const d of [4,6,8,12,16,24,32,48,64])for(const extra of [0,1,4,17,80])for(const q of R){
  const N=4*d+extra,u=d/2;
  const k=t=>add(pow(q,t-2),pow(q,N-t-2));
  const D=sub(k(d),k(2*d));
  check(eq(D,mul(sub(F(1),pow(q,d)),sub(pow(q,d-2),pow(q,N-2*d-2)))));
  check(le(F(0),D)&&le(D,F(1)));
  check(le(D,mul(sub(F(1),pow(q,d)),k(d))));
  check(le(D,mul(pow(q,d-u),k(u))));
  if(le(F(7,8),pow(q,d)))check(le(D,mul(F(1,8),k(d))));
  if(le(pow(q,u),F(1,2n**24n)))check(le(D,mul(F(1,2n**24n),k(u))));
  if(le(F(1,2n**48n),pow(q,d))&&le(pow(q,d),F(7,8)))check(le(F(1,2n**48n),k(d)));
 }
 const lam=[F(1),F(3,4),F(3,4),F(1,2),F(1,4)];
 for(let seed=0;seed<16;seed++)for(const d of [4,8,16])for(const extra of [0,3,17]){
  const N=4*d+extra,Z=sum(lam.map(x=>pow(x,N))),len=lam.length;
  const B=(i,j)=>F(((Math.min(i,j)+1)*(Math.max(i,j)+3)*(seed+1)%19)-9,7);
  const C=t=>div(sum(lam.flatMap((x,i)=>lam.map((y,j)=>mul(mul(pow(x,t-2),pow(y,N-t-2)),pow(B(i,j),2))))),Z);
  const pairs=[];
  for(let i=0;i<len;i++)for(let j=i+1;j<len;j++)if(!eq(lam[i],lam[j])){
    const q=div(lam[j],lam[i]),w=div(mul(pow(lam[i],N-4),pow(B(i,j),2)),Z);
    pairs.push({q,w});
  }
  const diag=div(sum(lam.flatMap((x,i)=>lam.map((y,j)=>eq(x,y)?mul(pow(x,N-4),pow(B(i,j),2)):F(0)))),Z);
  for(const t of [d/2,d,2*d]){
    const spectral=add(diag,sum(pairs.map(({q,w})=>mul(w,add(pow(q,t-2),pow(q,N-t-2))))));
    check(eq(C(t),spectral));
  }
  const D=sub(C(d),C(2*d));
  const band=sum(pairs.filter(({q})=>le(F(1,2n**48n),pow(q,d))&&le(pow(q,d),F(7,8))).map(({w})=>w));
  const lower=sub(sub(D,mul(F(1,8),C(d))),mul(F(1,2n**24n),C(d/2)));
  check(le(lower,band));
  check(le(band,mul(F(2n**48n),C(d))));
 }
 for(const p of [8,16]){
   check(le(F(1,2),sub(sub(F(3,4),F(5,32)),F(5n*2n**BigInt(p),4n*2n**24n))));
 }
 check(eq(mul(F(6*3*2),F(25)),F(900)));
 check(eq(F(6*8*3*5),F(720)));
 return checks;
}
console.log(JSON.stringify({checks:verify()}));
