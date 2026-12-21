
const edges=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
const triples=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)triples.push([i,j,k]);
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

const spaces=[[1,'std'],[3,'sym'],[3,'alt'],[3,'std'],[5,'sym'],[5,'std'],[7,'std'],[9,'sym']];
const perm=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]];
function ster(v,cut,type){
 const out=new Map();
 for(const [k,c] of v){
   const x=cut.map(i=>Math.floor(k/base[i])%d);
   if(type==='std')plus(out,k,6n*c);
   for(const [a,b,h,s] of perm){
      const y=[x[a],x[b],x[h]],j=k+cut.reduce((out,i,l)=>out+(y[l]-x[l])*base[i],0);
      plus(out,j,c*BigInt(type==='std'?-1-s:type==='alt'?s:1));
   }
 }
 return out;
}
const width=spaces.length;
function features(v){
 const out=spaces.map(()=>new Map());
 for(const cut of triples){
   const ps=new Map();
   for(const [i,[J,t]] of spaces.entries()){
    if(!ps.has(J))ps.set(J,pr(v,cut,J));
    for(const [k,val] of ster(ps.get(J),cut,t))plus(out[i],k,val);
   }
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


const rel=[[-70,56,0,12,144,63,0,0],[21,42,-140,-5,108,0,84,0],[0,48,-32,40,27,0,0,15]].map(r=>r.map(BigInt));
let weight=[1];for(let j=0;j<6;j++){const next=Array(weight.length+n).fill(0);for(let i=0;i<weight.length;i++)for(let t=0;t<=n;t++)next[i+t]+=weight[i];weight=next}
if(weight[3*n]-weight[3*n-1]!==keep.length)throw Error("independent weight dimension");
const lead=keep.map(v=>Math.max(...v.keys()));if(new Set(lead).size!==keep.length)throw Error("basis lead collision");
const mult=new Map();
for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=0;k<=n;k++){
  const w=3*n-2*(i+j+k),r=mult.get(w)??[0,0,0];r[0]++;if(i<=j&&j<=k)r[1]++;if(i<j&&j<k)r[2]++;mult.set(w,r);
}
const computed=[];
for(const J of labels(3)){
  const a=mult.get(J)??[0,0,0],b=mult.get(J+2)??[0,0,0], total=a[0]-b[0], sym=a[1]-b[1], alt=a[2]-b[2], std=(total-sym-alt)/2;
  for(const [nm,count] of [['sym',sym],['alt',alt],['std',std]]){if(count===1)computed.push([J,nm]);else if(count!==0)throw Error("unexpected multiplicity")}
}
if(JSON.stringify(spaces)!==JSON.stringify(computed))throw Error("centralizer scope");
let zero=0;
for(const v of keep){const maps=features(v);for(const row of rel){let r=new Map();for(let j=0;j<width;j++)for(const [k,x] of maps[j])plus(r,k,row[j]*x);if(r.size!==0)throw Error("false linear identity");zero++}}
const soft=span(), witnesses=[[0,3714],[0,3249],[0,3219],[1,3462],[1,3492]];
const ps=new Map();
for(const [i,k] of witnesses){if(!ps.has(i))ps.set(i,features(pr(keep[i],[0,1],0)));soft.add(ps.get(i).map(x=>x.get(k)||0n),[i,k]);}
if(soft.piv.size!==5)throw Error("restriction not injective");
const P=1000003n,mod=x=>((x%P)+P)%P,pow=(a,b)=>{let u=1n;while(b){if(b&1n)u=mod(u*a);a=mod(a*a);b>>=1n}return u};
const cols=[...soft.piv.keys()], rows=soft.witness.map(x=>cols.map(i=>mod(x.row[i])));let det=1n;
for(let i=0;i<cols.length;i++){
  let j=i;while(j<rows.length&&!rows[j][i])j++;if(j===rows.length)throw Error("zero modular determinant");
  if(j!==i){[rows[i],rows[j]]=[rows[j],rows[i]];det=mod(-det)}
  det=mod(det*rows[i][i]);const iv=pow(rows[i][i],P-2n);
  for(let t=i+1;t<rows.length;t++){const f=mod(rows[t][i]*iv);for(let k=i;k<cols.length;k++)rows[t][k]=mod(rows[t][k]-f*rows[i][k])}
}
return {basis:keep.length,fullRelationChecks:zero,spaces,weights:[weight[3*n],weight[3*n-1]],minorColumns:cols,witnesses,det:String(det)};
}
console.log(JSON.stringify(run(3,0,100)));
