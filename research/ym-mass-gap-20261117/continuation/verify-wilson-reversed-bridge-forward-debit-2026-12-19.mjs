// Exact complete bridge enumeration in a symmetric two-state transfer.
let c=0;
function ck(x){if(!x)throw Error('bridge/spectrum mismatch');c++}
for(let L=3;L<=11;L++)for(let a=2n;a<=8n;a++)for(let b=1n;b<a;b++){
  const r=a+b,v=a-b,Z=r**BigInt(2*L)+v**BigInt(2*L);
  for(const [u,w] of [[1n,-1n],[3n,0n],[-2n,5n],[4n,4n]]){
    const K=[0n,0n,0n,0n], M=[0n,0n,0n,0n];
    for(let i=0;i<2**(L+1);i++){
      const x=Array.from({length:L+1},(_,j)=>(i>>j)&1), idx=2*x[0]+x[L];
      let z=1n;
      for(let j=0;j<L;j++)z*=x[j]===x[j+1]?a:b;
      K[idx]+=z;
      M[idx]+=z*([u,w][x[1]]-[u,w][x[L-1]]);
    }
    ck(M[1]===-M[2]&&M[0]===0n&&M[3]===0n);
    ck(K.reduce((t,g)=>t+g*g,0n)===Z);
    const t=r*v*(r**BigInt(L-2)-v**BigInt(L-2))*(u-w);
    ck(4n*M.reduce((z,g)=>z+g*g,0n)===2n*t*t);
  }
}
console.log(c+' exact assertions');
