
function match(L){return L.length?L.slice(1).flatMap((j,k)=>match(L.slice(1).filter((_,i)=>i!==k)).map(P=>[[L[0],j],...P])):[[]]}
const M=match([0,1,2,3,4,5]),nc=M.filter(P=>!P.some(([a,b])=>P.some(([c,d])=>a<c&&c<b&&b<d)));
const mod=(x,m)=>((x%m)+m)%m;
const desc=nc.map(P=>{let z=[[Array(6).fill(0),1]];for(const [i,j] of P){let a=[];for(const [t,s] of z){const x=t.slice(),y=t.slice();x[i]=1;y[j]=1;a.push([x,s],[y,-s]);}z=a;}return z;});
function setup(m,q,p){
 const B={};for(const k of [m,q]){let c=1n;B[k]=[];for(let i=0;i<=k;i++){B[k][i]=mod(Number(c%BigInt(p))*((k-i)%2?-1:1),p);c=c*BigInt(k-i)/BigInt(i+1);}}
 return B;
}
function cycles(P,Q,m,q){
 const es=[...Q.map(e=>[...e,q]),...P.map(e=>[...e,m])],old=new Set(), result=[];
 for(let start=0;start<es.length;start++){
  if(old.has(start))continue;
  let pos=start,src=es[start][0],out=[];
  do{const [i,j,w]=es[pos], target=src===i?j:i;out.push([src,target,w,src<target||w%2===0?1:-1]);old.add(pos);const step=es.findIndex((e,k)=>k!==pos&&e.slice(0,2).includes(target));src=target;pos=step;}while(pos!==start);
  result.push(out);
 }
 return result;
}
function coef(cyc,t,B,p){
 let z=1;
 for(const E of cyc){let h=0;const log=Math.round(Math.log(p)/Math.log(3)), wmax=Math.max(...E.map(x=>x[2])), step=3**Math.max(0,Math.round(Math.log(wmax)/Math.log(3))-log+1);for(let x=0;x<=E[0][2];x+=step){
  let y=x,a=1;for(let j=0;j<E.length;j++){const [u,v,w,s]=E[j];if(y<0||y>w){a=0;break;}a=mod(a*s*B[w][y],p);y=t[v]-w+y;}
  if(y===x)h=mod(h+a,p);
 }z=mod(z*h,p);}
 return z;
}


const tab=[];function tbl(i,a,b,t){if(i===6){if(a===b)tab.push(t);return;}for(let q=0;q<=10;q++)if(b+10-q<=a)tbl(i+1,a+q,b+10-q,[...t,q]);}tbl(0,0,0,[]);
const signs=M.map(P=>P.flat().reduce((s,a,i,v)=>s*(v.slice(i+1).filter(x=>x<a).length%2?-1:1),1));
function elimination(A,T){
 let q=81;const modq=x=>mod(x,q);
 const col=A.map(v=>new Uint8Array(v.map(modq))), tar=T.map(v=>({v:new Uint8Array(v.map(modq)),out:false}));
 const rank=[];let head=0;
 for(let k=0;k<4;k++){
  const h=head;
  for(let i=0;i<tab.length;i++){
   let pos=head;while(pos<col.length&&!((col[pos][i])%3))pos++;if(pos===col.length)continue;
   [col[head],col[pos]]=[col[pos],col[head]];const v=col[head++];let inv=1;while(v[i]*inv%q!==1)inv++;
   for(let j=0;j<v.length;j++)v[j]=v[j]*inv%q;
   const cut=x=>{const a=x[i];if(a)for(let j=0;j<x.length;j++)x[j]=modq(x[j]-a*v[j])};
   for(let s=head;s<col.length;s++)cut(col[s]);for(const x of tar)if(!x.out)cut(x.v);
  }
  rank.push(head-h);
  for(const x of tar)if(!x.out&&x.v.some(v=>v%(k===3?81:3)))x.out=true;
  if(k<3){for(const x of col.slice(head))for(let j=0;j<x.length;j++){if(x[j]%3)throw Error("bad division");x[j]/=3;}
  for(const x of tar)if(!x.out)for(let j=0;j<x.v.length;j++)x.v[j]/=3;q/=3;}
 }
 return {rank,notMembers:tar.map((x,i)=>x.out?i:null).filter(x=>x!==null)};
}

