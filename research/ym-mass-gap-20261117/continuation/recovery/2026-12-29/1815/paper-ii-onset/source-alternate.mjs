// Alternate ordinary-leaf chart, noncrossing order and exact full-key rank compression.
// Usage: node verify-paper-ii-alternate-chain-chart-2026-12-15.mjs 2 32749
function run(p){
const B=64;
const ns=["X","Y","a","b","c","d"], E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]], code=(i,j)=>i*6+j;
function chk(b,m){if(!b)throw Error(m)}
const mod=x=>((x%p)+p)%p;function pow(x,n){let v=1;while(n){if(n&1)v=v*x%p;x=x*x%p;n>>=1}return v}
function add(m,k,v){v=mod((m.get(k)||0)+v);if(v)m.set(k,v);else m.delete(k)}
function mul(a,b){let m=new Map;for(const [i,c] of a)for(const [j,d] of b)add(m,i+j,c*d);return m}
function bin(n,k){let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x}
const choose=(n,k)=>Number(bin(n,k)%BigInt(p));
function strong(m,n){const q=n-m, cols=[];for(let j=0;j<=q;j++){const col=new Map;for(let k=q+1;k<m;k++)col.set(k,choose(m,k-j));cols.push(col)}return rank(cols)}

const order=[2,5,0,3,4,1], vars=[0,1,2,5], stride=new Map(vars.map((v,i)=>[v,B**i]));
const vector=i=>i===3?[1,null]:i===4?[null,1]:[1,stride.get(i)];
const cache=new Map();
function evaluate(counts){
 let out=new Map([[0,1]]);
 for(const [id,k] of counts){
  let z=cache.get(id*100+k);
  if(!z){
   const i=Math.floor(id/6),j=id%6,[ix,iy]=vector(i),[jx,jy]=vector(j), d=new Map();
   if(ix!==null&&jy!==null)add(d,j===4?0:jy,1);
   if(iy!==null&&jx!==null)add(d,i===4?0:iy,-1);
   z=new Map([[0,1]]);for(let t=0;t<k;t++)z=mul(z,d);cache.set(id*100+k,z);
  }
  out=mul(out,z);
 }
 return out;
}
function* basis(D,i=0,opens=[],e=[]){
 if(i===D.length){if(!opens.length)yield e;return}
 const a=D[i];if(a<0)return;let remaining=D.slice(i+1).reduce((x,y)=>x+y,0);
 for(let b=0;b<=Math.min(a,opens.length);b++){
  let h=opens.length+a-2*b;if(h>remaining)continue;
  let left=opens.slice(), links=e.slice();
  for(let j=0;j<b;j++)links.push(code(left.pop(),i));
  for(let j=b;j<a;j++)left.push(i);
  yield* basis(D,i+1,left,links);
 }
}
function cg(D){if(D.some(x=>x<0))return 0;let w=new Map([[0,1]]);for(const d of D){let n=new Map;for(const [x,y] of w)for(let z=Math.abs(x-d);z<=x+d;z+=2)n.set(z,(n.get(z)||0)+y);w=n;}return w.get(0)||0;}

function rank(cols){
 // Independently pack only actually observed (target mask, all four monomial exponents).
 const keys=new Set();for(const c of cols)for(const i of c.keys())keys.add(i);
 const ix=new Map([...keys].sort((a,b)=>a-b).map((k,i)=>[k,i]));
 const B=32, L=Math.ceil(ix.size/B), a=new Uint16Array(B*L), mask=new Uint32Array(L), piv=new Map();
 const set=(k,v)=>{a[k]=v; if(v)mask[k>>>5]|=1<<(k&31);else mask[k>>>5]&=~(1<<(k&31));};
 for(const c of cols){
  let top=-1;
  for(const [i,v] of c){const k=ix.get(i);set(k,v);top=Math.max(top,k>>>5);}
  while(top>=0){
   const w=mask[top];if(!w){top--;continue;}
   const k=top*32+31-Math.clz32(w), coeff=a[k], pivot=piv.get(k);
   if(pivot){
    const [r,x]=pivot;
    for(let j=0;j<r.length;j++){const i=r[j],sub=coeff*x[j]%p;let v=a[i]-sub;set(i,v<0?v+p:v);}
   }else{
    const inv=pow(coeff,p-2),r=[],v=[];
    for(let b=top;b>=0;b--){let w=mask[b];while(w){const bit=w&-w,l=b*32+31-Math.clz32(bit);r.push(l);v.push(a[l]*inv%p);a[l]=0;w^=bit;}mask[b]=0;}
    piv.set(k,[Uint32Array.from(r),Uint16Array.from(v)]);break;
   }
  }
 }
 return piv.size;
}
function full(D,W){
 const chains=[[],[],[],[]], dims=[0,0,0,0], mapTo=new Map,pops=new Map;
 for(let M=0;M<1<<E.length;M++){
  let r=D.slice(),list=[],used=new Set;
  for(let i=0;i<E.length;i++)if(M>>i&1){for(const v of E[i]){r[v]-=W[i];used.add(v)}list.push(i);}
  if(r.some(x=>x<0))continue;
  chk(used.size===2*list.length,"adjacent intersection did not vanish");
  let count=0;
  for(const x of basis(order.map(i=>r[i]))){
   if(!list.length){count++;continue;}
   const counts=new Map;for(const v of x){const i=order[Math.floor(v/6)],j=order[v%6],l=code(Math.min(i,j),Math.max(i,j));counts.set(l,(counts.get(l)||0)+1);}
   for(const j of list){const [a,b]=E[j],c=code(a,b);counts.set(c,(counts.get(c)||0)+W[j]);}
   const pp=evaluate(counts);chk(pp.size>0,"empty chart");
   count++;const col=new Map;list.forEach((i,k)=>{const mask=M^(1<<i);for(const [l,v] of pp)add(col,mask*B**4+l,(k%2?-1:1)*v)});
   if(list.length)chains[list.length].push(col);else mapTo.set(count,pp);
  }
  chk(count===cg(r),"basis/CG mismatch");dims[list.length]+=count;pops.set(M,count);
 }

 const ranks=[0,...chains.slice(1).map(rank),0];
 return {D,W,dims,ranks,H:dims.slice(1).map((v,k)=>v-ranks[k+1]-ranks[k+2]),quot:dims[0]-ranks[1],c0:dims[0]};
}
return {full};
}

