// Exact integer small-box checks for the two-state compact comparator.
// Weight is q^(# agreeing edges), q=exp(2K); irrelevant overall factor cancels.
const q=4096n, results=[];
for(let L=1;L<=4;L++){
 const n=L*L, centre=Math.floor((L-1)/2)*(L+1), edges=[];
 for(let j=0;j<L;j++)for(let i=0;i<L;i++){
  const k=j*L+i;
  if(i+1<L)edges.push([k,k+1]);
  if(j+1<L)edges.push([k,k+L]);
  for(const on of [i===0,i+1===L,j===0,j+1===L])if(on)edges.push([k,-1]);
 }
 const w=Array.from({length:edges.length+1},(_,k)=>q**BigInt(k));
 let z=0n,minus=0n;
 for(let m=0;m<(1<<n);m++){
  const s=i=>i>=0?((m>>i)&1):0;
  const cost=edges.reduce((p,[i,j])=>p+(s(i)!==s(j)),0);
  const mass=w[edges.length-cost];
  z+=mass;if(s(centre))minus+=mass;
 }
 if(200n*minus>=z)throw Error('Peierls check');
 results.push({L,states:1<<n,pMinus:Number(minus*10n**30n/z)*1e-30});
}
// Explicit conservative Peierls bound, with rationalized 3 exp(-8)<1/990.
// Sum S <= first/(1-r), r=(6/5)^2/990, exactly and conservatively.
const D=990n, firstN=2500n,firstD=D**4n,ratioN=36n,ratioD=25n*D;
if(firstN*ratioD*10n**9n>=3n*firstD*(ratioD-ratioN))throw Error('Peierls tail');
console.log(JSON.stringify(results));
