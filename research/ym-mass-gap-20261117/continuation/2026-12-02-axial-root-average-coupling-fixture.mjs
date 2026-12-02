// Embedded axial root averaging in an Abelian subgroup of SU(2).
let n=0;
for(const H of [2,3,4])for(const dim of [1,2,3,4])for(let seed=1;seed<=5;seed++){
 const V=Array.from({length:H**dim},(_,x)=>Array.from({length:dim},(_,i)=>Math.floor(x/H**i)%H));
 const step=Array.from({length:dim},(_,i)=>H**i);
 const U=V.map((_,p)=>step.map((__,i)=>.08*Math.sin((p+3*i+7*seed)*(seed+.2))));
 const chord=x=>2*Math.abs(Math.sin(x/2));
 let faces=0;
 for(let x=0;x<V.length;x++)for(let i=0;i<dim;i++)for(let j=i+1;j<dim;j++)if(V[x][i]<H-1&&V[x][j]<H-1)
  faces+=chord(U[x][i]+U[x+step[i]][j]-U[x+step[j]][i]-U[x][j]);
 let avg=0,ok=0;
 for(let p=0;p<V.length;p++){
  const G=V.map((end,x)=>{let state=p,c=0;
   for(let i=0;i<dim;i++)for(let k=V[p][i];k!==end[i];){
    const d=k<end[i]?1:-1;
    if(d>0){c+=U[state][i];state+=step[i];}else{state-=step[i];c-=U[state][i];}
    k+=d;
   }
   if(state!==x)throw Error("ordered route");return c;
  });
  let cost=0;
  for(let x=0;x<V.length;x++)for(let i=0;i<dim;i++)if(V[x][i]<H-1)cost+=chord(G[x]+U[x][i]-G[x+step[i]]);
  avg+=cost/V.length;if(cost<=16*H*faces+1e-12)ok++;
 }
 if(avg>4*(dim-1)*H*faces+1e-10||ok<V.length/4)throw Error("axial averaging");
 n+=2;
}
console.log(n+" axial root average and tag fraction checks passed.");
