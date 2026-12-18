let checks=0;const ck=x=>{if(!x)throw Error("fixture "+checks);checks++};
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const f=(a,b=1n)=>{const h=gcd(a,b); return [a/h,b/h]};
const add=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]);const eq=(x,a,b)=>x[0]*b===a*x[1];
const e=f(5n,1872n);ck(eq(add(f(1n,1152n),f(3n,1664n)),5n,1872n));
ck(eq(mul(e,f(384n)),40n,39n));
const mixed=x=>add(f(1n,13824n),mul(f(-4n,144n),x));
ck(eq(mixed(e),-1n,539136n));ck(eq(mixed(f(1n,384n)),0n,1n));
const single=add(f(1n,27648n),f(-1n,73728n));
ck(eq(single,5n,221184n));ck(eq(add(single,mul(f(6n),mixed(e))),11n,958464n));
for(const L of [5,6,7]){
 const index=(x,y,z)=>((x%L+L)%L)+L*((y%L+L)%L+L*((z%L+L)%L));
 const coords=[];for(let i=0;i<L**3;i++)coords.push([i%L,Math.floor(i/L)%L,Math.floor(i/L**2)]);
 const step=(p,k)=>p.map((x,i)=>(x+ +(k===i))%L);
 const ekey=(p,k)=>3*index(...p)+k;
 const faces=coords.flatMap(p=>[[0,1],[0,2],[1,2]].map(([i,j])=>[ekey(p,i),ekey(p,j),ekey(step(p,i),j),ekey(step(p,j),i)]));
 for(const [i,p] of faces.entries()){
  let neigh=0;for(const [j,q] of faces.entries())if(i!==j){const share=p.filter(k=>q.includes(k)).length;ck(share<=1);neigh+=+(share===1);}
  ck(neigh===12);
 }
}
console.log(checks+" exact coefficient and lattice checks passed");
