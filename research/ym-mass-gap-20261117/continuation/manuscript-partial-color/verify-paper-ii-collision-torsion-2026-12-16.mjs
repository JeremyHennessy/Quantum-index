import assert from 'node:assert/strict';
const choose=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n+1-j)/BigInt(j);return a};
const subsets=(n,k,i=0)=>k===0?[[]]:i>n-k?[]:[...subsets(n,k-1,i+1).map(a=>[i,...a]),...subsets(n,k,i+1)];
const det=a=>{let p=1n, sign=1n;a=a.map(r=>[...r]);for(let k=0;k<a.length-1;k++){const l=a.findIndex((r,i)=>i>=k&&r[k]!==0n);if(l<0)return 0n;if(l!==k){[a[l],a[k]]=[a[k],a[l]];sign=-sign}for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++)a[i][j]=(a[i][j]*a[k][k]-a[i][k]*a[k][j])/p;p=a[k][k];}return sign*a.at(-1).at(-1)};
const mod=10007, pos=a=>((a%mod)+mod)%mod;
function rank(a){
  if(!a.length)return 0;
  let u=0;
  for(let j=0;j<a[0].length&&u<a.length;j++){
    const z=a.findIndex((r,i)=>i>=u&&pos(r[j])!==0);
    if(z<0)continue;[a[u],a[z]]=[a[z],a[u]];
    const pivot=a[u][j];
    for(let i=u+1;i<a.length;i++)if(a[i][j]){const c=a[i][j];for(let t=j;t<a[0].length;t++)a[i][t]=pos(pivot*a[i][t]-c*a[u][t]);}
    u++;
  }
  return u;
}
let minors=0, jets=0, truncations=0;
for(let n=1;n<=11;n++)for(let r=1;r<=n;r++)for(let s=1;s<=r&&r+s<=n+1;s++){
  jets++;const rows=n+1-r, col=(j,k)=>((-1n)**BigInt(j-k))*choose(n-k,j-k);
  for(let u=1;u<=s;u++){
    let actual=Infinity;
    for(const I of subsets(rows,u))for(const J of subsets(s,u)){
      minors++;
      if(det(I.map(i=>J.map(k=>col(r+i,k))))!==0n)
        actual=Math.min(actual,I.reduce((a,i)=>a+r+i,0)-J.reduce((a,k)=>a+k,0));
    }
    assert.equal(actual,u*(r-s+u));
  }
  for(let L=1;L<=Math.min(9,r+s+1);L++){
    const a=Array.from({length:rows*L},(_,i)=>Array.from({length:s*L},(_,j)=>{
      const x=r+Math.floor(i/L), k=Math.floor(j/L);
      return i%L===j%L+x-k?pos(Number(col(x,k)%BigInt(mod))):0;
    }));
    const actual=rank(a);
    const expected=Array.from({length:s},(_,k)=>Math.max(0,L-(r-s+2*k+1))).reduce((a,b)=>a+b,0);
    assert.equal(actual,expected);
    truncations++;
  }
}
console.log(JSON.stringify({jets,minors,truncations}));
