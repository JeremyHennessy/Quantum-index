// node verify-paper-ii-residue-overlap-boundary.mjs
// Independent coefficient and rank fixtures; characteristic-zero proof is in the manuscript companion.
const P=65521, md=x=>((x%P)+P)%P, ok=(b,s)=>{if(!b)throw Error(s);};
const power=(a,k)=>{let r=1;for(a=md(a);k;k>>=1,a=md(a*a))if(k&1)r=md(r*a);return r;};
const B=Array.from({length:160},(_,n)=>Array(n+1).fill(1));
for(let n=2;n<B.length;n++)for(let k=1;k<n;k++)B[n][k]=md(B[n-1][k-1]+B[n-1][k]);
const canonical=[[0,1],[0,2],[1,2]];
function numer(q,t,i,lengths=null){
 const s=lengths??[q+1,q+1,q+1], n=s.reduce((a,b)=>a+b,0)-2, rmax=s[i]-1, [j,l]=[0,1,2].filter(a=>a!==i);
 const out=new Float64Array(n+1),factor=[];
 for(let r=0;r<=rmax;r++){
  let c=0;
  for(let u=0;u<=rmax-r;u++){
   const v=rmax-r-u;
   let f=md(B[n][r]*B[s[j]+u-1][u]*B[s[l]+v-1][v]);
   if((rmax+(i>j?s[j]+u:0)+(i>l?s[l]+v:0))%2)f=-f;
   for(const [a,b] of canonical) {
    let e=s[a]+s[b]-1;
    if(a===Math.min(i,j)&&b===Math.max(i,j))e-=s[j]+u;
    if(a===Math.min(i,l)&&b===Math.max(i,l))e-=s[l]+v;
    f=md(f*power(t[a]-t[b],e));
   }
   c=md(c+f);
  }
  factor.push(c);
  for(let d=0;d<=n-r;d++)out[r+d]=md(out[r+d]+c*B[n-r][d]*power(-t[i],d));
 }
 return {out,factor};
}
function rankDense(input,len){
 const piv=[];let r=0;
 for(const raw of input){const v=raw.slice();
  for(let i=len-1;i>=0;i--){const x=v[i];if(!x)continue;const w=piv[i];
   if(w){for(let j=0;j<=i;j++)if(w[j])v[j]=md(v[j]-x*w[j]);}
   else{const u=power(x,P-2);for(let j=0;j<=i;j++)if(v[j])v[j]=md(v[j]*u);piv[i]=v;r++;break;}
  }
 }return r;
}
let residue=0,collision=0,degree=0,localRank=0;
for(let q=0;q<=22;q++){
 const n=3*q+1,m=2*q+1, s=q+1;
 for(const t of [[1,3,7],[2,11,19],[-2,12,21],[4,6,9]]){
  const C=t.map((_,i)=>numer(q,t,i));
  for(let k=0;k<=n;k++){ok(md(C.reduce((v,c)=>v+c.out[k],0))===0,"residue theorem coefficient");residue++;}
  const cols=[];
  for(let i=0;i<3;i++)for(let r=0;r<=q;r++){
   const z=new Float64Array(n+1);
   for(let j=0;j<=m;j++)z[r+j]=md(B[m][j]*power(-t[i],j));
   cols.push(z);
  }
  ok(rankDense(cols,n+1)===n+1,"three osculating families span");localRank++;
  const V=canonical.reduce((v,[i,j])=>md(v*power(t[i]-t[j],m)),1);
  for(let i=0;i<3;i++){
   const other=t.map((_,j)=>j).filter(j=>j!==i);
   const den=other.reduce((p,j)=>md(p*power(t[i]-t[j],s)),1);
   const want=md((q%2?-1:1)*V*B[n][q]*power(den,P-2));
   ok(want!==0&&C[i].factor[q]===want,"exact residual bracket order");
  }
 }
 for(const [i,j] of canonical){
  const t=[2,5,11];t[j]=t[i];
  const z=t.map((_,i)=>numer(q,t,i).out);
  ok(z[i].some(Boolean)&&z[j].some(Boolean)&&!z[3-i-j].some(Boolean),"maximal collision denominator was essential");
  for(let k=0;k<=n;k++)ok(md(z[i][k]+z[j][k])===0,"opposite collision residues");
  collision++;
 }
 // Forward differences in a freely moving spectator: no coefficient past the declared homogeneous degree,
 // and a real top coefficient occurs in a different component's basis that is fixed in that spectator.
 for(let j=0;j<3;j++){
  const ts=[83,93,107],vals=[];
  for(let k=0;k<=n+1;k++){ts[j]=k;vals.push(ts.map((_,i)=>numer(q,ts,i)));}
  let nonzero=false;
  for(let i=0;i<3;i++)for(let k=0;k<=n;k++){
   let h=0;for(let t=0;t<=n+1;t++)h=md(h+((n+1-t)%2?-1:1)*B[n+1][t]*vals[t][i].out[k]);
   ok(!h,"homogeneous degree ceiling");
   if(i!==j){let d=0;for(let t=0;t<=n;t++)d=md(d+((n-t)%2?-1:1)*B[n][t]*vals[t][i].out[k]);if(d)nonzero=true;}
   degree++;
  }
  ok(nonzero,"exact degree in every spectator");
 }
}

