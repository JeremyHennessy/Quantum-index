import assert from 'node:assert/strict';
let checks=0; const ck=(x,y)=>{assert.deepEqual(x,y);++checks};
const e=[0,1,2,3,4,5].map(i=>16**(5-i));
const all=[0,1,2,3,4,5].flatMap(i=>[0,1,2,3,4,5].filter(j=>i<j).map(j=>[i,j]));
const key=([i,j])=>i*8+j;
function mult(A,B){const z=new Map;for(const [u,c] of A)for(const [v,d] of B)z.set(u+v,(z.get(u+v)||0n)+c*d);
 for(const [u,c] of z)if(!c)z.delete(u);return z;}
const br=([i,j])=>new Map([[e[i],1n],[e[j],-1n]]);
const product=t=>t.reduce((A,B)=>mult(A,br(B)),new Map([[0,1n]]));
const D=product(all), lead=5*e[0]+4*e[1]+3*e[2]+2*e[3]+e[4];
ck(D.get(lead),1n);ck(D.size,720);
const alphas=k=>e.map(x=>Math.floor(k/x)%16);
function scale(P,q){return [...P].map(([k,v])=>[alphas(k).map(j=>j*q),v]);}
function embedAndExtract(H,L,ell,mod){
 const leadV=alphas(lead);const found=new Map;
 for(const [h,c] of H)for(const [l,d] of L){
  const k=h.map((t,i)=>t+l[i]);checks++;
  if(!k.every((t,i)=>t%ell===leadV[i]))continue;
  const a=k.map((t,i)=>(t-leadV[i])/ell).join(',');
  found.set(a,((found.get(a)||0n)+c*d)%mod);
 }
 return [...found.entries()].filter(([,t])=>t!==0n).sort();
}
for(const U of all.filter(([i])=>i>0).map(ij=>[0,...ij])){
 const V=[0,1,2,3,4,5].filter(j=>!U.includes(j));
 const is=(A,i)=>A.includes(i);
 const f=all.filter(([i,j])=>(is(U,i)&&is(U,j))||(is(V,i)&&is(V,j)));
 const F=product(f), L0=all.filter(a=>!f.some(b=>key(a)===key(b)));
 const Gs=[F];
 for(const i of U)for(const a of V){
  const b=U.filter(j=>j!==i), d=V.filter(j=>j!==a), cross=[Math.min(i,a),Math.max(i,a)];
  Gs.push(product([b,b,d,d,cross,cross]));
 }
 for(const G of Gs){
  const H=mult(product(L0),G), N=mult(D,G), rebuilt=mult(H,F);
  ck(rebuilt.size,N.size);for(const [k,v] of N)ck(rebuilt.get(k),v);
  for(const [k] of H)ck(alphas(k).every(j=>j<=5),true);
  const synthetic=[[[1,2,0,0,1,1],1n],[[2,0,1,1,0,0],-3n]];
  for(const [ell,mod] of [[7,7n],[9,3n],[8,4n]]){
   const c=(H.get(lead)||0n);
   const target=synthetic.map(([h,q])=>[h.join(','),c*q%mod]).filter(([,q])=>q!==0n).sort();
   ck(embedAndExtract(synthetic.map(([h,q])=>[h.map(x=>x*ell),q]),scale(H,1),ell,mod),target);
  }
 }
}
console.log(checks+' exact literal coefficient, residue extraction, and boundary checks');
