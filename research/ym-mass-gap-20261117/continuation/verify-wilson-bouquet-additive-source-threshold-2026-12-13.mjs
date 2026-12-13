import assert from "node:assert/strict";
function tuples(n,r,pos=0,p=[]){
 if(!r)return [p];
 return Array.from({length:n-pos-r+1},(_,i)=>i+pos).flatMap(i=>tuples(n,r-1,i+1,[...p,i]));
}
function elem(a,b,l){
 const i=Math.min(a,b)+l;
 return Math.abs(a-b)===1 ? Math.sqrt((i-l+1)*(i+l+2)/((i+1)*(i+2)))/2:0;
}
const swap=(p,i,j)=>p.map((x,k)=>k===i?p[j]:k===j?p[i]:x);
function det(m){
 if(m.length===0)return 1;
 return m[0].reduce((s,a,i)=>s+(i%2?-1:1)*a*det(m.slice(1).map(row=>row.filter((_,j)=>j!==i))),0);
}
const mult=(a,b)=>a.map((row,i)=>b[0].map((_,j)=>row.reduce((s,x,k)=>s+x*b[k][j],0)));
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
function exp(a,t){
 let acc=eye(a.length), term=acc;
 for(let k=1;k<55;k++){term=mult(term,a).map(row=>row.map(x=>x*t/k));acc=acc.map((row,i)=>row.map((x,j)=>x+term[i][j]));}
 return acc;
}
let wedgeGraphs=0,moves=0,compounds=0,irreducibility=0,ratios=0,spectator=0,ordering=0,zero=0;
for(let n=3;n<=7;n++)for(let r=1;r<=n;r++)for(const l of [0,1,3]){
 const all=tuples(n,r), J=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>elem(i,j,l))), K=all.map(row=>all.map(col=>{
  let val=0;
  for(let i=0;i<r;i++)for(let j=0;j<r;j++){
   if(row.filter((_,k)=>k!==i).join(",")!==col.filter((_,k)=>k!==j).join(","))continue;
   val+=((-1)**(i+j))*J[row[i]][col[j]];
  }
  assert.ok(val>=0);
  if(val>0)moves++;return val;
 }));
 const seen=new Set([0]), q=[0];while(q.length){let i=q.pop();K[i].forEach((x,j)=>{if(x>0&&!seen.has(j)){seen.add(j);q.push(j);}});}
 assert.equal(seen.size,all.length);irreducibility++;
 if(n<=5){
  const A=exp(J,0.7), C=exp(K,0.7);
  for(let i=0;i<all.length;i++)for(let j=0;j<all.length;j++){
   assert.ok(C[i][j]>0);
   const d=det(all[i].map(a=>all[j].map(b=>A[a][b])));
   assert.ok(Math.abs(d-C[i][j])<1e-12);compounds++;
  }
 }
 wedgeGraphs++;
}
function bess(n,b){let t=1;for(let i=1;i<=n;i++)t*=b/(2*i);
 let a=t;for(let k=1;k<500;k++){t*=b*b/(4*k*(k+n));a+=t;if(t<a*1e-16)break;}return a;}
for(const b of [0.3,1,3,9,15,30])for(let n=1;n<=50;n++){
 const q=bess(n+1,b)/bess(n,b);
 assert.ok(q<1&&q<=b/(2*(n+1))+1e-13);ratios++;
}
const configs=[];
for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(let l=0;l<4;l++)configs.push([j,k,l]);
const E=(i,m)=>((i+1)*17+i*i)/(5+m);
for(const x of configs)for(const y of configs){
 const dif=x.map((z,i)=>z!==y[i]?i:-1).filter(i=>i>=0);
 const selected=dif.length<=1;
 if(!selected){zero++;continue;}
 if(dif.length===0)continue;
 const i=dif[0], one=E(y[i],i)-E(x[i],i);
 assert.ok(Math.abs(y.reduce((s,z,j)=>s+E(z,j)-E(x[j],j),0)-one)<1e-12);
 assert.ok(Math.abs(one)>1);spectator++;
}
for(const b of [0.3,1,3,9,15,30])for(const g of [0,0.2,1,3,10]){
 const n=Math.max(0,Math.ceil(b*Math.exp((2*g+1)/4)/2));
 assert.ok(4*Math.log(2*(n+2)/b)-2*g>=1);
 ordering++;
}
console.log(JSON.stringify({wedgeGraphs,moves,compounds,irreducibility,ratios,spectator,ordering,zero}));
