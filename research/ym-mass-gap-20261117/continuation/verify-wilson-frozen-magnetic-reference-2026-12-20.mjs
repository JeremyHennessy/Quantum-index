// Exact rational replay of the first-order native midpoint calculation.
let n=0;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("denominator");const g=gcd(a,b);return[a/g,b/g]};
const add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), neg=a=>q(-a[0],a[1]), sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>q(a[0]*b[1],a[1]*b[0]), lt=(a,b)=>a[0]*b[1]<b[0]*a[1], eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], C=(x,s)=>{if(!x)throw Error(s);n++}, pow=(a,k)=>q(a[0]**BigInt(k),a[1]**BigInt(k));
const z=q(0),one=q(1),half=q(1,2), N=5;
const e=Array.from({length:N},(_,i)=>i===0?one:z);
const V=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>Math.abs(i-j)===1?half:z));
const mv=(M,v)=>M.map(r=>r.map((x,j)=>mul(x,v[j])).reduce(add,z));
const scal=(v,k)=>v.map(x=>mul(x,k)), plus=(a,b)=>a.map((x,i)=>add(x,b[i])), ddi=(d,v)=>d.map((x,i)=>mul(x,v[i]));
const same=(a,b)=>a.every((x,i)=>eq(x,b[i]));
for(let u=2;u<32;u++) for(let v=1;v<u;v++){
 const r=q(v,u), rv=pow(r,2), dr=q(v+2,u*17), beta=q(u+4,3);
 const K=Array.from({length:N},(_,j)=>pow(rv,j));
 const root=Array.from({length:N},(_,j)=>pow(r,j));
 const iroot=root.map(a=>div(one,a));
 const kp=K.map((_,i)=>i===0?z:mul(mul(q(i),pow(rv,i-1)),dr));
 const Ve=mv(V,e);
 const T1=plus(mv(V,ddi(K,e)),ddi(K,Ve)).map(x=>mul(half,x));
 const lam1=T1[0];C(eq(lam1,z),"vacuum derivative zero");
 const Om1=T1.map((x,i)=>i===0?z:div(x,sub(one,K[i])));
 C(same(plus(ddi(K,Om1),T1),Om1),"first order eigen equation");
 const wpsi=plus(Om1,scal(Ve,half));
 const terms=plus(scal(ddi(iroot,ddi(kp,wpsi)),neg(beta)),scal(plus(ddi(iroot,mv(V,ddi(K,e))),ddi(root,Ve)),neg(half)));
 const expect=neg(div(add(mul(half,add(one,rv)),div(mul(beta,dr),sub(one,rv))),r));
 C(same(terms,scal(Ve,expect)),"electric-frame midpoint");
 const diff=plus(ddi(kp,Om1),scal(ddi(kp,Ve),half));
 const raw=plus(scal(diff,neg(beta)),scal(T1,neg(one)));
 C(same(ddi(iroot,raw),terms),"independent uncentered insertion");
 C(eq(terms[0],z)&&lt(terms[1],z),"centering and strictly nonzero flat coefficient");
}
for(let j=2;j<=40;j++){
 const d=q(1,2n**BigInt(j));
 for(const s of [q(1,16),q(7,32),q(63,64),q(1)]) {
  const u=mul(d,s),dens2=mul(u,sub(q(2),u));
  C(!lt(dens2,u)&&!lt(mul(q(2),u),dens2),"Haar cap square bounds");
 }
}
console.log(JSON.stringify({checks:n,firstOrderFixtures:465,haarScaleCount:39}));
