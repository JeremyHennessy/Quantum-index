// Exact rational Wick pairing checks. No Wilson ensemble sampling.
function fixture(){
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g]};
 const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 let checks=0;const check=x=>{if(!x)throw Error("failure at "+checks);checks++};
 const sum=xs=>xs.reduce(add,Q(0));
 function pairMoment(n,m,v,w,c){
   if(n<0||m<0)return Q(0);
   if(n===0&&m===0)return Q(1);
   if(n>0)return add(n>=2?mul(mul(Q(n-1),v),pairMoment(n-2,m,v,w,c)):Q(0),m>=1?mul(mul(Q(m),c),pairMoment(n-1,m-1,v,w,c)):Q(0));
   return m>=2?mul(mul(Q(m-1),w),pairMoment(0,m-2,v,w,c)):Q(0);
 }
 function choose(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
 function radial(d,n,m,v,w,c){
   let cache=new Map();
   function go(d,n,m){if(d===0)return Q(n===0&&m===0?1:0);const key=[d,n,m].join(",");if(cache.has(key))return cache.get(key);const terms=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)terms.push(mul(Q(choose(n,i)*choose(m,j)),mul(pairMoment(2*i,2*j,v,w,c),go(d-1,n-i,m-j))));let z=sum(terms);cache.set(key,z);return z}
   return go(d,n,m)
 }
 for(const d of [1,2,3,4,5])for(const v of [Q(1,6),Q(1,2),Q(1),Q(3,2)])for(const w of [Q(1,3),Q(1,2),Q(2)])for(const c of [Q(-1,7),Q(0),Q(1,9),Q(1,5)])for(const a of [Q(5,3),Q(10),mul(Q(2*(d+2)),v)])for(const b of [Q(5,3),Q(10)]){
    const M=(n,m)=>radial(d,n,m,v,w,c);
    const meanX=sub(M(2,0),mul(a,M(1,0))),meanY=sub(M(0,2),mul(b,M(0,1)));
    const raw=sum([M(2,2),neg(mul(a,M(1,2))),neg(mul(b,M(2,1))),mul(mul(a,b),M(1,1))]);
    const actual=sub(raw,mul(meanX,meanY));
    const expected=add(mul(mul(Q(2*d),pow(c,2)),mul(sub(mul(Q(2*(d+2)),v),a),sub(mul(Q(2*(d+2)),w),b))),mul(Q(8*d*(d+2)),pow(c,4)));
    check(eq(actual,expected));
 }
 const as=Q(10,3),at=Q(-5);const C=mul(Q(18),add(pow(as,2),pow(at,2)));
 check(eq(C,Q(650)));
 check(eq(sub(mul(Q(10),Q(1,2)),Q(5)),Q(0)));
 for(let m=1;m<=20;m++)check(eq(add(Q(-15,m*m),Q(30,m*m)),Q(15,m*m)));
 return checks;
}
console.log(JSON.stringify({checks:fixture()}));
