import assert from 'node:assert/strict';
const choose=(p,r)=>{if(r<0||r>p)return 0;let a=1;for(let k=1;k<=r;k++)a=a*(p-k+1)/k;return a};
const inv=(x,P)=>{for(let y=1;y<P;y++)if(y*x%P===1)return y;throw Error('singular pivot')};
function codim(p,q,r,P,q2=null,p2=null){
 const rows=Math.min(q+1,p), cols=Math.max(0,Math.min(q-p+1,p));
 const rows2=q2===null?1:Math.min(q2+1,p2), cols2=q2===null?0:Math.max(0,Math.min(q2-p2+1,p2));
 const dim=rows*rows2*r, vectors=[];
 const first=(power,N,M,res)=>{for(let k=0;k<M;k++)for(let t=0;t<r;t++){
  const v=[];
  for(let i=k;i<N;i++){
   const d=t+power-i+k;
   if(d<r)v.push([i,d,(d-t)%2? -choose(power,i-k):choose(power,i-k)]);
  }
  res(v);
 }};
 // Raw polynomial monomial presentation in the D-thickening; no Smith reductions.
 first(p,rows,cols,v=>{for(let j=0;j<rows2;j++){
  const a=new Int32Array(dim);
  for(const [i,d,b] of v)a[(i*rows2+j)*r+d]=(b%P+P)%P;
  vectors.push(a);
 }});
 if(q2!==null)first(p2,rows2,cols2,v=>{for(let i=0;i<rows;i++){
  const a=new Int32Array(dim);
  for(const [j,d,b] of v)a[(i*rows2+j)*r+d]=(b%P+P)%P;
  vectors.push(a);
 }});
 const basis=new Map();
 for(const v of vectors){
  for(let i=0;i<dim;i++)if(v[i]){
   if(!basis.has(i)){const z=inv(v[i],P);for(let j=i;j<dim;j++)v[j]=v[j]*z%P;basis.set(i,v);break;}
   const a=basis.get(i),c=v[i];for(let j=i;j<dim;j++)v[j]=(v[j]-c*a[j]+P*P)%P;
  }
 }
 return dim-basis.size;
}
function list(p,q){
 const rows=Math.min(q+1,p),cols=Math.max(0,Math.min(q-p+1,p));
 return Array.from({length:rows},(_,i)=>i<cols?2*i+1:Infinity);
}
let singles=0,doubles=0;
for(let p=1;p<=9;p++)for(let q=0;q<=2*p+1;q++)for(let r=1;r<=2*p+2;r++){
 assert.equal(codim(p,q,r,1009),list(p,q).reduce((x,e)=>x+Math.min(r,e),0),[p,q,r]);++singles;
}
for(let p=1;p<=4;p++)for(let k=1;k<=4;k++)for(let q=0;q<2*p;q++)for(let v=0;v<2*k;v++)for(let r=1;r<=7;r++){
 const theory=list(p,q).flatMap(e=>list(k,v).map(t=>Math.min(r,e,t))).reduce((a,b)=>a+b,0);
 assert.equal(codim(p,q,r,1009,v,k),theory,[p,k,q,v,r]);++doubles;
}
assert.deepEqual([1,2,3,4].map(r=>codim(2,3,r,2)),[2,4,4,4]);
assert.deepEqual([1,2,3,4].map(r=>codim(2,3,r,1009)),[2,3,4,4]);
console.log(singles+' single-leaf and '+doubles+' double-leaf raw thickening ranks, with the characteristic-two obstruction');

