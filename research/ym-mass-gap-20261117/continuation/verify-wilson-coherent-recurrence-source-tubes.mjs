import assert from 'node:assert/strict';
let colored=0,edges=0,caps=0;
for(const d of [3,4])for(const L of [4,5])for(const nt of [5,6,8])for(const lags of [[1],[2],[2,3],[1,2],[1,Math.floor(nt/2)]]){
 const lengths=[nt,...Array(d-1).fill(L)],V=lengths.reduce((a,b)=>a*b,1);
 const size=V*(d-1),adj=Array.from({length:size},()=>new Set());
 const jump=(v,i,by=1)=>{const factor=lengths.slice(0,i).reduce((a,b)=>a*b,1),x=Math.floor(v/factor)%lengths[i];return v+(((x+by)%lengths[i]+lengths[i])%lengths[i]-x)*factor;};
 const idx=(v,dir)=>v*(d-1)+dir-1;
 const add=(i,j)=>{if(i!==j){adj[i].add(j);adj[j].add(i);}};
 for(let v=0;v<V;v++){
  for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
   const links=[...(i>0?[idx(v,i),idx(jump(v,j),i)]:[]),idx(v,j),idx(jump(v,i),j)];
   for(let a=0;a<links.length;a++)for(let b=a+1;b<links.length;b++)add(links[a],links[b]);
  }
  for(let i=1;i<d;i++)for(const lag of new Set(lags))add(idx(v,i),idx(jump(v,0,-lag),i));
 }
 const K=6*(d-1)+2*new Set(lags).size+1,C=new Int16Array(size).fill(-1);
 for(let i=0;i<size;i++){
  assert.ok(adj[i].size<=K-1);
  const occupied=new Set([...adj[i]].map(j=>C[j]));
  let c=0;while(occupied.has(c))c++;C[i]=c;assert.ok(c<K);colored++;
 }
 for(let i=0;i<size;i++)for(const j of adj[i]){assert.ok(C[i]!==C[j]);edges++;}
}
function integral(k,r){
 let s=0,N=4000;for(let i=1;i<=N;i++){const z=(i-.5)*r/N;s+=Math.sin(z)**2*Math.exp(-2*k*Math.sin(z/2)**2)*r/N;}return s;
}
for(const beta of [2,3,10,40,150,500,3000])for(const eps of [.15,.4,.8,1.2,2,3]){
 const r=Math.min(Math.PI,eps/Math.sqrt(beta));let p=0;
 for(const scale of [0,.2,1,2,4,6]){
  const k=scale*beta,p2=integral(k,r)/integral(k,Math.PI);
  assert.ok(p2>=p-5e-11&&p2<=1+5e-11);p=p2;caps++;
 }
}
console.log({colored,edges,caps});
