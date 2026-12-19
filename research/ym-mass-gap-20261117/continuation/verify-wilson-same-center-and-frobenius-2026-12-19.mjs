// Reproduce: node verify-wilson-same-center-and-frobenius-2026-12-19.mjs
let aChecks=0,bChecks=0;
function check(v,msg){ if(!v) throw Error(msg); }
const D=8n;
for(let N=1;N<=24;N++)for(let U=0n;U<=D;U++)for(let V=0n;V<=D;V++){
  // q[d][j] is the coefficient of degree d, bare character of highest weight j.
  let q=[[1n,0n,0n],[0n,0n,0n],[0n,0n,0n]];
  const weight2=i=>i===0||i===N?1n:2n;
  for(let i=0;i<=N;i++){
    let p=Array.from({length:3},()=>Array(3).fill(0n));
    const w=weight2(i);
    function walk(d,j,left,f){if(left===0){p[d][j]+=f;return}
      if(j>0)walk(d,j-1,left-1,f);if(j<2)walk(d,j+1,left-1,f);}
    for(let d=0;d<3;d++)for(let j=0;j<3;j++)
      for(let l=0;l<=2-d;l++)walk(d+l,j,l,q[d][j]*[8n,4n*w,w*w][l]);
    if(i<N) p=p.map(row=>row.map((n,j)=>n*[D,U,V][j]));
    q=p;
  }
  let tally=0n;
  for(let i=0;i<=N;i++){
    const w=weight2(i);
    tally+=w*w*V**BigInt(N-i)*D**BigInt(i);
    for(let j=i+1;j<=N;j++)
      tally+=2n*w*weight2(j)*V**BigInt(N-j)*U**BigInt(j-i)*D**BigInt(i);
  }
  const scale=8n**BigInt(N);
  check(q[2][2]===tally*scale,"original-period coefficient");
  check(q[2][2]>=D**BigInt(N)*scale,"same-position floor");
  check(q[1][2]===0n && q[0][2]===0n,"center selection");aChecks+=3;
}
const edges=[[0,1],...[2,3,4,5].flatMap(i=>[[0,i],[1,i]]),[2,3],[2,4]];
for(let S=0;S<64;S++){
  const words=Array.from({length:64},(_,i)=>i).filter(i=>(S&i)===i);
  const es=edges.filter(([i,j])=>((S>>i)&(S>>j)&1)===1);
  const components=new Map(),find=x=>components.get(x)===x?x:find(components.get(x));
  for(let i=0;i<6;i++)if((S>>i)&1)components.set(i,i);
  for(const [i,j] of es)components.set(find(i),find(j));
  const sizes={}; for(const i of components.keys()) sizes[find(i)]=(sizes[find(i)]??0)+1;
  const expected=words.length-Object.values(sizes).reduce((a,n)=>a*(n+1),1);
  const columns=[];
  for(const [i,j] of es) for(const w of words) if(((w>>i)&1)===0 && ((w>>j)&1)===1){
    const c=words.map(v=>v===w?1:v===(w^(1<<i)^(1<<j))?-1:0); columns.push(c);
  }
  for(const p of [2,3,5]){
    const mtx=columns.map(col=>col.map(x=>(x+p)%p));let rank=0;
    for(let j=0;j<words.length;j++){
      const k=mtx.findIndex((r,i)=>i>=rank && r[j]!==0); if(k<0)continue;
      [mtx[rank],mtx[k]]=[mtx[k],mtx[rank]];
      const inv=Array.from({length:p},(_,i)=>i).find(i=>i*mtx[rank][j]%p===1);
      for(let i=rank+1;i<mtx.length;i++){const a=mtx[i][j]*inv%p;
        if(a)for(let l=j;l<words.length;l++)mtx[i][l]=(mtx[i][l]-a*mtx[rank][l]+p*p)%p;}
      rank++;
    }
    check(rank===expected,"ambient summation elimination"); bChecks++;
  }
  if(S===63){check(expected===57 && columns.length===176 && 176-57-83===36,"full block");bChecks++;}
}
console.log({aChecks,bChecks});
