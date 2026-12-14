import assert from "node:assert/strict";
const mod=65521;
for(let k=2;k*k<=mod;k++)assert.notEqual(mod%k,0);
const reduce=n=>(n%mod+mod)%mod;
const C=Array.from({length:120},()=>Array(120).fill(0));
for(let i=0;i<120;i++){C[i][0]=1;for(let j=1;j<=i;j++)C[i][j]=(C[i-1][j-1]+C[i-1][j])%mod}
const pow=(x,k)=>{let y=1;while(k){if(k&1)y=y*x%mod;x=x*x%mod;k>>=1}return y};
function weights(d,s){
 const rows=[];
 for(let a=Math.max(0,s-d[1]-d[2]-d[3]);a<=Math.min(d[0],s);a++)
 for(let b=Math.max(0,s-a-d[2]-d[3]);b<=Math.min(d[1],s-a);b++)
 for(let c=Math.max(0,s-a-b-d[3]);c<=Math.min(d[2],s-a-b);c++){
  const x=s-a-b-c;if(x>=0&&x<=d[3])rows.push([a,b,c,x]);
 }
 return rows;
}
const coefficient=(d,col,row)=>row.reduce((a,j,k)=>j<col[k]||j>d[k]?0:a*C[d[k]-col[k]][j-col[k]]%mod,1);
function fullColumnSpan(rowCount,vs) {
 const basis=Array(rowCount).fill(null);let rank=0;
 for(const v of vs){
  for(let j=0;j<rowCount;j++){
   if(!v[j])continue;
   if(basis[j]){const w=basis[j],k=v[j];for(let a=j;a<rowCount;a++)v[a]=reduce(v[a]-k*w[a]);}
   else{const k=pow(v[j],mod-2);for(let a=j;a<rowCount;a++)v[a]=v[a]*k%mod;basis[j]=v;rank++;break;}
  }
  if(rank===rowCount)break;
 }
 return rank;
}
let tuples=0, k0=0, nCols=0, nRows=0, normals=0;
for(let q=1;q<=6;q++)for(let zeta=0;zeta<8;zeta++)for(let delta=0;delta<=q;delta++)for(let eps=0;eps<=q;eps++){
 const n=8*q+zeta,A=n+2*delta,D=n+2*eps,P=n-q+delta,h=q-delta-eps,d=[q,q,n,n],nu=n+q+delta-eps;
 if(q>=3&&!(n<Math.max(7*q+6-2*delta,6*q+Math.max(delta,eps)+4))&&!(zeta===0&&delta*eps===0))continue;
 tuples++;
 const keep=weights(d,nu).filter(w=>w[2]<P&&w[3]<P);
 assert.ok(keep.length>0);normals+=keep.length;
 if(h<=0){k0++;continue;}
 const output=weights(d,nu+D+1);
 const low=[q,q,n-P,n], weak=weights(low,nu-P);
 assert.ok(output.every(o=>o[2]>=P));
 const compact=output.map(o=>[o[0],o[1],o[2]-P,o[3]]);
 assert.deepEqual(compact,weights(low,nu-P+D+1));
 nRows+=output.length;nCols+=weak.length;
 const cols=weak.map(w=>compact.map(o=>coefficient(low,w,o)));
 assert.equal(fullColumnSpan(compact.length,cols),compact.length);
 // On this same example two actual normal input columns can be lifted demand-wise.
 for(const x of [keep[0],keep.at(-1)]){
  const rhs=output.map(o=>coefficient(d,x,o));
  assert.equal(fullColumnSpan(compact.length,[rhs,...weak.map(w=>compact.map(o=>coefficient(low,w,o)))]),compact.length);
 }
}
assert.equal(fullColumnSpan(1,[[1]]),1);
const small=[0,0,2,2]; const pretend=weights(small,1).filter(w=>w[2]<2&&w[3]<2);
assert.equal(pretend.length,2);
assert.equal(fullColumnSpan(1,pretend.map(w=>[coefficient(small,w,[0,0,2,2])])),1);
assert.equal(weights(small,1).filter(w=>w[2]>=2||w[3]>=2).length,0);
console.log({tuples,nonnegativeBrackets:k0,nCols,nRows,normals});