const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[0,1],[2,3]];
const T=[[2,7,9],[3,6,9]];
function* nc(degrees,i=0,stack=[],word=[]){
 if(i===6){if(!stack.length)yield word;return;}
 const n=degrees[i], left=degrees.slice(i+1).reduce((x,y)=>x+y,0);
 for(let c=0;c<=Math.min(n,stack.length);c++){
  const keep=stack.slice(0,stack.length-c), ns=keep.concat(Array(n-c).fill(i));
  if(ns.length>left)continue;
  const closed=stack.slice(stack.length-c).map(k=>[k,i]);
  yield* nc(degrees,i+1,ns,word.concat(closed));
 }
}
function overlap(n,q,degrees=Array(6).fill(n)){
 const b=n+1,w=[1,b,b*b],k=b*b*b,m=n-q, z=[-1,-2,-2,0,1,2];
 function lin(i,j){
  if(i===0)return [[0,P-1]];
  if(i===1&&j===2)return [[0,1]];
  if(i===2)return [[w[z[j]],1],[0,P-1]];
  if(i===1)return [[w[z[j]],1]];
  return [[w[z[j]],1],[w[z[i]],P-1]];
 }
 function poly(word){let a=new Map([[0,1]]);
  for(const [i,j] of word){const c=new Map();for(const [a0,x] of a)for(const [b0,y] of lin(i,j)){
   const ix=a0+b0,h=md((c.get(ix)||0)+x*y);if(h)c.set(ix,h);else c.delete(ix);
  }a=c;}return a;
 }
 const groups=[];
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){
  if(E[i].some(x=>E[j].includes(x)))continue;
  const d=degrees.slice();for(const x of E[i].concat(E[j]))d[x]-=m;
  const cols=[];
  for(const f of nc(d)){
   const p=poly(f.concat(Array(m).fill(E[i]),Array(m).fill(E[j])));
   const v=new Float64Array(10*k);
   for(const [x,a] of p){v[i*k+x]=a;v[j*k+x]=md(-a);}cols.push(v);
  }
  groups.push({i,j,cols});
 }
 return {n,q,k,groups};
}
const results=[];
for(const [n,q,expected] of [[1,0,14],[4,1,92],[7,2,293]]){
 const a=overlap(n,q),cols=a.groups.flatMap(g=>g.cols);const result=rankDense(cols,10*a.k);
 ok(result===expected,"original bracket overlap rank lower");
 let masks=0;
 if(q===0)for(let mask=0;mask<(1<<10);mask++){
  const use=i=>Boolean(mask&(1<<i));const b=a.groups.filter(g=>use(g.i)&&use(g.j)).flatMap(g=>g.cols);
  const tr=T.filter(t=>t.every(use)).length,extra=[0,1,2,3,4,5,6,7].every(use)?1:0;
  ok(b.length-rankDense(b,10*a.k)===tr+extra,"zero cutoff all-mask overlap defect");masks++;
 }
 results.push({n,q,columns:cols.length,rankLower:result,masks});
}

function singlets(degrees) {
 const spins=(a,b)=>Array.from({length:Math.min(a,b)+1},(_,j)=>Math.abs(a-b)+2*j);
 let total=0;
 for(const a of spins(degrees[0],degrees[1]))for(const b of spins(degrees[2],degrees[3]))for(const c of spins(degrees[4],degrees[5])){
  if((a+b+c)%2===0&&Math.abs(a-b)<=c&&c<=a+b)total++;
 }
 return total;
}
const unequal=[];
for(const q of [1,2]){
 const n=3*q+1,m=n-q,d=[n,n,n,n,n-1,n-1],p=overlap(n,q,d);let num=0;
 for(const g of p.groups){const a=d.slice();for(const x of E[g.i].concat(E[g.j]))a[x]-=m; const k=singlets(a);num+=k;ok(k===g.cols.length,"unequal independent triangle count");}
 const ti=2*singlets(d.map(x=>x-m)), lower=rankDense(p.groups.flatMap(x=>x.cols),p.k*10);
 ok(lower===num-ti,"unequal authentic original overlap lower");
 unequal.push({n,q,columns:num,tripleKernel:ti,rankLower:lower});
}

let unequalResidue=0;
for(const lengths of [[1,2,3],[2,3,4],[5,1,3],[3,6,2],[12,4,9],[6,13,4],[26,27,15]]) {
 const n=lengths.reduce((a,b)=>a+b,0)-2;
 for(const t of [[1,3,7],[2,11,19],[-2,12,21],[4,6,9]]){
  const C=t.map((_,i)=>numer(0,t,i,lengths));
  for(let k=0;k<=n;k++){ok(md(C.reduce((v,c)=>v+c.out[k],0))===0,"unequal residue identity");unequalResidue++;}
  const V=canonical.reduce((v,[i,j])=>md(v*power(t[i]-t[j],lengths[i]+lengths[j]-1)),1);
  for(let i=0;i<3;i++){
   const r=lengths[i]-1,den=t.reduce((p,tj,j)=>i===j?p:md(p*power(t[i]-tj,lengths[j])),1);
   const want=md((r%2?-1:1)*V*B[n][r]*power(den,P-2));
   ok(want!==0&&C[i].factor[r]===want,"unequal exact residual bracket order");
  }
 }
}
console.log(JSON.stringify({residue,collision,degree,localRank,results,unequal,unequalResidue}));
