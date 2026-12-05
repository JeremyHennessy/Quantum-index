// Exact finite-field diagnostic: not a characteristic-zero rank certificate.
import assert from 'node:assert/strict';
const all=[0,1,2,3,4,5], pairs=a=>a.flatMap((i,k)=>a.slice(k+1).map(j=>[i,j]));
const E=pairs(all), find=(i,j)=>E.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const cuts=[...E,...pairs(all.slice(1)).map(x=>[0,...x])], ones=()=>E.map(()=>0);
const box=(a,b)=>Array.from({length:Math.min(a,b)+1},(_,i)=>Math.abs(a-b)+2*i);
function multiplicity(labels){
 let m=new Map([[0,1]]);
 for(const n of labels){const v=new Map;for(const [a,c] of m)for(const b of box(a,n))v.set(b,(v.get(b)||0)+c);m=v;}
 return m;
}
function basis(n,S,K){
 const ord=[...S,...all.filter(i=>!S.includes(i))], out=[];
 function gen(i,stack,exps){
  if(i===6){if(!stack.length)out.push(exps);return;}
  const a=ord[i],N=n[a];
  for(let r=0;r<=Math.min(N,stack.length);r++){
   const l=stack.length-r,depth=l+N-r;
   if(depth>ord.slice(i+1).reduce((s,b)=>s+n[b],0)||(i===S.length-1&&depth>K))continue;
   const e=[...exps],ss=stack.slice(0,l);
   for(const j of stack.slice(l))e[find(a,j)]++;
   for(let j=0;j<N-r;j++)ss.push(a);
   gen(i+1,ss,e);
  }
 }
 gen(0,[],ones());
 const a=multiplicity(S.map(i=>n[i])),b=multiplicity(all.filter(i=>!S.includes(i)).map(i=>n[i]));
 assert.equal(out.length,[...a].reduce((v,[j,c])=>v+(j<=K?c*(b.get(j)||0):0),0));
 return out;
}
function graph(d){
 const g=ones();d=[...d];
 for(;;){
  const [i,j]=[...all].sort((a,b)=>d[b]-d[a]);
  if(!d[i])return g;
  assert(d[j]>0);g[find(i,j)]++;d[i]--;d[j]--;
 }
}
const J=1009, key=[1,64,4096,0,0,0];
function rank(cols){
 const piv=new Map;
 const inv=x=>{let y=1;while((y*x)%J!==1)y++;return y;};
 const mon=e=>{
  let v=new Map([[0,1]]);
  for(let k=0;k<E.length;k++){
   const [i,j]=E[k];if(j===5)continue;
   for(let l=0;l<e[k];l++){
    const w=new Map;
    const add=(i,d)=>{const v=((w.get(i)||0)+d)%J;if(v)w.set(i,v);else w.delete(i);};
    for(const [a,c] of v){if(j!==4)add(a+key[j],c);add(a+key[i],J-c);}
    v=w;
   }
  }
  return v;
 };
 for(const e of new Map(cols.map(e=>[e.join(),e])).values()){
  const v=mon(e);
  while(v.size){
   const a=Math.min(...v.keys()),c=v.get(a);
   if(!piv.has(a)){const u=inv(c);for(const [i,b] of v)v.set(i,b*u%J);piv.set(a,v);break;}
   for(const [i,b] of piv.get(a)){
    const x=((v.get(i)||0)-c*b)%J;
    if(x)v.set(i,x<0?x+J:x);else v.delete(i);
   }
  }
 }
 return piv.size;
}
const cases=[
 [[2,2,2,2,2,2],[1,2,2,2,2,3],0,1],
 [[3,3,3,3,3,3],[2,3,3,3,3,4],1,1],
 [[0,0,0,0,0,0],[1,1,0,0,0,0],0,1],
 [[0,3,1,1,1,0],[1,2,2,0,0,1],0,0],
 [[1,1,2,2,3,3],[2,1,1,3,3,2],1,2]
];
for(const [a,b,K,L] of cases){
 const h=Math.max(...all.map(i=>Math.abs(a[i]-b[i])));
 const c=all.map(i=>Math.max(a[i],b[i])+h);
 if(c.reduce((s,t)=>s+t,0)%2)c[0]++;
 const g=[a,b].map(x=>graph(c.map((k,i)=>k-x[i])));
 const src=[[],[]],tar=[];let budget=[0,0];
 let inclusions=0;
 for(const S of cuts){
  const q=g.map(x=>E.reduce((s,[i,j],k)=>s+(S.includes(i)!==S.includes(j)?x[k]:0),0));
  const X=[basis(a,S,K),basis(b,S,L)],Y=basis(c,S,Math.max(K+q[0],L+q[1]));
  tar.push(...Y);
  for(let j=0;j<2;j++){
   src[j].push(...X[j]);budget[j]+=Y.length-X[j].length;
   const embed=X[j].map(e=>e.map((x,i)=>x+g[j][i]));
   assert.equal(rank([...Y,...embed]),Y.length);
   inclusions++;
  }
 }
 const r=rank(tar), rr=src.map(rank);
 for(let j=0;j<2;j++)assert(r>=rr[j]&&r-rr[j]<=budget[j]);
 console.log({a,b,common:c,rr,r,budget,inclusions});
}

