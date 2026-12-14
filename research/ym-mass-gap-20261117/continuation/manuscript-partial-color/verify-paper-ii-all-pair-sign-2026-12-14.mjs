// Exact rank inputs by two independent character evaluations. Run with Node or V8.
const assert=(p,m)=>{if(!p)throw Error(m)};
function parts(ds,N){const a=Array(N+1).fill(0n);a[0]=1n;for(const d of ds)for(let i=d;i<=N;i++)a[i]+=a[i-d];return x=>x<0?0n:a[x]}
function weights(n,d){const f=Array.from({length:d+1},()=>Array(d*n+1).fill(0n));f[0][0]=1n;
  for(let i=0;i<=n;i++)for(let k=Math.min(i+1,d);k>0;k--)for(let t=d*n;t>=i;t--)f[k][t]+=f[k-1][t-i];
  return h=>{const s=(d*n-h)/2;if(!Number.isInteger(s)||s<0)return 0n;return f[d][s]-(s?f[d][s-1]:0n)};
}
function calc(n,q,exact){
 const N=3*n+10, W=Array.from({length:q+1},(_,k)=>k).filter(k=>(n+k)%2), A=Array.from({length:q+1},(_,k)=>k);
 const p0=parts([2,3,4,5],N), p1=parts([2,3],N), p4=parts([2,3,4],N);
 const d2=exact?weights(n,2):null,d3=exact?weights(n,3):null,d4=exact?weights(n,4):null,d5=exact?weights(n,5):null;
 const a0=exact?d5(n):p0(2*n-10)-[0,1,2,3,4].reduce((s,i)=>s+p0(n-7-i),0n);
 let a1=0n,a2=0n,b1=0n,b2=0n,b3=0n;
 for(const k of W)for(let t=-k;t<=k;t++)a1+=exact?d3(n+2*t):p1(n-t-3)-p1(-t-2)-p1(-t-3)-p1(-t-4);
 if(exact){
   for(const j of W)for(const k of W)if(j<=k)for(let x=Math.abs(j-k);x<=j+k;x++)if(x<=n&&(j<k||x%2))a2++;
 }else{
   const M=t=>BigInt(W.length- W.filter(k=>k<t).length);
   a2=M(0)*(M(0)-1n)/2n;for(let t=1;t<=q;t++)a2+=M(t)**2n;
 }
 for(const k of A)b1+=exact?d4(2*k):p4(2*n-k-6)-[0,1,2,3].reduce((s,i)=>s+p4(n-k-4-i),0n);
 if(exact){
    // Convolution in weight units half the SU(2) weight. Retain its Weyl difference.
    const times=(x,y)=>{const z=new Map;for(const [a,c] of x)for(const [b,d] of y)z.set(a+b,(z.get(a+b)||0n)+c*d);return z};
    const list=(Q)=>{const R=new Map;for(const k of Q)for(let j=-k;j<=k;j++)R.set(j,(R.get(j)||0n)+1n);return R};
    const V=list(A), U=list(W), T=new Map;
    for(let t=0;t<=n;t++)if(d2(2*t)) for(let j=-t;j<=t;j++)T.set(j,(T.get(j)||0n)+d2(2*t));
    const inv=R=>(R.get(0)||0n)-(R.get(1)||0n);
    b2=inv(times(times(V,U),T));
    const ext=new Map;const vec=[];for(const k of W)for(let j=-k;j<=k;j++)vec.push(j);
    for(let i=0;i<vec.length;i++)for(let j=i+1;j<vec.length;j++)ext.set(vec[i]+vec[j],(ext.get(vec[i]+vec[j])||0n)+1n);
    b3=inv(times(V,ext));
 }else{
    for(const i of A)for(const j of W){const l=Math.abs(i-j),r=i+j;b2+=BigInt(Math.floor((r+(1-n%2))/2)-Math.floor((l-1+(1-n%2))/2))}
    for(const j of W)for(const k of W)if(j<=k){const l=Math.abs(j-k),r=Math.min(q,j+k);if(r>=l)b3+=BigInt(j<k?r-l+1:Math.floor((r+1)/2)-Math.floor(l/2))}
 }
 return [a0,a1,a2,b1,b2,b3].map(BigInt)
}
const e=([a0,a1,a2,b1,b2,b3])=>a1+b1-a2-b2+b3-a0;
let count=0;
for(let n=2;n<=66;n++)for(let q=0;3*q+2<=n;q++){
 const a=calc(n,q,false),b=calc(n,q,true);assert(a.every((x,i)=>x===b[i]&&x>=0n),"character mismatch "+[n,q,a,b]);count++}
const rows=[...[5,6,9,12,15].map(n=>[n,Math.floor((n-2)/3)]), ...[16,32,64,100,200].flatMap(q=>[[3*q+2,q],[3*q+3,q],[Math.floor(7*q/2),q]])].map(([n,q])=>[n,q,...calc(n,q,false),e(calc(n,q,false))].map(String));
for(let q of [100,200,400,800])for(let j of [2,3]){const n=3*q+j, c=calc(n,q,false);assert(e(c)>0n,"unexpected finite lower bound")}
let tri=0;
for(let i=0;i<5;i++)for(let j=i+1;j<6;j++)for(let k=0;k<5;k++)for(let l=k+1;l<6;l++)if(new Set([i,j,k,l]).size===4){
 let p=[0,1,2,3,4,5].filter(x=>![i,j,k,l].includes(x));assert(p.length===2,"nonunique completion");tri++
}
assert(tri===90,"ordered matching pairs");
console.log(JSON.stringify({independent_grades:count, ordered_pairs:tri, columns:["n","q","a0","a1","a2","b1","b2","b3","euler"],rows}));
const ray=[];
for(const j of [2,3,4,5]){
 let lo=[null,null,null,null],zero=0,relzero=0,relcnt=0;
 for(let r=4;r<=63;r++){
  const ds=[],extra=[];
  for(let i=0;i<=4;i++){
   const q=r+60*i,n=3*q+j,c=calc(n,q,false);ds.push(e(c));extra.push(c[3]-c[4]+c[5]);
  }
  if(extra.every(z=>z===0n))relzero++;
  relcnt++;
  for(let k=0;k<4;k++){
   if(lo[k]===null||ds[0]<lo[k])lo[k]=ds[0];
   for(let i=0;i<ds.length-1-k;i++)ds[i]=ds[i+1]-ds[i];
  }
  assert(ds[0]===0n,"algebraic degree control");
  if(ds[0]===0n)zero++;
 }
 ray.push([j,lo.map(String),[1,2,3].map(q=>String(e(calc(3*q+j,q,false)))),relzero,relcnt]);
}
console.log(JSON.stringify({ray}));

