import assert from "node:assert/strict";
const pairs=[];for(let i=1;i<=5;i++)for(let j=i+1;j<=5;j++)pairs.push([2**i,2**j]);
const m=30;
function minor(q,p){
 const mod=x=>((x%p)+p)%p,inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error("nonunit")};
 const f=Array(m).fill(1);for(let l=1;l<m;l++)f[l]=mod(f[l-1]*l);
const binom=[1];for(let k=1;k<m;k++)binom[k]=mod(binom[k-1]*(q-k+1)*inv(k));
 const cols=pairs.flatMap(([a,b])=>{
  const A=[1],B=[1];for(let k=1;k<m;k++){A[k]=mod(A[k-1]*a);B[k]=mod(B[k-1]*b)}
  const poly=Array.from({length:m},(_,k)=>{let v=0;for(let l=0;l<=k;l++)v=mod(v+mod(binom[l]*A[l])*mod(binom[k-l]*B[k-l]));return v});
  return [0,1,2].map(s=>Array.from({length:m},(_,l)=>l<s?0:poly[l-s]));
 });
 let det=1;for(let k=0;k<m;k++){
  const v=cols.findIndex((r,i)=>i>=k&&r[k]);if(v<0)return 0;
  if(v!==k){[cols[k],cols[v]]=[cols[v],cols[k]];det=mod(-det)}
  const z=cols[k][k],u=inv(z);det=mod(det*z);
  for(let i=k+1;i<m;i++){const f=mod(cols[i][k]*u);for(let j=k;j<m;j++)cols[i][j]=mod(cols[i][j]-f*cols[k][j])}
 }
 // Convert coefficients to true derivatives then validate using finite polynomials below.
 return f.reduce((a,v)=>mod(a*v),det)
}
let count=0;const expect=(a,b)=>{assert.equal(a,b);count++};
const c=[];for(const p of [101,103,107,109]){
 const set=Array.from({length:p},(_,q)=>q).filter(q=>minor(q,p)!==0);
 c.push({p,total:set.length,first:set.slice(0,12)});
 for(let i=0;i<p;i++)expect(minor(i,p),minor(i+p,p));
}
for(let q=0;q<14;q++)expect(c.every(({p})=>minor(q,p)===0),true);
for(let q=14;q<=80;q++)expect(c.some(({p})=>minor(q,p)!==0),true);

let B=[];for(let u=0;u<729;u++){
 const t=Array.from({length:6},(_,i)=>Math.floor(u/(3**(5-i)))%3);
 let a=0,b=0,ok=true;for(let i=0;i<6;i++){b+=2-t[i];if(b>a)ok=false;a+=t[i]}if(ok&&a===b)B.push(t)
}
function expand(edges){
 const pow=Array.from({length:6},(_,i)=>3**i);
 let m=new Map([[0,1]]);
 for(const [[i,j],k] of edges)for(let t=0;t<k;t++){
  const n=new Map();for(const [e,c] of m){
   n.set(e+pow[i],(n.get(e+pow[i])||0)+c);
   n.set(e+pow[j],(n.get(e+pow[j])||0)-c)
  }m=n;
 }
 return B.map(t=>m.get(t.reduce((a,x,i)=>a+pow[i]*x,0))||0)
}
const U=[0,1,2],V=[3,4,5],tri=l=>[[l[0],l[1]],[l[0],l[2]],[l[1],l[2]]];
const G=[expand([...tri(U),...tri(V)].map(e=>[e,1]))];
for(const a of U)for(const b of V)G.push(expand([[U.filter(x=>x!==a),2],[V.filter(x=>x!==b),2],[[a,b],2]]));
expect(B.length,15);expect(G.length,10);
function determinant(a){
 let A=a.map(r=>r.map(BigInt)),d=1n,sgn=1n;
 for(let k=0;k<A.length-1;k++){
  const j=A.findIndex((r,i)=>i>=k&&r[k]);if(j<0)return 0n;
  if(j!==k){[A[k],A[j]]=[A[j],A[k]];sgn=-sgn}
  const v=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){
   const b=A[i][j]*v-A[i][k]*A[k][j];expect(b%d,0n);A[i][j]=b/d
  }d=v;
 }
 return sgn*A.at(-1).at(-1)
}
const rows=["210210","202020","202200","202110","220020","220200","220110","211020","211200","211110"];
expect(determinant(G.map(r=>rows.map(t=>r[B.findIndex(z=>z.join("")===t)]))),-64n);
function localSmith(input,flip=false){
 let A=input.map(r=>r.slice()),p=64,k=0;
 const mod=(x,p)=>((x%p)+p)%p;
 let stages=[];
 for(let s=0;s<3;s++,p/=2){
  const start=k;
  for(;k<A.length&&k<A[0].length;k++){
   let v;
   for(let i=k;i<A.length&&!v;i++)for(let j=k;j<A[0].length;j++)if(mod(A[i][j],p)%2){v=[i,j];break}
   if(!v)break;let [i,j]=v;[A[k],A[i]]=[A[i],A[k]];for(const r of A)[r[j],r[k]]=[r[k],r[j]];
   const inv=Array.from({length:p},(_,i)=>i).find(t=>mod(t*A[k][k],p)===1);
   for(let i=k+1;i<A.length;i++){const t=mod(A[i][k]*inv,p);for(let j=k;j<A[0].length;j++)A[i][j]=mod(A[i][j]-t*A[k][j],p)}
  }
  stages.push(k-start);
  for(let i=k;i<A.length;i++)for(let j=k;j<A[0].length;j++){expect(mod(A[i][j],p)%2,0);A[i][j]=mod(A[i][j],p)/2}
 }
 return stages.join(",")
}
expect(localSmith(G),"5,4,1");
expect(localSmith(B.map((_,i)=>G.map(r=>r[i]).reverse()).reverse()),"5,4,1");
console.log(JSON.stringify(c),count+" exact checks");

