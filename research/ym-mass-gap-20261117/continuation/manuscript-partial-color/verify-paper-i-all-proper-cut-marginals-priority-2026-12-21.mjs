
const edges=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
const triples=[];for(let j=1;j<6;j++)for(let k=j+1;k<6;k++)triples.push([0,j,k]);
function run(n,K,cases){
const d=n+1,base=Array.from({length:6},(_,i)=>d**i), deg=Array(6).fill(n), w=Array(15).fill(0), keep=[];
const plus=(v,k,c)=>{if(c===0n)return;const x=(v.get(k)||0n)+c;if(x)v.set(k,x);else v.delete(k)};
function bracket(){
 let v=new Map([[0,1n]]);
 for(const [l,[i,j]] of edges.entries())for(let z=0;z<w[l];z++){
  let u=new Map();for(const [key,m] of v){plus(u,key+base[j],m);plus(u,key+base[i],-m)}v=u
 }
 return v;
}
let reps={};
function rec(l){
 if(l===15){if(deg.some(x=>x))return;
  keep.push(bracket());return;
 }
 const [i,j]=edges[l];
 for(let c=0;c<=Math.min(deg[i],deg[j]);c++){
  if(j===5&&c!==deg[i])continue;
  if(c&&edges.slice(0,l).some(([a,b],t)=>w[t]&&a<i&&i<b&&b<j))continue;
  w[l]=c;deg[i]-=c;deg[j]-=c;rec(l+1);deg[i]+=c;deg[j]+=c;
 }
 w[l]=0;
}
rec(0);if(keep.length!==((n+1)**3+n+1)/2)throw Error("basis size");
function C(v,cut){
 const out=new Map();
 for(const [k,c] of v){
 const a=cut.map(i=>Math.floor(k/base[i])%d),h=cut.length*n-2*a.reduce((x,y)=>x+y,0);
 const diag=h*h+2*a.reduce((x,y)=>x+(y+1)*(n-y)+y*(n-y+1),0);
 plus(out,k,c*BigInt(diag));
 for(let i=0;i<cut.length;i++)for(let j=0;j<cut.length;j++)if(i!==j&&a[i]>0&&a[j]<n){
   plus(out,k-base[cut[i]]+base[cut[j]],4n*c*BigInt(a[i]*(n-a[j])));
 }
 }
 return out;
}
const labels=(k)=>Array.from({length:k===2?n+1:Math.floor((3*n-(n%2))/2)+1},(_,i)=>2*i+(k===2?0:n%2));
const eig=x=>BigInt(x*(x+2));
function pr(v,cut,j){
 for(const t of labels(cut.length))if(t!==j){const u=C(v,cut);for(const [k,c] of v)plus(u,k,-eig(t)*c);v=u}
 return v; // integer nonzero scalar times the exact projector
}
const width=1+(labels(2).length-2)+(labels(3).length-2);
function features(v){
 const out=[v];
 for(const cuts of [edges,triples]){
  const m=labels(cuts[0].length).length;
  const op=Array.from({length:m-2},()=>new Map());
  for(const cut of cuts){
   let x=C(v,cut);for(let p=2;p<m;p++){x=C(x,cut);for(const [key,val] of x)plus(op[p-2],key,val)}
  }
  out.push(...op)
 }
 return out;
}
function abs(a){return a<0n?-a:a}
function gcd(a,b){a=abs(a);b=abs(b);while(b){const c=a%b;a=b;b=c}return a}
function primitive(row){let d=0n;for(const a of row){d=gcd(d,a);if(d===1n)break}if(d>1n)for(let i=0;i<row.length;i++)row[i]/=d;return row}
function span(){
 const piv=new Map(),witness=[];
 return {piv,witness,add(row,where){
 const original=row.slice();
 for(let i=0;i<width;i++){if(!row[i])continue;const r=piv.get(i);if(!r){piv.set(i,primitive(row));witness.push({where,row:original,col:i});return true}
  const a=row[i],b=r[i];for(let j=i;j<width;j++)row[j]=row[j]*b-r[j]*a;primitive(row)
 }
 return false}}
}
function feed(s,v,where){
 const x=features(v),keys=new Set(x.flatMap(m=>[...m.keys()]));for(const k of keys)s.add(x.map(m=>m.get(k)||0n),[...where,k]);
}
const soft=span();
outer: for(const [i,v] of keep.slice(0,cases).entries())for(const cut of [[0,1],[0,1,2]])for(const j of labels(cut.length))if(j<=K){
 const a=pr(v,cut,j);if(a.size)feed(soft,a,[i,cut.length,j]);if(soft.piv.size===width-1)break outer
}
if(soft.piv.size!==width-1)throw Error('restricted rank');
const prime=1000003n,mod=x=>((x%prime)+prime)%prime;
 const pow=(x,y)=>{let a=1n;while(y){if(y&1n)a=mod(a*x);x=mod(x*x);y>>=1n}return a};
 const columns=[...soft.piv.keys()];
 const block=soft.witness.map(w=>columns.map(i=>mod(w.row[i])));
 let det=1n;
 for(let i=0;i<columns.length;i++){
   let j=i;while(j<columns.length&&!block[j][i])j++;if(j===columns.length)throw Error("zero independent minor");
   if(j!==i){[block[i],block[j]]=[block[j],block[i]];det=mod(-det)}
   det=mod(det*block[i][i]);const inv=pow(block[i][i],prime-2n);
   for(let r=i+1;r<block.length;r++){const f=mod(block[r][i]*inv);for(let k=i;k<columns.length;k++)block[r][k]=mod(block[r][k]-f*block[i][k])}
 }
 return {n,K,dimension:keep.length,width,kernelConstraintsRank:soft.piv.size,theoreticalUpperRank:width-1,minorColumns:columns,minorRows:soft.witness.map(w=>w.where),detMod:String(det)};
}

for(const args of [[3,0,22],[4,1,22],[5,1,17],[6,1,20]])console.log(JSON.stringify(run(...args)));
