import assert from 'node:assert/strict';
let count=0;
function eq(x,y){assert.equal(x,y);count++;}
function ok(x){assert.ok(x);count++;}
const add=(a,b,scale=1n)=>{const c=new Map(a);for(const [k,v] of b){const w=(c.get(k)??0n)+scale*v;if(w)c.set(k,w);else c.delete(k)}return c};
const mul=(a,b)=>{let c=new Map();for(const [k,v] of a)for(const [j,w] of b)c=add(c,new Map([[k+j,v*w]]));return c};
const D=a=>new Map([...a].filter(([k,v])=>k&&v).map(([k,v])=>[k,BigInt(k)*v]));
const dot=(a,b)=>[...a].reduce((s,[k,v])=>s+v*(b.get(k)??0n),0n);
function compare(a,b){for(const k of new Set([...a.keys(),...b.keys()]))eq(a.get(k)??0n,b.get(k)??0n);}
function polynomial(n,w,sym){let p=new Map();for(let j=0;j<=w;j++){
  const a=BigInt((7*j*j+3*j*n+2*n)%19-9);
  p.set(j,a); if(j)p.set(-j,sym?a:BigInt((j*j+2*j*n)%17-8));
 } return p;}
for(let i=1;i<110;i++){
 const f=polynomial(i,5,false),g=polynomial(i+5,4,true),U=polynomial(i+3,2,true);
 const V=BigInt(i*i*i+7);
 const H=h=>add(add(D(D(h)),mul(U,h)),h,V);
 compare(add(H(D(f)),D(H(f)),-1n),mul(D(U),f).size?add(new Map(),mul(D(U),f),-1n):new Map());
 const gf=mul(g,f), gg=mul(g,g);
 eq(dot(gf,H(gf))-dot(mul(gg,f),H(f)),dot(mul(D(g),f),mul(D(g),f)));
}
for(let seed=1;seed<33;seed++)for(let y=0;y<7;y++){
 const W=(u,v,w)=>((u*seed+(v+1)*(w+seed)+y*17+u*v)%31) + 3*u*w + 11*y*y;
 for(let u=0;u<5;u++)for(let v=0;v<5;v++)for(let w=0;w<5;w++){
  let m1=Infinity,m2=Infinity;
  for(let x=0;x<5;x++){m1=Math.min(m1,W(x,v,w));for(let z=0;z<5;z++)m2=Math.min(m2,W(x,z,w));}
  ok(W(u,v,w)-m2>=W(u,v,w)-m1);
 }
}
console.log(count+' exact checks');