// Independent fixture: same graphic matroid and local chart, different capped singlet rank.
// Run: node verify-paper-ii-tree-cap-obstruction-2026-12-14.mjs
function ck(x,m){if(!x)throw Error(m)}
const E=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]];
const edgeBits=E.map(([x,y])=>(1<<x)|(1<<y));
const star=[0,1,2,3,4],path=[4,1,9,6,7];
const typ=g=>{const z=[1,0,0,0];for(let a=1;a<(1<<g.length);a++){let v=0,k=0;for(let j=0;j<g.length;j++)if(a>>j&1){if(v&edgeBits[g[j]]){k=-1;break}v|=edgeBits[g[j]];k++;}if(k>0)z[k]++;}return z;};
ck(typ(star).join()==="1,5,0,0","star matching chain");ck(typ(path).join()==="1,5,6,1","path matching chain");
const census={};let admitted=0;
for(let z=0;z<1<<E.length;z++){
 const f=E.flatMap((x,i)=>z>>i&1?[i]:[]);
 if(f.length!==5)continue;
 let V=1;
 for(let k=0;k<5;k++)for(const j of f)if(V&edgeBits[j])V|=edgeBits[j];
 if(V!==63)continue;
 const k=typ(f).slice(2).join();census[k]=(census[k]??0)+1;admitted++;
}
const wt=(dd)=>{
 let a=[1n];
 for(const n of dd){
  let b=Array(a.length+n).fill(0n);
  for(let t=0;t<a.length;t++)for(let j=0;j<=n;j++)b[t+j]+=a[t];
  a=b;
 }
 return a;
};
function inv(dd){let z=wt(dd),h=(z.length-1)/2;return z[h]-(z[h-1]??0n);}
let eF=0;
for(let q=1;q<=40;q++){
 const t=BigInt(q+1),f=((7n*t**3n+3n*t)/2n);
 for(const n of [8*q,8*q+1,8*q+7]){
  const J=inv([n,n,q,q,q,q]),D=inv(Array(6).fill(q));
  ck(J===(2n*t**3n+t)/3n&&D===(t**3n+t)/2n&&6n*J-D===f,"weight count");
  for(const [j,h] of Object.keys(census).map(x=>x.split(",").map(Number)))ck(BigInt(j)*J-BigInt(h)*D>=0&&BigInt(j)*J-BigInt(h)*D<=f,"distribution outside extremes");
  eF++;
 }
}
const P=65521;
let seed=243127;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%P;}
function mod0(v){return (v%P+P)%P}
function pow(a,n){let z=1;while(n){if(n%2)z=z*a%P;a=a*a%P;n>>=1}return z}
// Read each site in order; pair closing strands to the nearest available
// open strand. This generates the literal noncrossing bracket multigraphs.
function webs(d){
 let all=[];
 const dfs=(i,stack,br)=>{
  if(i===d.length){if(stack.length===0)all.push(br);return}
  for(let c=0;c<=Math.min(d[i],stack.length);c++){
   let st=stack.slice(),bt=br.slice();
   for(let a=0;a<c;a++)bt.push(st.pop()*6+i);
   for(let a=c;a<d[i];a++)st.push(i);
   if(st.length<=d.slice(i+1).reduce((x,y)=>x+y,0))dfs(i+1,st,bt);
  }
 };
 dfs(0,[],[]);
 return all;
}
function rank(n,q,g){
 const cols=[];
 for(const e of g){const [i,j]=E[e],d=Array(6).fill(n);d[i]=q;d[j]=q;const w=webs(d);
  ck(BigInt(w.length)===inv(d),"independent weight count of each column block");
  for(const x of w)cols.push([...x,...Array(n-q).fill(i*6+j)]);
 }
 const target=BigInt(cols.length)-BigInt(typ(g)[2])*inv([n,n,q,q,q,q])+BigInt(typ(g)[3])*inv(Array(6).fill(q)), rows=[];
 for(let z=0;z<Number(target)+16;z++){
  const a=[0,rng(),rng(),rng(),rng(),rng()];
  const b=Array.from({length:36},(_,i)=>mod0(a[i%6]-a[Math.floor(i/6)]));
  rows.push(cols.map(c=>c.reduce((f,k)=>f*b[k]%P,1)));
 }
 let r=0;
 for(let j=0;j<cols.length&&r<rows.length;j++){
  let k=r;while(k<rows.length&&!rows[k][j])k++;
  if(k===rows.length)continue;
  [rows[r],rows[k]]=[rows[k],rows[r]];
  const ir=pow(rows[r][j],P-2), head=rows[r];
  for(let i=r+1;i<rows.length;i++){
   const row=rows[i], c=row[j]*ir%P;
   if(c)for(let u=j;u<row.length;u++)row[u]=mod0(row[u]-c*head[u]);
  }
  r++;
 }
 ck(BigInt(r)===target,"finite-field exact lower witness fails");
 return {n,q,rank:r,cols:cols.length};
}
const ranks=[];
for(const n of [8,9,16])for(const g of [star,path])ranks.push(rank(n,Math.floor(n/8),g));
console.log(JSON.stringify({admitted,census,eF,ranks}));
