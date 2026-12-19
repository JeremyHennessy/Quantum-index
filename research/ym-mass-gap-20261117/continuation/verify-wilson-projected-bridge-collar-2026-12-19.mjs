// Exact cubical relative filling and conditional-projection fixtures.
let checks=0;
const ok=x=>{if(!x)throw Error("check "+checks);checks++};
const k=(x,m)=>x.join(",")+";"+m;
const dec=s=>{const [x,m]=s.split(";");return [x.split(",").map(Number),Number(m)]};
const togg=(s,x)=>s.has(x)?s.delete(x):s.add(x);
function sum(...a){const s=new Set();for(const u of a)for(const x of u)togg(s,x);return s;}
function eq(a,b){return a.size===b.size&&[...a].every(x=>b.has(x))}
function bd(a){const s=new Set();for(const u of a){const [x,m]=dec(u);for(let i=0;i<4;i++)if(m&(1<<i)){
 const y=x.slice();y[i]++;togg(s,k(x,m^(1<<i)));togg(s,k(y,m^(1<<i)));}}return s;}
function h(a,i){const s=new Set();for(const u of a){const [x,m]=dec(u);if(m&(1<<i))continue;const y=x.slice();for(y[i]=0;y[i]<x[i];y[i]++)togg(s,k(y,m|(1<<i)));}return s}
function proj(a,i){const s=new Set();for(const u of a){const [x,m]=dec(u);if(m&(1<<i))continue;x[i]=0;togg(s,k(x,m));}return s}
const box=[];
for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++)for(let w=0;w<4;w++)for(let m=0;m<16;m++){
 const a=[x,y,z,w];if(a.some((v,i)=>v===3&&(m&(1<<i))))continue;
 box.push(k(a,m));
}
for(const u of box)for(let i=0;i<4;i++){
 const a=new Set([u]);ok(eq(sum(bd(h(a,i)),h(bd(a),i)),sum(a,proj(a,i))));
}
const cells=box.filter(u=>[7,11,13,14].includes(dec(u)[1]));
let rng=877173;
const next=()=>rng=(Math.imul(rng,1664525)+1013904223)>>>0;
for(let t=0;t<1379;t++){
 const three=new Set();for(let j=0;j<=t%29;j++)togg(three,cells[next()%cells.length]);
 const a=bd(three);ok(!bd(a).size);
 let current=a,Z=new Set();for(let i=0;i<4;i++){
  Z=sum(Z,h(current,i));current=proj(current,i);
 }
 ok(current.size===0);ok(eq(bd(Z),a));
 for(const u of Z){const [x,m]=dec(u);ok(x.every((v,i)=>v>=0&&v+ +(!!(m&(1<<i)))<=3))}
}
// Map of an observable via two nested conditional projections on a finite table.
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const rat=(a,b)=>{const d=gcd(a,b);return [a/d,b/d]};
const add=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const le=(x,y)=>x[0]*y[1]<=y[0]*x[1];
const pd=(x,y)=>x[0]===y[0]&&x[1]===y[1];
for(let t=0;t<71;t++){
 const A=[];for(let q=0;q<3;q++)for(let h=0;h<2;h++)for(let r=0;r<2;r++)A.push({q,h,r,w:BigInt(1+next()%29),f:BigInt(next()%31)-15n});
 const weights=A.reduce((s,x)=>s+x.w,0n);
 const avg=(a,p)=>{const y=A.filter(p);const sw=y.reduce((s,x)=>s+x.w,0n);return mul(y.reduce((s,x)=>add(s,mul(a(x),[x.w,1n])),[0n,1n]),[1n,sw])};
 const F=x=>[x.f,1n], L=x=>avg(F,z=>z.q===x.q&&z.h===x.h), Q=x=>avg(F,z=>z.q===x.q);
 const V=x=>add(L(x),[-Q(x)[0],Q(x)[1]]);
 for(let h=0;h<2;h++){
  const hh=x=>x.h===h;
  ok(pd(avg(F,hh),avg(L,hh)));
  const m=avg(V,hh);ok(le(mul(m,m),avg(x=>mul(V(x),V(x)),hh)));
 }
 const sq=avg(x=>mul(V(x),V(x)),()=>true);
 let twice=[0n,1n];
 for(const x of A)for(const y of A)if(x.q===y.q){
  const qWeight=A.filter(z=>z.q===x.q).reduce((s,z)=>s+z.w,0n);
  const delta=add(L(x),[-L(y)[0],L(y)[1]]);
  twice=add(twice,mul(mul(delta,delta),[x.w*y.w,weights*qWeight]));
 }
 ok(pd(mul([2n,1n],sq),twice));
}
console.log(checks);
