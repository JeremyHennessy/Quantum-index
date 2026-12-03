import assert from 'node:assert/strict';
const P=(r,x)=>[.5*((1+r)*x[0]+(1-r)*x[1]),.5*((1-r)*x[0]+(1+r)*x[1])],sub=(x,y)=>x.map((v,i)=>v-y[i]),add=(x,y)=>x.map((v,i)=>v+y[i]),sup=x=>Math.max(...x.map(Math.abs));
let count=0;
for(let k=0;k<256;k++){
 const N=4+k%17,r=Array.from({length:N},(_,j)=>Math.exp(-.015*(j+1)**2)),w=Array.from({length:N},(_,j)=>.8+.19*Math.cos(.12*k+j));
 let a=[1,-1],b=[1,-1],terms=[0,0];
 for(let j=0;j<N;j++){
  a=P(r[j],a);
  let diff=sub(P(r[j],b),P(w[j],b));
  const epsilon=sup(P(r[j],b))+(j+1<N?sup(P(r[j+1],P(w[j],b))):sup(P(w[j],b)));
  for(let l=j+1;l<N;l++)diff=P(r[l],diff);
  assert.ok(sup(diff)<=epsilon+1e-13);count++;
  terms=add(terms,diff);b=P(w[j],b);
 }
 assert.ok(sup(sub(sub(a,b),terms))<1e-12);count++;
}
console.log(count+" tail contraction and exact telescope checks passed");
