// JS fixture: exact basis and algebra checks, not numerical evidence for the infinite-volume theorem.
let checks=0;
const ok=(x)=>{if(!x)throw Error("check "+checks);checks++;};
const bit=(a,i)=>(a>>i)&1;
const V=8, f=Array.from({length:V},(_,i)=>bit(i,0)?-1:1);
const source=(a)=>f.reduce((s,sign,i)=>s+sign*(1-2*bit(a,i)),0);
const bonds=(a)=>f.reduce((s,sign,i)=>s+[1,2,4].reduce((v,d)=>v+sign*f[i^d]*(1-2*bit(a,i))*(1-2*bit(a,i^d)),0),0);
const translate=(a)=>f.reduce((s,_,i)=>s+(bit(a,i^1)<<i),0);
for(let a=0;a<2**V;a++){
  ok(source(translate(a))===-source(a)); ok(bonds(translate(a))===bonds(a));
  ok(source(a^255)===-source(a)); ok(bonds(a^255)===bonds(a));
  for(let i=0;i<V;i++)ok(source(a^1<<i)-source(a)===-2*f[i]*(1-2*bit(a,i)));
}
for(let n=8;n<=4096;n*=2){
  const h=n**-2, eps=1/n;
  ok(4*h*h*n/(eps*eps)===4/n);
  for(let r=0;r<=n;r++)for(let q=(r+1)%2;q<=Math.min(n,11);q+=2)ok(Math.abs((n-2*r)-(n-2*q))>=2);
}
for(let B of [0.5,1,2,5]){
  for(let i=1;i<64;i++){
    const w=i/(64*B);
    ok(Math.tanh(B*w/2)/w>=B/4); ok(Math.tanh(B*w/2)/w<=B/2);
    for(let s of [0,B/8,B/4]){
      const m=Math.exp(-s*w)*Math.expm1(-(B/2-s)*w)**2;
      ok(m<=(B/2-s)**2*w*w*(1+1e-14));
    }
  }
}
console.log(checks+" checks passed");
