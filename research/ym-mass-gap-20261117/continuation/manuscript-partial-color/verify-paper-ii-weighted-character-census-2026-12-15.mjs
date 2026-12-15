// Independent character census by fixed points, not orbit folding or derivative assembly.
import fs from "node:fs";
const receipt=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const original=receipt.literal.rows, direct=receipt.closed.rows;
let rank=0,chars=0,oddCols=0,oddCases=0,byQ={},counts=[];
for(let a=0;a<direct.length;a++){
 const d=direct[a],p=original[a],{q,n,delta,eps}=d;
 if([q,n,delta,eps].join(',')!==[p.q,p.n,p.delta,p.eps].join(',')||d.rank!==p.rank)throw Error("case mismatch");
 const P=n-q+delta,N=n+q+delta-eps;let N0=0,Nx=0,Nu=0,Nxu=0;
 for(let i=0;i<=q;i++)for(let j=0;j<=q;j++)for(let u=0;u<P;u++){
  const v=N-i-j-u;if(v<0||v>=P)continue;
  N0++;Nx+=i===j;Nu+=u===v;Nxu+=(i===j&&u===v);
 }
 const expected=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([x,u])=>(N0+x*Nx+u*Nu+x*u*Nxu)/4);
 if(d.rank!==N0||String(d.sectors)!==String(expected)||String(p.sectors)!==String(expected))throw Error("character dimension mismatch");
 if((n-q)%2){oddCases++;oddCols+=d.rank}
 chars+=expected.length;rank+=d.rank;byQ[q]=(byQ[q]??0)+1;
 counts.push([q,n,delta,eps,N0,Nx,Nu,Nxu]);
}
if(rank!==19711||chars!==148||String(Object.values(byQ))!=="21,10,6")throw Error("census mismatch");
console.log(JSON.stringify({rank,chars,oddCols,oddCases,byQ,counts}));
