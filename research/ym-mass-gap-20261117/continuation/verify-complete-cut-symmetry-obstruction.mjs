// Exact S6 character obstruction to covering all relations by matching relations.
const S=[0,1,2,3,4,5];
function perms(L){return L.length? L.flatMap((x,i)=>perms(L.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]];}
function sign(p){let s=1;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]>p[j])s=-s;return s;}
function part(n,max=n){return !n?[[]]:Array.from({length:Math.min(n,max)},(_,i)=>i+1).reverse().flatMap(i=>part(n-i,i).map(p=>[i,...p]));}
function choose(a,k){return k===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(l=>[x,...l]));}
function cycles(g,L){const T=new Set(L), cs=[];while(T.size){const i=T.values().next().value;let k=0,j=i;do{if(!T.delete(j))throw Error("noninvariant set");k++;j=g[j];}while(i!==j);cs.push(k);}return cs.sort((x,y)=>y-x);}
function rep(c){const g=[];let i=0;for(const k of c){for(let j=0;j<k;j++)g[i+j]=i+(j+1)%k;i+=k;}return g;}
function weight(n,c,k){if(k<0||k%1)return 0; k=Math.min(k,n*c.reduce((a,b)=>a+b,0)-k); if(k<0)return 0;
 let dp=new Float64Array(k+1);dp[0]=1;
 for(const l of c){const v=new Float64Array(k+1);for(let i=0;i<=k;i++)v[i]=(i>=l?v[i-l]:0)+dp[i]-(i>=l*(n+1)?dp[i-l*(n+1)]:0);dp=v;}return dp[k];}
function mult(n,c,k){const i=(n*c.reduce((a,b)=>a+b,0)-k)/2;return weight(n,c,i)-weight(n,c,i-1);}
const pairs=choose(S,2), triples=choose(S,3).filter(e=>e.includes(0));
const same=(A,B)=>A.every(x=>B.includes(x));
const mats=choose(pairs,3).filter(m=>new Set(m.flat()).size===6);
function cut(n,K,g){
 let ans=0;
 for(const A of [...pairs,...triples]){
  const B=S.filter(x=>!A.includes(x)),gA=A.map(x=>g[x]);
  if(same(gA,A)){const a=cycles(g,A),b=cycles(g,B);for(let k=0;k<=K;k++)ans+=mult(n,a,k)*mult(n,b,k);}
  else if(A.length===3&&same(gA,B)){const g2=g.map(x=>g[x]),a=cycles(g2,A);for(let k=0;k<=K;k++)ans+=(k%2?-1:1)*mult(n,a,k);}
 }
 return ans;
}
function matching(n,K,g){
 const q=K>>1;let res=0;
 for(const M of mats){
  const im=M.map(e=>e.map(x=>g[x])),p=im.map(e=>M.findIndex(f=>same(e,f)));
  if(p.includes(-1))continue;
  const sg=sign(p),rev=im.map(e=>e[0]>e[1]);
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=Math.abs(i-j);k<=Math.min(n,i+j);k++){
   const t=[i,j,k]; if(!t.every((x,z)=>x===t[p[z]]))continue;
   const s=t.filter(x=>x<=q).length;if(s<2)continue;
   const u=t.filter((x,z)=>x<=q&&p[z]===z).length;
   const r=t.reduce((a,x,z)=>a+(rev[z]?n-x:0),0);
   res+=(u-1)*(r%2?-1:1)*(sg<0&&(i+j+k)%2?-1:1);
  }
 }
 return res;
}
const ps=part(6), delta=S.map(i=>5-i), base=S.map(i=>16**i);
const encode=(c)=>c.reduce((s,x,i)=>s+x*base[i],0);
const deltaTerms=perms(delta).map(d=>[encode(d),-sign(d)]);
function chi(l,c){
 const tar=encode(S.map(i=>(l[i]||0)+delta[i]));
 let state=new Map([[0,1]]);
 for(const k of c){const next=new Map();for(const [t,v] of state)for(const b of base){const u=t+k*b;next.set(u,(next.get(u)||0)+v);}state=next;}
 return deltaTerms.reduce((s,[d,a])=>s+a*(state.get(tar-d)||0),0);
}
function size(c){let z=1;const t={};for(const k of c){z*=k;t[k]=(t[k]||0)+1;}for(const m of Object.values(t))for(let i=2;i<=m;i++)z*=i;return 720/z;}
const ch=ps.map(l=>ps.map(c=>chi(l,c)));
let checks=0;const ck=(v)=>{if(!v)throw Error("check "+checks);checks++;};
for(let i=0;i<ps.length;i++)for(let j=0;j<ps.length;j++)ck(ch[i].reduce((s,x,k)=>s+x*ch[j][k]*size(ps[k]),0)===(i===j?720:0));
const out=[];
for(const n of (typeof ns==="undefined"?Array.from({length:65},(_,i)=>i+4):ns)){
 const K=Math.floor(n/4),q=K>>1,k=K-((K-n)%2+2)%2;
 if(n<6*q+2)continue;
 const virtual=ps.map(c=>{const g=rep(c);return mult(n,c,0)-cut(n,K,g)+matching(n,K,g);});
 const R2=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,
 R3=k<0?0:(k+1)*(k+2)*(k+3)/6,
 J2=(q+1)*(2*q*q+4*q+3)/3,J3=(q+1)**3-q*(q+1)*(q+2)/2,D=((n+1)**3+n+1)/2;
 const id=ps.findIndex(p=>p.length===6);
 ck(virtual[id]===D-15*R2-10*R3+45*J2-15*J3);
 const mults=ch.map(c=>c.reduce((s,x,k)=>s+x*virtual[k]*size(ps[k]),0)/720);
 ck(mults.every(Number.isInteger));ck(mults.reduce((s,x,i)=>s+x*ch[i][id],0)===virtual[id]);
 const negatives=mults.map((x,i)=>[ps[i].join(''),x,ch[i][id]]).filter(([l,x])=>x<0);
 if(negatives.length||[4,8,12,16,20,24].includes(n))out.push([n,virtual[id],negatives,negatives.reduce((s,[,x,d])=>s-x*d,0),mults]);
}
function wedge(n,d,k){
 const t=(n*d-k)/2, dp=Array.from({length:d+1},()=>Array(t+1).fill(0));dp[0][0]=1;
 for(let i=0;i<=n;i++)for(let j=d;j>=1;j--)for(let s=t;s>=i;s--)dp[j][s]+=dp[j-1][s-i];
 return dp[d][t]-dp[d][t-1];
}
const a=wedge(24,6,0),b=wedge(24,4,2)+wedge(24,4,6);
const c=[0,2,4,6].map(k=>wedge(24,3,k)).reduce((s,x)=>s+x*(x-1)/2,0);
const d=[1,5].filter(j=>j!==3&&j<=6&&j%2).length;
ck(a===2);ck(b===4);ck(c===1);ck(d===2);ck(a-b-c+d===-1);
ck(out.find(([n])=>n===24)[3]===1);
console.log(JSON.stringify({checks,out}));