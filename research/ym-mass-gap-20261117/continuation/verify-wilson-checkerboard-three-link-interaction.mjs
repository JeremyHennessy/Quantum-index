import assert from 'node:assert/strict';
const dirs=[[1,0,0],[0,1,0],[0,0,1]];
const mod=(a,n)=>(a%n+n)%n,add=(a,b,s,n)=>a.map((x,i)=>mod(x+s*b[i],n));
let incidence=0, identities=0;
for(const n of [6,8,10])for(let i=0;i<n;++i)for(let j=0;j<n;++j)for(let k=0;k<n;++k){
 const v=[i,j,k], targets=dirs.map(e=>add(v,e,1,n));
 const centers=targets.map(w=>new Set(dirs.flatMap(e=>[add(w,e,1,n),add(w,e,-1,n)]).map(x=>x.join(','))));
 const shared=[...centers[0]].filter(x=>centers[1].has(x)&&centers[2].has(x));
 assert(shared.length===1&&shared[0]===v.join(','));++incidence;
}
for(let a=0;a<=10;++a)for(let b=0;b<=10;++b)for(let c=0;c<=10;++c){
 const linear=60-a-b-c;
 assert(linear**2+[a,b,c].reduce((s,x)=>s+20*x-x*x,0)===3600-100*(a+b+c)+2*(a*b+a*c+b*c));++identities;
}
// chain-rule derivative, exact common denominator
assert(60*31104/864-3000*31104/62208===660); // 55/2592
function radial(k){
 let Z=0,M=0;
 for(let i=0;i<8192;++i){
  const u=(i+.5)*Math.PI/8192,s=Math.sin(u),y=2*Math.sin(u/2)**2,w=s*s*Math.exp(-k*y);
  Z+=w;M+=w*y;
 }
 return [k+Math.log(2*Z/8192),1-M/Z];
}
const coef=55/2592;
let numerics=0,last;
for(const beta of [8,16,32,64,128,256])for(const h0 of [[.5,1,1.5],[1,1,1],[2,.75,.25]]){
 const h=h0.map(c=>c/beta),norm=beta*h.reduce((a,b)=>a*b,1);let f=0,g=0;
 for(let m=0;m<8;++m){
  const [a,b,c]=h.map((x,i)=>(m>>i&1)*x),r=Math.sqrt(36-10*(a+b+c)+2*(a*b+a*c+b*c));
  const [Z,L]=radial(beta*r),sg=(-1)**(3-((m&1)>0)-((m&2)>0)-((m&4)>0));
  f+=sg*Z;g+=sg*beta*(6-r*L);
 }
 assert(Math.abs(f/norm-coef)<.10/beta && Math.abs(g/norm+coef)<.10/beta);
 ++numerics; last=[f/norm,g/norm];
}
console.log({incidence,identities,numerics,last});
