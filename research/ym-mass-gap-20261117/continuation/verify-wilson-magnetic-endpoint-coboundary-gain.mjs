// Enumerate exact symmetric four-state transfers and endpoint differences.
let ct=0;
const ck=x=>{if(!x)throw Error("assert "+ct);ct++};
const e=[[1n,1n,1n,1n],[1n,1n,-1n,-1n],[1n,-1n,1n,-1n],[1n,-1n,-1n,1n]];
const sum=x=>x.reduce((a,b)=>a+b,0n);
for(let q=8n;q<=42n;q++)for(let d=1n;d<=q/4n;d++)for(let m=1n;m<=5n;m++){
 const lam=[q,q-d,q-2n*d,q-2n*d],pow=lam.map(x=>x**m),D=4n*pow[0];
 const P=e[0].map((_,x)=>e[0].map((_,y)=>sum(e.map((v,i)=>pow[i]*v[x]*v[y]))));
 for(let x=0;x<4;x++){ck(sum(P[x])===D);for(let y=0;y<4;y++)ck(P[x][y]>0n)}
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
  const g=e[k],F=e[i],G=e[j];
  const basic=sum(g.map((v,x)=>v*F[x]*G[x]));
  const direct=sum(g.map((v,x)=>(D*v-sum(P[x].map((p,y)=>p*g[y])))*F[x]*G[x]));
  let diff=0n;
  for(let x=0;x<4;x++)for(let y=0;y<4;y++)diff+=P[x][y]*g[x]*(F[x]-F[y])*(G[x]-G[y]);
  ck(direct===4n*(2n*pow[0]-pow[i]-pow[j])*basic-diff);
  if(i===1&&j===2&&k===3)ck(direct===4n*D*(pow[0]-pow[2])/pow[0]);
 }
}
console.log(ct+" exact identities and positivity checks passed");
