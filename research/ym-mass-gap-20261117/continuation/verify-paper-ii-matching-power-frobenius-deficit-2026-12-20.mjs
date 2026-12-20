// Exact Gaussian-integer witnesses for six matching powers. Run with node.
const M=(a)=>a.length===0?[[]]:a.slice(1).flatMap(j=>M(a.slice(1).filter(x=>x!==j)).map(m=>[[a[0],j],...m]));
const m=M([0,1,2,3,4,5]);const Z=(r,i=0n)=>[BigInt(r),i],one=Z(1),zero=Z(0);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],sq=a=>a[0]*a[0]+a[1]*a[1];
const br=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
const basis=[[one,zero],[zero,one],[one,one],[one,Z(-1)],[one,Z(0,1n)],[one,Z(0,-1n)]];
const product=(z,M)=>M.reduce((a,[i,j])=>mul(a,br(z[i],z[j])),one);
let checks=0;function ok(x){if(!x)throw Error('check '+checks);checks++}
ok(m.length===15);
for(const [i,P] of m.entries()){
 const z=[];P.flat().forEach((v,j)=>z[v]=basis[j]);const val=m.map(Q=>product(z,Q));
 ok(sq(val[i])===16n);
 for(const [j,Q] of m.entries())if(i!==j)ok(sq(val[j])<=4n);
 // Normalization of all six columns is identical for all entries in a row.
 for(let k=4;k<=18;k++)ok(val.reduce((s,x,j)=>s+(i===j?0n:sq(x)**BigInt(k)),0n)<16n**BigInt(k));
}
function pol(Q){let t=new Map([[0,1]]);for(const [i,j] of Q){let s=new Map();for(const [x,v] of t){for(const [y,d] of [[x+(1<<i),v],[x+(1<<j),-v]])s.set(y,(s.get(y)??0)+d)}t=s}return t}
function rank(cols,p){
 const norm=x=>((x%p)+p)%p,P=new Map();
 for(let a of cols){a=Array.from(a);for(let r=0;r<a.length;r++){
  if(!a[r])continue;const w=P.get(r);if(w){const x=a[r];for(let j=r;j<a.length;j++)a[j]=norm(a[j]-x*w[j]);}
  else{let x=1;while(norm(a[r]*x)!==1)x++;for(let j=r;j<a.length;j++)a[j]=norm(a[j]*x);P.set(r,a);break;}
 }}return P.size;
}
const polys=m.map(pol);
for(const p of [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){
 const cols=polys.map(x=>Array.from({length:64},(_,i)=>(((x.get(i)??0)+p)%p)));
 ok(rank(cols,p)===5);
}
// Squared diagonal domination is not the proof: use |off|/|diag| <= 1/2
// and certify the correct absolute row criterion separately.
for(let k=4;k<=32;k++)ok(14n<2n**BigInt(k));
console.log(checks+' exact checks');
