import assert from 'node:assert/strict';
const P=1000003,mod=x=>((x%P)+P)%P;
function pow(a,n){let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a))if(n%2)r=mod(r*a);return r}
const edges=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
const cuts=Array.from({length:62},(_,k)=>k+1).filter(m=>{const n=[0,1,2,3,4,5].filter(i=>m>>i&1).length;return n===2||n===3&&(m&1)});
for(const [n,K,exactExcluded] of [[3,0,29],[4,1,55],[5,1,91],[6,1,80]]){
 const st=Array.from({length:6},(_,i)=>(n+1)**i),e=n+1,rems=Array(6).fill(n),g=Array(15).fill(0),b=new Map(),moves=[];
 function plus(v,key,x){const a=mod((v.get(key)||0)+x);if(a)v.set(key,a);else v.delete(key)}
 function reduce(w,add){const v=new Map(w);
  while(v.size){let k=Infinity;for(const j of v.keys())k=Math.min(k,j);const c=v.get(k),r=b.get(k);
   if(!r){if(add){const d=pow(c,P-2);for(const [j,a] of v)v.set(j,mod(a*d));b.set(k,v)}return true}
   for(const [j,a] of r)plus(v,j,-a*c);
  }return false
 }
 function act(v){const out=new Map();for(const [k,x] of v){
  const a=k%e,c=Math.floor(k/e)%e,h=2*n-2*a-2*c;
  const j=u=>(u+1)*(n-u)+u*(n-u+1);
  plus(out,k,x*(h*h+2*(j(a)+j(c))));
  if(a>0&&c<n)plus(out,k-st[0]+st[1],4*x*a*(n-c));
  if(c>0&&a<n)plus(out,k+st[0]-st[1],4*x*c*(n-a));
 }return out}
 function record(){
  if(!cuts.some(m=>edges.reduce((c,[i,j],l)=>c+g[l]*(((m>>i)^(m>>j))&1),0)<=K))return;
  let a=new Map([[0,1]]);
  for(const [l,[i,j]] of edges.entries())for(let m=0;m<g[l];m++){
   const b=new Map();for(const [k,x] of a){plus(b,k+st[j],x);plus(b,k+st[i],-x)}a=b
  }
  if(reduce(a,true))moves.push(act(a));
 }
 function rec(k){
  if(k===15){if(rems.every(x=>x===0))record();return}
  const [i,j]=edges[k];
  for(let c=0;c<=Math.min(rems[i],rems[j]);c++){
   if(j===5&&c!==rems[i])continue;
   g[k]=c;rems[i]-=c;rems[j]-=c;
   rec(k+1);rems[i]+=c;rems[j]+=c;
  }
 }
 rec(0);assert.equal(b.size,exactExcluded);
 const witness=moves.find(a=>reduce(a,false));assert(witness,'nonzero Casimir leakage');
 console.log(JSON.stringify({n,K,rank:b.size,augmentedRank:b.size+1,prime:P}));
}