const q=3,m=27,p=81;
const W=[0,1,2,3,4,5], enc=(v,p)=>v.reduce((a,x,i)=>a+x*p**i,0);
const first=nc.map(P=>{let A=new Map([[0,1]]);for(const [i,j] of P){const B=new Map();for(const [k,v] of A){B.set(k+4**i,v);B.set(k+4**j,-v);}A=B;}return A;});
const poly=[];
for(let a=0;a<5;a++)for(let b=a;b<5;b++)for(let c=b;c<5;c++){
 let F=new Map([[0,1]]);
 for(const h of [a,b,c]){const G=new Map();for(const [k,v] of F)for(const [l,x] of first[h])G.set(k+l,(G.get(k+l)||0)+v*x);F=G;}
 poly.push([...F].filter(([,x])=>x).map(([k,x])=>[W.map(i=>Math.floor(k/4**i)%4),x]));
}
const C=[];for(let d=0;d<=m;d++){C[d]=[];let n=1;for(let j=0;j<=d;j++){C[d].push(mod(Math.round(n)*((d-j)%2?-1:1),81));n=n*(d-j)/(j+1);}}
const cache=new Map(), T=tab.map(v=>v.map(a=>a*q)), PIV=Array(tab.length), inv=Array(81).fill(0).map((_,a)=>{let k=1;while(k<81&&a*k%81!==1)k++;return k;});
const exp=a=>a%3?0:a%9?1:a%27?2:3, pp=[1,3,9,27];
let calls=0,count=0;
function four(t){
 if(t.some(x=>x<0||x>m)||t.reduce((a,b)=>a+b,0)!==2*m)return null;
 const k=enc(t,32);if(cache.has(k))return cache.get(k);const [e,f,g,j]=t,z=new Uint8Array(m+1);
 for(let u=0;u<=m;u++){const v=m-u,lo=Math.max(0,e-v,u-f,e+g-v-u),hi=Math.min(u,e,u-f+v,e+g-v);let a0=0;
  for(let x=lo;x<=hi;x++){const y=e-x,h=f-u+x,l=g-v+y;a0=(a0+C[u][x]*C[u][l]*C[v][y]*C[v][h])%81;}
  z[u]=a0;
 }
 cache.set(k,z);return z;
}
function insert(x,l=0){
 calls++;
 for(let i=l;i<x.length;i++){
  const v=x[i];if(!v)continue;
  let old=PIV[i], b=exp(v);
  if(old&&old.b<=b){
   const fac=v/pp[old.b];for(let j=i;j<x.length;j++)x[j]=mod(x[j]-fac*old.x[j],81);
  }else{
   const u=inv[v/pp[b]];for(let j=i;j<x.length;j++)x[j]=x[j]*u%81;
   PIV[i]={x,b};
   if(old)insert(old.x,i);
   if(b){const tail=x.map(w=>w*(81/pp[b])%81);insert(tail,i+1);}
   return;
  }
 }
}
let independentChecks=0;
const add=(f,k,v)=>{const a=mod((f.get(k)||0)+v,81);if(a)f.set(k,a);else f.delete(k)};
const multip=(f,i,j,k)=>{const ans=new Map();for(const [a,w] of f)for(let x=0;x<=k;x++)if(C[k][x])add(ans,a+x*31**i+(k-x)*31**j,w*C[k][x]);return ans;};
const independent=new Map(), cfg=[[0,1,0,0],[0,1,1,13],[0,5,3,27],[1,3,4,9],[3,5,0,16]];
for(const [i,j,k,u] of cfg){
 const others=W.filter(x=>x!==i&&x!==j),matches=[];
 let z=0;outer:for(let a=0;a<5;a++)for(let b=a;b<5;b++)for(let c=b;c<5;c++){if(z++===k){matches.push(a,b,c);break outer;}}
 const [a,b,c,d]=others,edges=[[i,j,m],[a,b,u],[c,d,u],[a,c,m-u],[b,d,m-u]];
 for(const x of matches)for(const [r,s] of nc[x])edges.push([r,s,1]);
 let F=new Map([[0,1]]);for(const [r,s,k] of edges)F=multip(F,r,s,k);
 independent.set(i+':'+j+':'+k,[u,T.map(t=>F.get(enc(t,31))??0)]);
}
const proj=(i,j,F,kF)=>{
 const oth=W.filter(h=>h!==i&&h!==j), cols=Array.from({length:m+1},()=>new Uint8Array(tab.length));
 const terms=Array.from({length:7},()=>[]);for(const [t,v] of F)terms[t[i]+t[j]].push([t,v]);
 for(let k=0;k<T.length;k++){
  const t=T[k], h=t[i]+t[j]-m;if(h<0||h>6)continue; const zz=terms[h];
  for(const [a,w] of zz){const ei=t[i]-a[i];if(ei<0||ei>m)continue;const cc=C[m][ei]*w;if(!cc)continue;
   const b=four(oth.map(g=>t[g]-a[g]));if(!b)continue;
   for(let u=0;u<=m;u++){cols[u][k]=mod(cols[u][k]+cc*b[u],81);}
  }
 }
 const prior=independent.get(i+':'+j+':'+kF);if(prior){const [u,v]=prior;for(let k=0;k<v.length;k++){if(cols[u][k]!==v[k])throw Error('independent direct product mismatch '+[i,j,kF,u,k]);independentChecks++;}}
 for(const c of cols){insert(c);count++;}
}
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 for(const [k,F] of poly.entries())proj(i,j,F,k);
 const h=[0,0,0,0];for(const v of PIV)if(v)h[v.b]++;
}
const b=setup(m,q,729), tar=M.map(()=>new Int32Array(tab.length));
for(let i=0;i<M.length;i++)for(let j=0;j<M.length;j++){
 const cyc=cycles(M[i],M[j],m,q),col=T.map(t=>coef(cyc,t,b,729));
 for(let k=0;k<tab.length;k++)tar[j][k]=mod(tar[j][k]+signs[i]*col[k],729);
}
const ok=tar.map(x=>{for(let i=0;i<x.length;i++){if(x[i]%9)throw Error('not int');x[i]/=9;}
 for(let i=0;i<x.length;i++){const a=x[i];if(!a)continue;const b=PIV[i];if(!b||a%pp[b.b])return false;for(let j=i;j<x.length;j++)x[j]=mod(x[j]-a/pp[b.b]*b.x[j],81);}return true;});
const final={count,h:PIV.reduce((h,v)=>{if(v)h[v.b]++;return h;},[0,0,0,0]),ok,independentChecks};if(JSON.stringify(final.h)!=='[420,112,85,44]'||ok.some(x=>!x)||count!==14700||independentChecks!==3355)throw Error('unexpected final');console.log(JSON.stringify(final));
