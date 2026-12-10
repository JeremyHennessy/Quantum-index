/* Exact unnormalized integer reductions of six-carrier SU(2) cup states. */
const ma=[[0,2],[1,4],[3,5]], mb=[[0,3],[1,5],[2,4]];
const comb=[[0],[1],[2],[3],[4],[5],[0,1],[2,3],[4,5]];
let checks=0;
function a(p,msg){if(!p) throw Error(msg); ++checks;}
function digits(x,d,k){return Array.from({length:k},(_,j)=>Math.floor(x/d**j)%d)}
function enc(x,inds,d){return inds.reduce((y,i,j)=>y+x[i]*d**j,0)}
function red(d,match,S){
  const O=[0,1,2,3,4,5].filter(i=>!S.includes(i)), G=new Map();
  for(let k=0;k<d**3;k++){
    const u=digits(k,d,3),x=new Array(6);
    match.forEach(([i,j],t)=>{x[i]=u[t];x[j]=d-1-u[t]});
    const o=enc(x,O,d), s=enc(x,S,d);
    if(!G.has(o))G.set(o,[]);
    G.get(o).push([s,((-1)**u.reduce((a,b)=>a+b,0))]);
  }
  const R=new Map(),m=d**S.length;
  for(const v of G.values())for(const [i,c] of v)for(const [j,e] of v){
    const k=i*m+j;R.set(k,(R.get(k)??0)+c*e);
  }
  return (i,j)=>R.get(i*m+j)??0;
}
function pairRank(n,K){
  const weight=new Map();
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)weight.set(2*n-2*(i+j),(weight.get(2*n-2*(i+j))??0)+1);
  let r=0;
  for(let t=0;t<=Math.min(K,2*n);t+=2)r+=(t+1)*((weight.get(t)??0)-(weight.get(t+2)??0));
  return r;
}
function tripleRank(n,K){
  const weight=new Map();
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=0;k<=n;k++)weight.set(3*n-2*(i+j+k),(weight.get(3*n-2*(i+j+k))??0)+1);
  let r=0;
  for(let t=n%2;t<=K;t+=2)r+=(t+1)*((weight.get(t)??0)-(weight.get(t+2)??0));
  return r;
}
for(let d=2;d<=9;d++){
  for(const M of [ma,mb]){
    for(const S of comb){
      const R=red(d,M,S),m=d**S.length;
      for(let i=0;i<m;i++)for(let j=0;j<m;j++)a(R(i,j)===(i===j?d**(3-S.length):0),"fixed-tree reduction");
    }
    for(const S of [[0,2],[0,2,1]]){
      const R=red(d,M,S),m=d**S.length;
      for(let i=0;i<m;i++)for(let j=0;j<m;j++){
        const [x,y,z]=digits(i,d,3),[u,v,w]=digits(j,d,3);
        const expected=M===mb?(i===j?d**(3-S.length):0):
          (x+y===d-1&&u+v===d-1&&(S.length===2||z===w)?(-1)**(x+u)*d**(4-S.length):0);
        a(R(i,j)===expected,"cross reduction");
      }
    }
  }
}
for(let n=1;n<=44;n++)for(let K=0;K<n;K++){
  a(pairRank(n,K)===(1+Math.floor(K/2))**2,"pair rank from weights");
  let sum=0;for(let t=n%2;t<=K;t+=2)sum+=(t+1)**2;
  a(tripleRank(n,K)===sum,"triple rank from weights");
}
console.log(JSON.stringify({checks,explicit_tensor_dimensions:[2,9],WEIGHT_CHECK_THROUGH_N:44,exact:true}));