function signed(n,d,e){
const q=Math.floor(n/8),m=n-q,D=[n,n,n+2*d,n,n,n+2*e],W=[m+d,m,m,m+e,m+d,m,m,m+e,m+d,m+d,m]; 
const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]], ep=(a,b)=>E.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
const perms=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
const tr=perms.map(g=>{
 let ans=0;
 for(let M=0;M<1<<E.length;M++){
  const r=D.slice(),L=[];let sign=1;
  for(let i=0;i<E.length;i++)if(M>>i&1){const [x,y]=E[i];r[x]-=W[i];r[y]-=W[i];L.push(ep(g[x],g[y]));if(g[x]>g[y]&&W[i]%2)sign=-sign;}
  if(r.some(x=>x<0)||L.reduce((a,i)=>a|(1<<i),0)!==M)continue;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(L[i]>L[j])sign=-sign;
  let b=new Map([[0,1]]),used=new Set();
  for(let k=0;k<6;k++)if(!used.has(k)){
   let l=k, t=0;do{if(r[l]!==r[k])throw Error("residual not fixed");used.add(l);l=g[l];t++;}while(l!==k);
   let b2=new Map;for(const [u,c] of b)for(let w=-r[k];w<=r[k];w+=2){const s=u+t*w;b2.set(s,(b2.get(s)||0)+c);}b=b2;
  }
  ans+=sign*(L.length%2?-1:1)*((b.get(0)||0)-(b.get(2)||0));
 }
 return ans;
});
const [a,b,c,h]=tr;
const sectors=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([u,v])=>(a+u*b+v*c+u*v*h)/4);
if(sectors.some(s=>!Number.isInteger(s)||s<0))throw Error("bad isotype");
return {tr,sectors}
}

const [, , qArg="1", pArg="10007", reverseArg="", floorArg="1",caseArg=""]=process.argv;
const maxQ=Number(qArg),minQ=Number(floorArg),p=Number(pArg),reverse=reverseArg==="reverse";
if(![10007,32749,65521].includes(p)||!Number.isInteger(maxQ)||maxQ<1||maxQ>5||!Number.isInteger(minQ)||minQ<1||minQ>maxQ)throw Error("expected 1..5, 10007 or 65521, [reverse], [lowest q]");
const {full}=run(p);
const result=[];
for(let q=minQ;q<=maxQ;q++)for(let n=8*q;n<8*q+8;n++)for(let delta=0;delta<=q;delta++)for(let eps=0;eps<=q;eps++){
 if(n>=Math.max(7*q+6-2*delta,6*q+Math.max(delta,eps)+4)||caseArg&&[n,delta,eps].join(",")!==caseArg)continue;const m=n-q;
 const D=[n,n,n+2*delta,n,n,n+2*eps],W=[m+delta,m,m,m+eps,m+delta,m,m,m+eps,m+delta,m+delta,m];
 const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
 E.forEach(([i,j],k)=>{for(const K of [2*q,2*q+1])if(Math.ceil((D[i]+D[j]-K)/2)!==W[k])throw Error("cutoff drift");});
 const rank=full(D,W),c=signed(n,delta,eps);
 if(rank.H.some(Boolean)||c.tr[0]!==rank.quot)throw Error("rank lower bounds have not saturated (not by itself a counterexample): "+JSON.stringify({q,n,delta,eps,rank,c}));
 result.push({q,n,delta,eps,...rank,...c}); if(typeof checkpoint==='function')checkpoint(result.at(-1));
}
const omitted=[16,24,21,10,6];if(caseArg&&result.length!==1)throw Error("requested omitted fixture not uniquely selected");if(!caseArg)for(let q=minQ;q<=maxQ;q++)if(result.filter(a=>a.q===q).length!==omitted[q-1])throw Error("omission inventory changed");
const adverse=full(Array(6).fill(4),Array(11).fill(3));if(String(adverse.dims)!=="65,187,132,20"||String(adverse.ranks)!=="0,64,112,20,0"||String(adverse.H)!=="11,0,0")throw Error("high-cutoff obstruction missing");
console.log(JSON.stringify({certified:result.length,prime:p,chart:"b=e0,c=e1",basisOrder:[2,5,0,3,4,1],adverse,rows:result}));
