// Exact spectator Gibbs sums and original-period factorization around a positive Bohr shell.
const G=(a,b)=>b===0n?(a<0n?-a:a):G(b,a%b);
const Q=(a,b=1n)=>{const d=G(a,b);return[a/d,b/d];};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const le=(a,b)=>a[0]*b[1]<=b[0]*a[1], eq=(a,b)=>le(a,b)&&le(b,a), ok=(x,m)=>{if(!x)throw Error(m);}, z=Q(0n);
const sum=a=>a.reduce(add,z), pow=(a,p)=>Q(a[0]**BigInt(p),a[1]**BigInt(p));
let prefixes=0,factor=0,anchors=0;
for(let L=2;L<=11;L++){
 const count=x=>x.toString(2).replace(/0/g,"").length;
 const E=x=>3*count(x)-count(x&(x>>1));
 const W=x=>Q(1n,2n**BigInt(E(x)));
 const all=Array.from({length:1<<L},(_,i)=>i);
 for(let j=0;j<L;j++)for(let p=0;p<(1<<j);p++){
  const ms=all.filter(i=>(i&((1<<j)-1))===p), w=sum(ms.map(W)), occ=sum(ms.filter(i=>(i>>j)&1).map(W));
  ok(le(Q(1n,9n),div(occ,w)),"prefix logistic bound");prefixes++;
 }
 for(let R=0;R<3*L;R+=2)for(const period of [4,8,10]){
  const g=Math.floor(period/4),h=period/2-g;
  const t0=Q(1n),t1=Q(1n,2n),t2=Q(BigInt(12*L-1),BigInt(24*L)); // t2/t1 approaches one from below, strictly positive frequency
  const Za=sum([pow(t0,period),pow(t1,period),pow(t2,period)]), Zs=sum(all.map(i=>pow(W(i),period)));
  const local=mul(pow(t2,2*g),pow(t1,2*h)), wt=all.filter(i=>E(i)>=R).map(i=>pow(W(i),period));
  const viaTrace=div(sum(wt.map(w=>mul(w,local))),mul(Za,Zs));
  ok(eq(viaTrace,mul(div(local,Za),div(sum(wt),Zs))),"original period factorization");factor++;
  ok(le(Q(1n,4n**BigInt(period)),div(local,Za))&&le(Q(2n,5n),div(t2,t0)),"bounded positive shell and anchor");anchors++;
 }
}
console.log(JSON.stringify({prefixes,factor,anchors}));

