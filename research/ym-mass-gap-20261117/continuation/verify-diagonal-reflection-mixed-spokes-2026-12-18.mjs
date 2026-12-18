
const insist=(b)=>{if(!b)throw Error('verification failed');};let checks=0;
for(let n=1;n<=8;n++)for(let x=-n;x<=n;x++)for(let y=-n;y<=n;y++)for(let z=0;z<3;z++)for(const [i,j] of [[0,1],[0,2],[1,2]]){
 const u=[x,y,z],step=(p,k)=>p.map((v,l)=>v+Number(l===k)),r=p=>[p[1],p[0],p[2]],d=p=>p[0]-p[1];
 const a=step(u,i),b=step(u,j),w=step(a,j);
 if(w[0]>n||w[1]>n||w[2]>2)continue;
 const ds=[u,a,b,w].map(d);if(Math.min(...ds)<0&&Math.max(...ds)>0){
 insist(i===0&&j===1&&d(u)===0&&d(w)===0&&r(a).join()===b.join());checks++;
 }
}
const P=1009,q=x=>(x%P+P)%P;
function mons(d,m){return m===1?[[d]]:Array.from({length:d+1},(_,j)=>mons(d-j,m-1).map(x=>[j,...x])).flat();}
function H(as,bs,d,r){
 const M=mons(d,5),I=new Map(M.map((e,i)=>[e.join(),i])),rows=new Map();
 const gens=as.flatMap((a,k)=>[[k+1,a,false],[k+1,bs[k],true]]);
 if(r!==null)gens.push([0,r,false]);
 for(const [i,k,mixed] of gens)if(k<=d)for(const e of mons(d-k,5)){
  const row=new Int32Array(M.length);let c=1;
  for(let j=0;j<=(mixed?k:0);j++){const g=e.slice();g[i]+=k-j;g[0]+=j;row[I.get(g.join())]+=j%2?-c:c;c=c*(k-j)/(j+1);}
  for(let l=0;l<row.length;l++)if(row[l]){
   const v=q(row[l]);if(!v)continue;
   const h=rows.get(l);if(!h){rows.set(l,{row,v});break;}
   for(let u=l;u<row.length;u++)row[u]=q(v*h.row[u]-h.v*row[u]);
  }
 }
 return M.length-rows.size;
}
const fixtures=[[[1,2,3,2],[3,3,2,2]],[[2,2,2,2],[2,2,2,2]],[[2,3,2,3],[3,2,3,2]],[[1,1,3,2],[2,3,2,3]],[[3,2,1,2],[1,3,3,1]]];
for(const [a,b] of fixtures)for(const r of [null,1,2,3,4,5]){
 const L=a.map((v,i)=>Math.min(v,b[i])),S=a.map((v,i)=>v+b[i]-1);let top=-1;
 for(let d=0;d<=7;d++){
 let expect=0;for(let i=0;i<L[0];i++)for(let j=0;j<L[1];j++)for(let k=0;k<L[2];k++)for(let l=0;l<L[3];l++){
 const J=[i,j,k,l],s=i+j+k+l,t=Math.min(...S.map((v,u)=>v-2*J[u]));
 if(r!==null&&r<=d-s&&d-s<t)top=d;
 expect+=Number(d>=s&&d-s<Math.min(r??Infinity,t));
 }
 insist(H(a,b,d,r)===expect);checks++;
 }
 if(r!==null){
 const E=[];for(let t=r+1;t<=Math.min(...S);t++)E.push(t-1+L.reduce((z,m,i)=>z+Math.min(m-1,Math.floor((S[i]-t)/2)),0));
 insist(top===Math.max(-1,...E));checks++;
 }
}
console.log('PASS '+checks+' exact geometry, modular rank and support comparisons');