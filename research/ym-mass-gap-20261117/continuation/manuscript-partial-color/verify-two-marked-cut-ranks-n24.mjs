// Exact modular minors; run with node. No package dependencies.
const symmetric=()=>{const result = (() => {
const execute=()=>{
// Symmetric product / marked-carrier finite cut-image rank.
const P=65537,mod=a=>(a%P+P)%P;
function inv(a){let b=P-2,r=1;for(;b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r}
function assert(x){if(!x)throw Error("rank certificate")}
for(let d=2;d*d<=P;d++)assert(P%d!==0);
function verify(n,K,ceilings){

 const B=new Map(),mem=new Map(),hc=new Map(),pw=Array.from({length:6},(_,i)=>32**i);
 const enc=(a,b)=>a.reduce((t,j,i)=>t+(j+1)*pw[i+2],b.reduce((t,j,i)=>t+(j+1)*pw[i],0));
 function dec(t){if(!mem.has(t)){const a=[],b=[];let x=t;for(let i=0;i<6;i++,x=Math.floor(x/32))if(x%32)(i<2?b:a).push(x%32-1);mem.set(t,[a,b]);}return mem.get(t);}
 function bas(d,s,w){const id=[d,s,w].join(":");if(B.has(id))return B.get(id);
 const out=[],sum=((d+s)*n-w)/2;
 function lists(k,l,max){if(k===0)return [[]];const out=[];for(let j=l;j<=max;j++)for(const x of lists(k-1,j,max))out.push([j,...x]);return out;}
 if(!(sum%1||sum<0))for(const b of lists(s,0,n)){
 const rem=sum-b.reduce((x,y)=>x+y,0);
 function r(a,j,lo,s){if(!j){if(!s)out.push(enc(a,b));return;}for(let x=lo;x<=n&&j*x<=s&&s<=j*n;x++)r([...a,x],j-1,x,s-x);}
 r([],d,0,rem);
 }
 B.set(id,out);return out;
 }
 function act(v,down){const o=new Map(),j=down?1:-1;
 for(const [t,c] of v){
 const g=dec(t);
 for(let u=0;u<2;u++)for(let i=0;i<g[u].length;i++){
 const a=g[u][i],b=a+j;if(b<0||b>n)continue;
 const w=g[u].slice();w[i]=b;w.sort((a,b)=>a-b);
 const id=u?enc(g[0],w):enc(w,g[1]);
 const y=mod((o.get(id)||0)+c*(down?n-a:a));if(y)o.set(id,y);else o.delete(id);
 }}
 return o;}
 function m(d,s,k){return bas(d,s,k).length-bas(d,s,k+2).length;}
 function highs(d,s,w){const key=[d,s,w].join(":");if(hc.has(key))return hc.get(key);
 const a=bas(d,s,w),b=bas(d,s,w+2),idx=new Map(a.map((x,i)=>[x,i]));const rows=new Map(b.map(x=>[x,new Uint32Array(a.length)]));for(const x of a)for(const [y,c] of act([[x,1]],false))rows.get(y)[idx.get(x)]=c;
 const rr=[...rows.values()],piv=[];let j=0;
 for(let i=0;i<a.length&&j<rr.length;i++){let k=j;while(k<rr.length&&!rr[k][i])k++;if(k===rr.length)continue;[rr[j],rr[k]]=[rr[k],rr[j]];const c=inv(rr[j][i]);for(let l=i;l<a.length;l++)rr[j][l]=mod(rr[j][l]*c);for(k=j+1;k<rr.length;k++){const q=rr[k][i];if(q)for(let l=i;l<a.length;l++)rr[k][l]=mod(rr[k][l]-q*rr[j][l]);}piv.push(i);j++}
 assert(piv.length===b.length);
 const out=a.flatMap((_,i)=>{if(piv.includes(i))return [];const v=new Uint32Array(a.length);v[i]=1;for(let k=piv.length-1;k>=0;k--){let s=0;for(let l=piv[k]+1;l<a.length;l++)s=mod(s+rr[k][l]*v[l]);v[piv[k]]=mod(-s)}const x=new Map(a.flatMap((q,l)=>v[l]?[[q,v[l]]]:[]));assert(!act(x,false).size);return [x]});
 hc.set(key,out);return out;}
 const LC=new Map();
 function ladder(v,k){if(LC.has(v))return LC.get(v);const a=[v];for(let i=1;i<=k;i++)a.push(act(a[i-1],true));assert(!act(a[k],true).size);LC.set(v,a);return a;}

 const pool=bas(4,2,0).slice();
 let rand=31073982;
 for(let i=pool.length-1;i>0;i--){rand=(Math.imul(rand,1664525)+1013904223)>>>0;const j=rand%(i+1);[pool[i],pool[j]]=[pool[j],pool[i]];}
 const rows=pool.slice(0,260);
 function splits(q,s){const out=new Map();for(let i=0;i<(1<<q.length);i++){
 const a=[],b=[];q.forEach((v,j)=>(i&(1<<j)?a:b).push(v));if(a.length===s)out.set(a.join(),[a,b]);
 }return [...out.values()];}
 function terms(d,s,k){return rows.map(t=>{
 const [v,w]=dec(t),out=[];
 for(const [a,b] of splits(v,d))for(const [c,e] of splits(w,s)){
 const w=(d+s)*n-2*[...a,...c].reduce((l,x)=>l+x,0),j=(k-w)/2;
 if(j>=0&&j<=k&&j%1===0)out.push([j,enc(a,c),enc(b,e)]);
 }
 return out;});}
 function cup(v,w,k,T){
 const a=ladder(v,k),b=ladder(w,k),out=new Map();
 T.forEach((ts,i)=>{
 let z=0;
 for(const [j,x,y] of ts)z=mod(z+(j%2?-1:1)*(a[j].get(x)||0)*(b[k-j].get(y)||0));
 if(z)out.set(rows[i],z);
 });
 return out;
 }
 const calc=(mark,up,mup)=>{
 const cols=new Map();
 function add(v){for(const [a,w] of cols){const c=v.get(a);if(!c)continue;for(const [b,d] of w){const y=mod((v.get(b)||0)-c*d);if(y)v.set(b,y);else v.delete(b)}}if(v.size){const [a,c]=v.entries().next().value;const s=inv(c);for(const [b,d] of v)v.set(b,mod(s*d));cols.set(a,v);}}
 let h=m(4,2,0),cp=0,ct=0;
 const produce=([d1,s1,d2,s2],isTriple,sym)=>{
  for(let k=0;k<=K;k++){const M=m(d1,s1,k),N=m(d2,s2,k),ctHere=sym?M*(M+(k%2?-1:1))/2:M*N;
   if(isTriple)ct+=ctHere;else cp+=ctHere;
   if(!ctHere||cols.size>=(isTriple?mup:up))continue;
   const a=highs(d1,s1,k),b=highs(d2,s2,k),T=terms(d1,s1,k);for(let i=0;i<a.length;i++)for(let j=sym?i+(k%2?1:0):0;j<b.length;j++){if(cols.size<(isTriple?mup:up))add(cup(a[i],b[j],k,T));}
  }
 };

 for(const g of [[0,2,4,0],[1,1,3,1],[2,0,2,2]])produce(g,false,false);
 const rankPair=cols.size;
 produce([3,0,1,2],true,false);produce([2,1,2,1],true,true);
 return {h,cp,ct,rankPair,rank:cols.size,up,mup};
 };
 return calc(true,100,121);
}
return verify(24,6,{});
};
return execute();
})();
return result;};
const alternating=()=>{const result = (() => {
const execute=()=>{
// Symmetric product / marked-carrier finite cut-image rank.
const P=65537,mod=a=>(a%P+P)%P;
function inv(a){let b=P-2,r=1;for(;b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r}
function assert(x){if(!x)throw Error("rank certificate")}
for(let d=2;d*d<=P;d++)assert(P%d!==0);
function verify(n,K,ceilings){

 const B=new Map(),mem=new Map(),hc=new Map(),pw=Array.from({length:6},(_,i)=>32**i);
 const enc=(a,b)=>a.reduce((t,j,i)=>t+(j+1)*pw[i+2],b.reduce((t,j,i)=>t+(j+1)*pw[i],0));
 function dec(t){if(!mem.has(t)){const a=[],b=[];let x=t;for(let i=0;i<6;i++,x=Math.floor(x/32))if(x%32)(i<2?b:a).push(x%32-1);mem.set(t,[a,b]);}return mem.get(t);}
 function bas(d,s,w){const id=[d,s,w].join(":");if(B.has(id))return B.get(id);
 const out=[],sum=((d+s)*n-w)/2;
 function lists(k,l,max){if(k===0)return [[]];const out=[];for(let j=l;j<=max;j++)for(const x of lists(k-1,j+1,max))out.push([j,...x]);return out;}
 if(!(sum%1||sum<0))for(const b of lists(s,0,n)){
 const rem=sum-b.reduce((x,y)=>x+y,0);
 function r(a,j,lo,s){if(!j){if(!s)out.push(enc(a,b));return;}for(let x=lo;x<=n&&j*x<=s&&s<=j*n;x++)r([...a,x],j-1,x,s-x);}
 r([],d,0,rem);
 }
 B.set(id,out);return out;
 }
 function act(v,down){const o=new Map(),j=down?1:-1;
 for(const [t,c] of v){
 const g=dec(t);
 for(let u=0;u<2;u++)for(let i=0;i<g[u].length;i++){
 const a=g[u][i],b=a+j;if(b<0||b>n||(u===1&&g[u].includes(b)))continue;
 const w=g[u].slice();w[i]=b;w.sort((a,b)=>a-b);
 const id=u?enc(g[0],w):enc(w,g[1]);
 const y=mod((o.get(id)||0)+c*(down?n-a:a));if(y)o.set(id,y);else o.delete(id);
 }}
 return o;}
 function m(d,s,k){return bas(d,s,k).length-bas(d,s,k+2).length;}
 function highs(d,s,w){const key=[d,s,w].join(":");if(hc.has(key))return hc.get(key);
 const a=bas(d,s,w),b=bas(d,s,w+2),idx=new Map(a.map((x,i)=>[x,i]));const rows=new Map(b.map(x=>[x,new Uint32Array(a.length)]));for(const x of a)for(const [y,c] of act([[x,1]],false))rows.get(y)[idx.get(x)]=c;
 const rr=[...rows.values()],piv=[];let j=0;
 for(let i=0;i<a.length&&j<rr.length;i++){let k=j;while(k<rr.length&&!rr[k][i])k++;if(k===rr.length)continue;[rr[j],rr[k]]=[rr[k],rr[j]];const c=inv(rr[j][i]);for(let l=i;l<a.length;l++)rr[j][l]=mod(rr[j][l]*c);for(k=j+1;k<rr.length;k++){const q=rr[k][i];if(q)for(let l=i;l<a.length;l++)rr[k][l]=mod(rr[k][l]-q*rr[j][l]);}piv.push(i);j++}
 assert(piv.length===b.length);
 const out=a.flatMap((_,i)=>{if(piv.includes(i))return [];const v=new Uint32Array(a.length);v[i]=1;for(let k=piv.length-1;k>=0;k--){let s=0;for(let l=piv[k]+1;l<a.length;l++)s=mod(s+rr[k][l]*v[l]);v[piv[k]]=mod(-s)}const x=new Map(a.flatMap((q,l)=>v[l]?[[q,v[l]]]:[]));assert(!act(x,false).size);return [x]});
 hc.set(key,out);return out;}
 const LC=new Map();
 function ladder(v,k){if(LC.has(v))return LC.get(v);const a=[v];for(let i=1;i<=k;i++)a.push(act(a[i-1],true));assert(!act(a[k],true).size);LC.set(v,a);return a;}

 const pool=bas(4,2,0).slice();
 let rand=6310825;
 for(let i=pool.length-1;i>0;i--){rand=(Math.imul(rand,1664525)+1013904223)>>>0;const j=rand%(i+1);[pool[i],pool[j]]=[pool[j],pool[i]];}
 const rows=pool.slice(0,270);
 function splits(q,s){const out=new Map();for(let i=0;i<(1<<q.length);i++){
 const a=[],b=[];q.forEach((v,j)=>(i&(1<<j)?a:b).push(v));if(a.length===s)out.set(a.join(),[a,b]);
 }return [...out.values()];}
 function terms(d,s,k){return rows.map(t=>{
 const [v,w]=dec(t),out=[];
 for(const [a,b] of splits(v,d))for(const [c,e] of splits(w,s)){
 const w=(d+s)*n-2*[...a,...c].reduce((l,x)=>l+x,0),j=(k-w)/2;
 if(j>=0&&j<=k&&j%1===0)out.push([j,enc(a,c),enc(b,e),c.reduce((sg,v)=>e.reduce((q,z)=>v>z?-q:q,sg),1)]);
 }
 return out;});}
 function cup(v,w,k,T){
 const a=ladder(v,k),b=ladder(w,k),out=new Map();
 T.forEach((ts,i)=>{
 let z=0;
 for(const [j,x,y,sg] of ts)z=mod(z+(j%2?-1:1)*sg*(a[j].get(x)||0)*(b[k-j].get(y)||0));
 if(z)out.set(rows[i],z);
 });
 return out;
 }
 const calc=(mark,up,mup)=>{
 const cols=new Map();
 function add(v){for(const [a,w] of cols){const c=v.get(a);if(!c)continue;for(const [b,d] of w){const y=mod((v.get(b)||0)-c*d);if(y)v.set(b,y);else v.delete(b)}}if(v.size){const [a,c]=v.entries().next().value;const s=inv(c);for(const [b,d] of v)v.set(b,mod(s*d));cols.set(a,v);}}
 let h=m(4,2,0),cp=0,ct=0;
 const produce=([d1,s1,d2,s2],isTriple,sym)=>{
  for(let k=0;k<=K;k++){const M=m(d1,s1,k),N=m(d2,s2,k),ctHere=sym?M*(M+(k%2?1:-1))/2:M*N;
   if(isTriple)ct+=ctHere;else cp+=ctHere;
   if(!ctHere||cols.size>=(isTriple?mup:up))continue;
   const a=highs(d1,s1,k),b=highs(d2,s2,k),T=terms(d1,s1,k);for(let i=0;i<a.length;i++)for(let j=sym?i+(k%2?0:1):0;j<b.length;j++){if(cols.size<(isTriple?mup:up))add(cup(a[i],b[j],k,T));}
  }
 };

 for(const g of [[0,2,4,0],[1,1,3,1],[2,0,2,2]])produce(g,false,false);
 const rankPair=cols.size;
 produce([3,0,1,2],true,false);produce([2,1,2,1],true,true);
 return {h,cp,ct,rankPair,rank:cols.size,up,mup};
 };
 return calc(true,147,77);
}
return verify(24,6,{});
};
return execute();
})();
return result;};
const a=symmetric(), b=alternating();
const verify=(x,t)=>{ const got=[x.h,x.cp,x.ct,x.rankPair,x.rank]; if(String(got)!==String(t)) throw Error("rank mismatch: "+got); };
verify(a,[222,126,21,100,121]); verify(b,[147,91,12,65,77]);
console.log(JSON.stringify({symmetric:a,alternating:b}));

// Independent subgroup character ceiling check.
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

const G=perms([0,1,2,3]).flatMap(g=>[[...g,4,5],[...g,5,4]]);
for(const s of [0,1]){
 const v=G.reduce((v,g)=>{const sign=s&&g[4]===5?-1:1, c=cycles(g,S);
 const row=[mult(24,c,0),cut(24,6,g),matching(24,6,g)]; return v.map((x,i)=>x+sign*row[i]);},[0,0,0]).map(x=>x/G.length);
 const target=s?[147,103,26]:[222,147,26];
 if(String(v)!==String(target))throw Error("subgroup character sum: "+v);
 console.log(JSON.stringify({alternating:!!s,ambientCutMatching:v}));
}
