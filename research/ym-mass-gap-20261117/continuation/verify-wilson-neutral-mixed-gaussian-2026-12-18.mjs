// Exact one-contraction check, independent of the expected Hessian derivation.
let count=0;
for(let n=1;n<=9;n++)for(let v=1;v<=9;v++)for(let r=-v;r<=v;r++){
  const out=new Map();
  const add=(m,c)=>{
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
      const a=m[i],b=m[j]; if(a%n!==b%n)continue;
      const key=m.filter((_,k)=>k!==i&&k!==j).sort((x,y)=>x-y).join(',');
      out.set(key,(out.get(key)||0)+c*(Math.floor(a/n)===Math.floor(b/n)?v:r));
    }
  };
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    add([i,i,n+j,n+j],1); add([i,n+i,j,n+j],-1);
  }
  for(let i=0;i<2*n;i++)for(let j=i;j<2*n;j++){
    const w=i===j?(n-1)*v:(i+n===j?-2*(n-1)*r:0);
    if((out.get([i,j].join(','))||0)!==w)throw Error('coefficient');
    count++;
  }
}
console.log(count+' exact contraction checks');
