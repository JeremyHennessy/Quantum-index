let n=0;
function eq(x,y){if(x!==y)throw Error(x+' != '+y);n++}
const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0n);
const add=(x,y)=>x.map((z,i)=>z+y[i]),neg=x=>x.map(z=>-z),sub=(x,y)=>add(x,neg(y));
const norm=x=>dot(x,x);
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
for(let k=2;k<=16;k++)for(let a=-100n;a<=100n;a++){
 const m=BigInt(k);
 const zz=Array.from({length:k-1},(_,i)=>{const j=BigInt(i);return [a+j,a*j-j,a*j*j+j]});
 zz.push(neg(zz.reduce(add,[0n,0n,0n])));
 const pp=zz.map((_,i)=>a+BigInt(i));const p=pp.reduce((s,t)=>s+t,0n);
 const T=zz.reduce((s,z)=>s+norm(z),0n);
 let sum=0n,all=0n,wedge=0n;
 for(let i=0;i<k;i++)for(let j=0;j<i;j++){
  sum+=(pp[i]+pp[j])*norm(sub(zz[i],zz[j]));all+=norm(sub(zz[i],zz[j]));
  wedge+=norm(cross(zz[i],zz[j]));
 }
 eq(sum,zz.reduce((s,z,i)=>s+(m*pp[i]+p)*norm(z),0n));eq(all,m*T);
 const trace=zz.reduce((s,z)=>zz.reduce((t,w)=>t+dot(z,w)**2n,s),0n);
 eq(2n*wedge,T*T-trace);
}
// Exact null dimension for a six-node incidence image via four-point contrasts.
const edges=Array.from({length:6},(_,i)=>Array.from({length:i},(_,j)=>[j,i])).flat();
const idx=(i,j)=>edges.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const P=101, mod=x=>(x%P+P)%P;
const basis=new Map();
for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<6;k++)for(let l=0;l<6;l++)if(new Set([i,j,k,l]).size===4){
 const r=edges.map(()=>0);r[idx(i,k)]++;r[idx(j,l)]++;r[idx(i,l)]--;r[idx(j,k)]--;
 for(let v=0;v<6;v++)eq(r.reduce((s,x,e)=>s+x*Number(edges[e].includes(v)),0),0);
 for(let j=0;j<15;j++)if(r[j]){
  if(!basis.has(j)){let inv=1;while(mod(inv*r[j])!==1)inv++;basis.set(j,r.map(x=>mod(x*inv)));break}
  const q=basis.get(j),a=r[j];for(let k=j;k<15;k++)r[k]=mod(r[k]-a*q[k])
 }
}
eq(basis.size,9);
console.log(n+' exact placement, wedge and four-point rank assertions passed');
