// node verify-wilson-rotated-vacuum-adjoint-and-frobenius-lift-2026-12-19.mjs
const q=(n,d=1n)=>[n,d]; const mul=([n,d],[a,b])=>q(n*a,d*b);
const add=([n,d],[a,b])=>q(n*b+a*d,d*b);
const sub=(a,[n,d])=>add(a,q(-n,d)), div=(a,[n,d])=>mul(a,q(d,n));
const eq=([n,d],[a,b])=>n*b===a*d, pos=([n,d])=>n*d>0n;
const zero=q(0n), one=q(1n), half=q(1n,2n);
const check=(x,msg)=>{if(!x)throw Error(msg)};
let native=0,lift=0;
for(let M=3n;M<=37n;M++)for(let i=1n;i<M;i++)for(let j=1n;j<i;j++){
  const u=q(i,M),v=q(j,M),onePlusU=add(one,u),onePlusV=add(one,v);
  const uv=add(u,v),vu=sub(v,u),om=sub(one,u);
  // Direct first derivative of the matrix element of J=T'/lambda:
  // T'', followed by first derivatives of the right and left eigenvectors.
  const j01=mul(onePlusU,half), j12=mul(uv,half);
  const t2=mul(add(onePlusV,add(u,u)),q(1n,4n));
  const d0=div(j01,om), d2=div(j12,vu);
  const direct=add(t2,add(mul(j12,d0),mul(j01,d2)));
  const delta=sub(v,mul(u,u));
  const compressed=mul(mul(onePlusV,half),div(delta,mul(om,vu)));
  check(eq(direct,compressed),"two-sided eigenvector check");native++;
  check(eq(delta,zero)?eq(direct,zero):pos(delta)!==pos(direct),"sign or exact cancellation");native++;
}
for(let d=2n;d<=39n;d++){
 const u=q(1n,d),v=mul(u,u);
 check(eq(add(div(mul(add(one,u),half),sub(one,u)),div(mul(add(u,v),half),sub(v,u))),zero),"quadratic comparison cancels");
 native++;
}
function matching(vertices){
 if(!vertices.length)return [[]];
 const [h,...t]=vertices;
 return t.flatMap((w,k)=>matching(t.filter((_,j)=>j!==k)).map(m=>[[h,w],...m]));
}
const matchings=matching([0,1,2,3,4,5]),rows=[];
for(const m of matchings){
 check(m.length===3 && m[0][0]===0 && m[0][1]>=1 && m[0][1]<=5,"literal X cut");lift++;
 let r=new Array(64).fill(0);
 for(let mask=0;mask<8;mask++){
  let word=0,sign=1;m.forEach(([i,j],k)=>{const bit=(mask>>k)&1;word|=1<<(bit?i:j);if(bit)sign=-sign;});r[word]+=sign;
 }
 rows.push(r);
}
for(const p of [2,3,5,7,11,17]){
 const a=rows.map(r=>r.map(x=>(x+p)%p));let rank=0;
 for(let j=0;j<64;j++){
  const k=a.findIndex((r,i)=>i>=rank&&r[j]);if(k<0)continue;
  [a[rank],a[k]]=[a[k],a[rank]];
  const inv=Array.from({length:p},(_,i)=>i).find(i=>i*a[rank][j]%p===1);
  for(let i=rank+1;i<a.length;i++) {
   const scale=a[i][j]*inv%p;
   for(let l=j;l<64;l++)a[i][l]=(a[i][l]-scale*a[rank][l]+p*p)%p;
  }
  rank++;
 }
 check(rank===5,"five-dimensional multilinear input");lift++;
}
console.log({native,lift});
