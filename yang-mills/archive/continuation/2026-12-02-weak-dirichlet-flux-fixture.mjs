/* Fixed-boundary gauge forest and relative curl checks; no Gibbs simulation. */
const assert=(ok,m)=>{if(!ok)throw Error(m);};
const shift=(x,j,a=1)=>x.map((z,i)=>z+(i===j?a:0));
const key=(x,j)=>x.join(",")+":"+j;
function* vertices(n){for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=0;c<=n;c++)for(let d=0;d<=n;d++)yield [a,b,c,d];}
const prime=257;
const mod=x=>((x%prime)+prime)%prime;
const inv=x=>{for(let q=1;q<prime;q++)if(x*q%prime===1)return q;throw Error('zero pivot');};
for(const n of [2,3,4]){
 const strict=x=>x.every(v=>0<v&&v<n), closed=x=>x.every(v=>0<=v&&v<=n);
 const slots=new Map(), trees=new Set(), all=[];
 const phi=(x,j,e)=>j===0?e*x[1]:0;
 for(const x of vertices(n))for(let j=0;j<4;j++){
  const y=shift(x,j);
  if(!closed(y)||(!strict(x)&&!strict(y)))continue;
  all.push([x,j]);
  const q=key(x,j);
  if(j===1&&strict(y))trees.add(q);else slots.set(q,slots.size);
 }
 assert(trees.size===(n-1)**4,"exact forest gauge dimension");
 for(const [x,j] of all){
  let sr=0,si=0;
  for(let k=0;k<4;k++)if(k!==j)for(const d of [-1,1]){
   const v=shift(x,k,d);
   assert(closed(v)&&closed(shift(v,j)),"active staple stays in the box");
   // Exterior path from x to x+e_j first takes d k-step, then +j, then −d k.
   const q=d===1?phi(x,k,.173)+phi(v,j,.173)-phi(shift(x,j),k,.173):
      -phi(v,k,.173)+phi(v,j,.173)+phi(shift(v,j),k,.173);
   const a=q-phi(x,j,.173);
   sr+=Math.cos(a);si+=Math.sin(a);
  }
  assert(Math.abs(si)<1e-13&&Math.abs(sr-(j<2?4+2*Math.cos(.173):6))<1e-13,"exact conditional mode");
 }
 const pivots=new Map();
 for(const x of vertices(n))for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const a=shift(x,i),b=shift(x,j);if(!closed(shift(a,j)))continue;
  const row=new Uint16Array(slots.size);
  for(const [u,k,s] of [[a,j,1],[x,j,-1],[b,i,-1],[x,i,1]]){
   const d=slots.get(key(u,k));if(d!==undefined)row[d]=mod(row[d]+s);
  }
  for(let k=0;k<row.length;k++){
   if(row[k]===0)continue;
   if(pivots.has(k)){
    const b=pivots.get(k),t=row[k];
    for(let j=k;j<row.length;j++)row[j]=mod(row[j]-t*b[j]);
   }else{
    const t=inv(row[k]);for(let j=k;j<row.length;j++)row[j]=mod(row[j]*t);
    pivots.set(k,row);break;
   }
  }
 }
 assert(pivots.size===slots.size,"relative curl has no residual zero mode");
 console.log(JSON.stringify({n,active:all.length,nonTree:slots.size,rank:pivots.size}));
}
