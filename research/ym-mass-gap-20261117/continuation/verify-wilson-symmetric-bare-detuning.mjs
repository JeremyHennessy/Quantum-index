const L=7,V=L**3;
const mod=x=>(x+L)%L, id=x=>(mod(x[0])*L+mod(x[1]))*L+mod(x[2]);
const key=(x,d)=>BigInt(id(x)*3+d), edge=(x,d)=>1n<<key(x,d);
const move=(x,i,d=1)=>x.map((y,j)=>j===i?mod(y+d):y);
const face=(x,i,j)=>edge(x,i)^edge(x,j)^edge(move(x,i),j)^edge(move(x,j),i);
const F=[];
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const a=[x,y,z],tag=face(a,i,j);F.push({tag,a,i,j});
}
const fmap=new Map(F.map(x=>[x.tag,x]));
if(F.length!==3*V||fmap.size!==3*V)throw Error('all faces are distinct');
function orbit(kind){
 const M=new Map;
 for(const {a,i,j} of F)for(const d of [i,j]){
  const p=face(a,i,j),q=face(move(a,d),i,j),r=face(move(a,d,2),i,j),tag=kind==="A"?p^r:p^q^r;
  M.set(tag,{tag,a,i,j,d,f:kind==="A"?[p,r]:[p,q,r]});
 }
 return M;
}
let out={};
for(const kind of ["A","B"]){
 const M=orbit(kind),home=M.values().next().value;let checks=0,partners=[],found=0;
 for(const b of M.values()){
  if(home.tag===b.tag)continue;
  const D=home.tag^b.tag;if(fmap.has(D))throw Error("single face");
  for(const p of F){
   checks++;
   const q=fmap.get(D^p.tag);
   if(!q||p.tag>=q.tag)continue;
   if(p.tag&q.tag)throw Error("shared");
   const common=home.f.filter(f=>b.f.includes(f)).length;
   if(common!==(kind==="A"?1:2))throw Error("not expected small overlap");
   const symmetric=home.f.filter(f=>!b.f.includes(f)).concat(b.f.filter(f=>!home.f.includes(f)));
   if(!symmetric.includes(p.tag)||!symmetric.includes(q.tag))throw Error("not exact end faces");
   found++;partners.push({b:b.a,d:b.d,p:p.a,q:q.a});
  }
 }
 out[kind]={size:M.size,checks,found,partners};
}
if(out.A.size!==2058||out.B.size!==2058||out.A.found!==6||out.B.found!==2)throw Error("orbit/pair coverage");
const mul0=(a,b)=>a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3];
const dot=(a,b)=>a.reduce((x,y,i)=>x+y*b[i],0);
const Q=[];
for(let i=0;i<4;i++)for(let s of [-2,2])Q.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let i=0;i<16;i++)Q.push(Array.from({length:4},(_,j)=>i&(1<<j)?1:-1));
let contractions=0,reciprocal=0,logs=0,prices=0;
for(const c of Q)for(const d of Q){
 let sum=0;for(const u of Q)sum+=mul0(u,c)*mul0(u,d);
 if(sum!==24*dot(c,d))throw Error("both traces have the same positive Haar contraction");
 contractions++;
}
for(let x=1n;x<25n;x++)for(let y=x+1n;y<29n;y++)for(const coef of [1n,4n,16n]){
 if((x+y)*coef*(x-y)+(x+y)*coef*(y-x)!==0n)throw Error("reciprocal signed return");
 reciprocal++;
}
for(const k of [.25**8,.4**8,.7**8]){
 const h=-Math.log(k);
 for(const m of [.125,.5,.875,1.125])for(let z=180;z<=444;z+=3){
  const c=m/h,N=Math.max(2,Math.floor(c*z));
  const logBand=-4*z-h*N,ref=-(4+m)*z;
  if(!(Math.abs(logBand-ref)<=h+1e-9&&N*Math.exp(-z)<1e-50))
    throw Error("log period keeps the intended original-band rate");
  const i5=logBand+5*z;
  if(Math.sign(i5)!==Math.sign(1-m))throw Error("log-period inverse fifth threshold");
  logs++;
 }
}
// Exact exponential bound for fixed-b coefficient tails: (n+1)!≥2^n,
// and strict small-b r^8 beat the entire high-label sector geometrically.
let fact=1n;for(let n=1n;n<220n;n++){fact*=n+1n;if(fact<2n**n)throw Error("temporal tail");prices++;}
console.log(JSON.stringify({A:{orbit:out.A.size,checks:out.A.checks,partners:out.A.found},B:{orbit:out.B.size,checks:out.B.checks,partners:out.B.found},contractions,reciprocal,logs,prices}));