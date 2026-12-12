// Exact/modular supporting checks for the double-residue theorem.
// Original chart expansion convention inherited from verify-paper-ii-residue-overlap-boundary.mjs.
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

const pow=[];for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++)pow.push([a,b,c]);
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function rank(mat){const b=mat.map(a=>a.map(BigInt));let k=0;for(let j=0;j<(b[0]?.length??0);j++){let i=b.findIndex((r,l)=>l>=k&&r[j]!==0n);if(i<0)continue;[b[i],b[k]]=[b[k],b[i]];for(let i=k+1;i<b.length;i++)if(b[i][j]!==0n){const [u,v]=[b[k][j],b[i][j]];for(let a=j;a<b[i].length;a++)b[i][a]=u*b[i][a]-v*b[k][a];let g=b[i].reduce(gcd,0n);if(g>1n)for(let a=j;a<b[i].length;a++)b[i][a]/=g;}k++;}return k;}
const counts={};
for(let w=-10;w<=10;w+=2){
  const cols=pow.flatMap(p=>[0,1].filter(b=>10-2*b-2*p.reduce((s,x)=>s+x,0)===w).map(b=>[b,p]));
  const rows=new Map();
  function add(key,i,val){if(!val)return;if(!rows.has(key))rows.set(key,new Array(cols.length).fill(0));rows.get(key)[i]+=val;}
  for(const [i,[b,p]] of cols.entries()){
    for(const [x,y,z] of [[0,1,2],[0,2,1],[1,2,0]]){
      let d=p[x]+p[y]+b;
      add([x,y,0,d,p[z]].join(),i,2);
      add([x,y,1,d-1,p[z]].join(),i,2*p[x]+b);
    }
  }
  counts[w]=[cols.length,rank([...rows.values()])];counts[w].push(counts[w][0]-counts[w][1]);
}

ok(JSON.stringify([counts[0][2],counts[2][2],counts[4][2],counts[6][2],counts[8][2],counts[10][2]])===JSON.stringify([6,4,1,0,0,0]),"positive torus character");
for(let w=2;w<=10;w+=2)ok(counts[w][2]===counts[-w][2],"opposite weights");

function exactSmallOverlap(n,q){
 const m=n-q, chart=[[0,1],[1,0],[1,1],[1,"v"],[1,"w"],[1,"s"]];
 const idx={v:1,w:n+1,s:(n+1)**2},block=(n+1)**3;
 function lin(x,y){
  const [[a,b],[c,d]]=[chart[x],chart[y]];
  const p=[];for(const [z,k] of [[d,a],[b,-c]])if(k!==0&&z!==0)p.push(typeof z==="number"?[0,BigInt(z*k)]:[idx[z],BigInt(k)]);
  return p;
 }
 function expand(word){let h=new Map([[0,1n]]);for(const e of word){
  const g=new Map();for(const [k,v] of h)for(const [l,w] of lin(...e)){
   const j=k+l,value=(g.get(j)??0n)+v*w;if(value)g.set(j,value);else g.delete(j);
  }h=g;}return h;}
 const row=new Map();let count=0,exact=0;
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){
  if(E[i].some(x=>E[j].includes(x)))continue;
  const left=Array(6).fill(n);for(const k of [...E[i],...E[j]])left[k]-=m;
  for(const monomial of nc(left)){
   const a=expand([...monomial,...Array(m).fill(E[i]),...Array(m).fill(E[j])]);
   const v=new Map();for(const [index,val] of a){v.set(i*block+index,val);v.set(j*block+index,-val);}
   count++;
   while(v.size){
    const k=Math.max(...v.keys()),w=row.get(k);if(!w){row.set(k,v);exact++;break;}
    const p=w.get(k),z=v.get(k);for(const [l,val] of v)v.set(l,val*p);
    for(const [l,val] of w)v.set(l,(v.get(l)??0n)-val*z);
    let g=0n;for(const [l,val] of v)if(!val)v.delete(l);else g=gcd(g,val);
    if(g>1n)for(const [l,val] of v)v.set(l,val/g);
   }
  }
 }
 return {count,exact};
}
const small=exactSmallOverlap(3,1);
ok(small.count===102&&small.exact===88,"exact Q rank at q=1");
const physical=[];
for(const [n,q,want] of [[3,1,88],[6,2,293],[9,3,680]]){
 const a=overlap(n,q),c=a.groups.flatMap(g=>g.cols),r=rankDense(c,10*a.k);
 ok(r===want,"physical bracket rank lower");
 physical.push({n,q,columns:c.length,rankLower:r});
}

let residues=0,ratio=0,higher=0;
function residue(q,t,i,a,b){
 const n=3*q,s=q+1,m=2*q,[j,l]=[0,1,2].filter(x=>x!==i),h=t[i]-t[j],z=t[i]-t[l];
 // Fermat evaluates the reciprocal of each collision denominator.
 const exact=d=>{let c=0;for(let u=0;u<=d;u++){const v=d-u;
  c=md(c+B[s+u-1][u]*B[s+v-1][v]*(d%2?-1:1)*
      md(power(h,P-1-s-u)*power(z,P-1-s-v)));
 }return c;};
 const out=new Float64Array(n+1), coeff=[];
 for(let k=0;k<=q;k++){
  const c=md((k%2?-1:1)*B[n][k]*md((a+b*t[i])*exact(q-k)+b*exact(q-k-1)));
  coeff.push(c);
  for(let j=0;j<=n-k;j++)out[k+j]=md(out[k+j]+c*B[n-k][j]*power(-t[i],j));
 }
 return {out,coeff};
}
for(let q=1;q<=21;q++){
 const s=q+1,n=3*q,f=d=>d<0?0:(d%2?-1:1)*B[s+d-1][d];
 ok(md(f(q)+2*f(q-1))===0&&md(f(q)*f(q-2)-f(q-1)**2)!==0,"collision determinant and -1/2 ratio");ratio++;
 for(const t of [[1,3,7],[-9,17,31],[0,2,181]])for(const [a,b] of [[1,0],[0,1],[3,2]]){
  const r=t.map((_,i)=>residue(q,t,i,a,b));
  for(let j=0;j<=n;j++){ok(md(r.reduce((x,y)=>x+y.out[j],0))===0,"affine-numerator residues sum to zero");residues++;}
  for(let i=0;i<t.length;i++){
   const c=residue(q,t,i,-t[i],1).coeff;
   ok(c[q]===0&&c[q-1]!==0,"exact one-step raised bracket exponent");higher++;
  }
 }
}
console.log(JSON.stringify({counts,small,physical,residues,ratio,higher}));
