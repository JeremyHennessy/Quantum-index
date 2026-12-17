import assert from 'node:assert/strict';
const slots=[0,1,2,3,4,5], E=[...[2,3,4,5].map(i=>[0,i]),...[2,3,4,5].map(i=>[1,i]),[2,3],[2,4]], m=7;
const key=i=>16**(i-2);
function add(M,k,v){const a=(M.get(k)||0n)+v;if(a)M.set(k,a);else M.delete(k);}
function mul(x,y){const z=new Map;for(const [i,a] of x)for(const [j,b] of y)add(z,i+j,a*b);return z;}
function edge(i,j){if(i>j)return new Map([...edge(j,i)].map(([k,v])=>[k,-v]));
 if(i===0&&j===1)return new Map([[0,1n]]);
 if(i===0)return new Map([[key(j),1n]]);
 if(i===1)return new Map([[0,-1n]]);
 return new Map([[key(j),1n],[key(i),-1n]]);
}
function* polys(d,order,step=0,pending=[],p=new Map([[0,1n]])){
 if(step===order.length){if(!pending.length)yield p;return;}
 const v=order[step],n=d[v],rem=order.slice(step+1).reduce((a,j)=>a+d[j],0);
 if(n<0)return;
 let pp=p;
 for(let i=0;i<=Math.min(n,pending.length);i++){
  if(i)pp=mul(pp,edge(pending[pending.length-i],v));
  if(pending.length+n-2*i>rem)continue;
  yield* polys(d,order,step+1,pending.slice(0,pending.length-i).concat(Array(n-i).fill(v)),pp);
 }
}
function count(d){let v=[1];for(const n of d){const a=Array(v.length+n).fill(0);for(let i=0;i<v.length;i++)for(let j=0;j<=n;j++)a[i+j]+=v[i];v=a;}const h=(v.length-1)/2;return v[h]-(v[h-1]||0);}
function power(a,n){let p=new Map([[0,1n]]);for(let i=0;i<n;i++)p=mul(p,a);return p;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;}
function factor(M){let g=0n;for(const x of M.values()){g=gcd(g,x);if(g===1n)return;}if(g>1n)for(const[k,v]of M)M.set(k,v/g);}
function pivots(columns,P=new Map){
 for(const col of columns){const M=new Map(col);while(M.size){
  let k=-1;for(const z of M.keys())if(z>k)k=z;
  const a=M.get(k),p=P.get(k);
  if(!p){factor(M);P.set(k,M);break;}
  const b=p.get(k),g=gcd(a,b);
  for(const [j,v] of M)M.set(j,v*(b/g));
  for(const [j,v] of p)add(M,j,-v*(a/g));factor(M);
 }}
 return P;
}
const order=process.argv.includes('alternate')?[5,3,1,2,0,4]:[0,2,4,1,5,3],orig=[8,8,8,8,8,8],U=[...polys(orig,order)];
const central=[...polys([1,1,8,8,8,8],order)];
function counted(d){const p=[...polys(d,order)];if(p.length!==count(d))throw Error('basis count');return p;}
function ideal(D){return E.flatMap(([i,j])=>{const d=D.slice();d[i]-=m;d[j]-=m;const b=counted(d),p=power(edge(i,j),m);return b.map(q=>mul(p,q));});}
function box(p){return new Map([...p].filter(([k])=>[0,1,2,3].every(i=>((k>>(4*i))&15)>=2&&((k>>(4*i))&15)<=6)));}
const source=ideal(orig),I=pivots(source),span=I.size,full=pivots(central,new Map(I)).size;
const K=pivots(source.map(box)),rbox=K.size,uchart=pivots(U.map(box),new Map(K)).size-rbox,cchart=pivots(central.map(box),new Map(K)).size-rbox;
const result={ambient:U.length,rank10:span,rank11:full,chartIdeal:rbox,chartU:uchart,chartCentral:cchart,centralImage:full-span,centralHidden:full-span-cchart};
assert.deepEqual(result,{ambient:369,rank10:230,rank11:251,chartIdeal:36,chartU:49,chartCentral:21,centralImage:21,centralHidden:0});
console.log(result);
const filtration=[];
for(let j=0;j<=8;j++){
 const D=orig.map((n,i)=>i<2?n+j:n);
 const p=pivots(ideal(D)),a=p.size,b=pivots(U,new Map(p)).size;filtration.push([j,a,b,b-a]);console.log(filtration.at(-1));
 if(b-a===uchart)break;
}

assert.deepEqual(filtration,[[0,230,369,139],[1,300,405,105],[2,355,433,78],[3,393,454,61],[4,417,469,52],[5,430,479,49]]);
