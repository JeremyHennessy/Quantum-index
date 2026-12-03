// Exact finite local-update algebra (Ising fixture, not a Wilson simulation).
function verify(){
 let coefficientChecks=0, adjointChecks=0;
 const ok=(x,m)=>{if(!x)throw Error(m)};
 for(const n of [6,8,10]) for(const d of [1,2,3].filter(x=>2*x<=n/2)){
  const count=1<<n, all=Array.from({length:n},(_,i)=>i);
  const inside=all.filter(i=>Math.min(i,n-i)<d);
  const dist=(i,j)=>Math.min(Math.abs(i-j),n-Math.abs(i-j));
  const spin=(x,i)=>((x>>((i+n)%n))&1)?1:-1;
  const p=(x,i)=>{const s=spin(x,i-1)+spin(x,i+1);return s===2?32:s===-2?2:17;};
  const w=Array.from({length:count},(_,x)=>4n**BigInt(all.filter(i=>spin(x,i)===spin(x,i+1)).length));
  const apply=(v,sites)=>v.map((x,s)=>sites.reduce((acc,i)=>{
   const on=s|(1<<i), off=s&~(1<<i), u=BigInt(p(s,i));
   return acc+u*v[on]+(34n-u)*v[off]-34n*x;
  },0n));
  for(let x=0;x<count;x++) for(const i of all){
   const y=x^(1<<i), flip=t=>BigInt(spin(t,i)===1?34-p(t,i):p(t,i));
   ok(w[x]*flip(x)===w[y]*flip(y),"reversibility");adjointChecks++;
  }
  let full=w.map((_,x)=>BigInt(spin(x,0))), local=full.slice();
  const g=w.map((_,x)=>BigInt(spin(x,2*d)));
  ok(dist(0,2*d)>=d,"support separation");
  for(let j=0;j<=d+3;j++){
   if(j>0) ok(local.reduce((sum,x,i)=>sum+w[i]*x*g[i],0n)===0n,"restricted exact pairing");
   if(j<d){ok(full.every((x,i)=>x===local[i]),"precone equality");coefficientChecks+=count;}
   full=apply(full,all);local=apply(local,inside);
  }
 }
 return {coefficientChecks,adjointChecks};
}
const result=verify();console.log(JSON.stringify(result));