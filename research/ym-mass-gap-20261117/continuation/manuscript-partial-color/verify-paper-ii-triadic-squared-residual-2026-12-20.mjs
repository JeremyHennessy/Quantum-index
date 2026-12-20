let tests=0;const ok=x=>{if(!x)throw Error("check "+tests);tests++};
function match(a){if(!a.length)return [[]]; return a.slice(1).flatMap((j,i)=>match(a.filter((_,p)=>p!==0&&p!==i+1)).map(w=>[[a[0],j],...w]));}
const P=match([0,1,2,3,4,5]);function evalG(p,q){
 let a=new Map([["000000",1]]);
 for(const [i,j] of q){const b=new Map();for(const [key,c] of a)for(let k=0;k<3;k++){const x=key.split("");x[i]=String(2-k);x[j]=String(k);const h=x.join("");b.set(h,(b.get(h)||0)+c*[1,-2,1][k]);}a=b;}
 let sum=0;
 for(const [w,c] of a){let z=1;for(const [i,j] of p){const a0=Number(w[i]),b0=Number(w[j]);if(a0+b0!==2){z=0;break}z*=[2,-1,2][a0];}sum+=c*z;}
 return sum;
}
function orbit(p,q){let a=[0,1,2,3,4,5];const find=i=>a[i]===i?i:find(a[i]);for(const [i,j] of [...p,...q])a[find(i)]=find(j);return new Set(a.map((_,i)=>find(i))).size;}
const G=P.map(p=>P.map(q=>evalG(p,q)));
for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)ok(G[i][j]===8*3**orbit(P[i],P[j]));
const mod=x=>(x%3+3)%3, A=G.map(r=>r.map(x=>mod(x/3)));
let rank=0;for(let c=0;c<A.length;c++){const j=A.findIndex((r,i)=>i>=rank&&r[c]);if(j<0)continue;[A[rank],A[j]]=[A[j],A[rank]];const r=A[rank], s=r[c];for(let t=0;t<r.length;t++)r[t]=mod(r[t]*s);for(let i=0;i<A.length;i++)if(i!==rank){const a=A[i][c];for(let t=0;t<r.length;t++)A[i][t]=mod(A[i][t]-a*r[t]);}rank++;}
const D=G.map(r=>r.map(x=>x===24?1:0));
for(let i=0;i<15;i++)for(let j=0;j<15;j++){
 const v=D[i].reduce((sum,x,k)=>sum+x*D[k][j],0);
 ok(v===4+4*Number(i===j));
}
ok(rank===15);
// Validate the possible eta values with 3*eta=54 in Z/81 and the scaled output.
for(const eta of [18,45,72])for(let i=0;i<15;i++)for(let j=0;j<15;j++){
 const h=(eta*G[i][j])%81;ok(h%27===0);ok(h/27===D[i][j]);
}
console.log(JSON.stringify({rank,tests,n:P.length, row:G[0]}));
