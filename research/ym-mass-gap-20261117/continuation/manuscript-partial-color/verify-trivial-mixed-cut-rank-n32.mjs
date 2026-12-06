const execute=()=>{
// Symmetric product / marked-carrier finite cut-image rank.
const P=65521,mod=a=>(a%P+P)%P;
function inv(a){let b=P-2,r=1;for(;b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r}
function assert(x){if(!x)throw Error("rank certificate")}
for(let d=2;d*d<=P;d++)assert(P%d!==0);
function verify(n,K,ceilings){
 const B=new Map(),mem=new Map(),hc=new Map(),pw=Array.from({length:7},(_,i)=>64**(i+1));
 const encode=(a,z=0)=>a.reduce((x,y,i)=>x+(y+1)*pw[i],z);
 function dec(t){if(!mem.has(t)){const z=t%64,a=[];for(let y=Math.floor(t/64);y;y=Math.floor(y/64))a.push(y%64-1);mem.set(t,[a,z]);}return mem.get(t);}
 function bas(d,s,w){const id=[d,s,w].join(":");if(B.has(id))return B.get(id);
 const out=[],sum=((d+s)*n-w)/2;
 if(sum%1||sum<0){B.set(id,out);return out;}
 function rec(at,j,s0,t,i){if(!j){if(s0===0)out.push(t);return;}for(let x=at;x<=n;x++){if(j*x>s0||j*n<s0)break;rec(x,j-1,s0-x,t+(x+1)*pw[i],i+1);}}
 if(s)for(let j=0;j<=n;j++)rec(0,d,sum-j,j+1,0);else rec(0,d,sum,0,0);
 B.set(id,out);return out;
 }
 function act(v,down){const o=new Map(),j=down?1:-1;function put(m,y){o.set(m,mod((o.get(m)||0)+y));}
 for(const [t,c] of v){const [x,z]=dec(t);
  if(z){const a=z-1,zz=a+j;if(zz>=0&&zz<=n)put(t+j,c*(down?n-a:a));}
  for(let i=0;i<x.length;i++){const a=x[i],b=a+j;if(b<0||b>n)continue; const ar=x.slice();ar[i]=b;ar.sort((a,b)=>a-b);put(encode(ar,z),c*(down?n-a:a));}
 }
 for(const [t,c] of o)if(!c)o.delete(t);return o;
 }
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
 function cup(v,w,k){const a=ladder(v,k),b=ladder(w,k),out=new Map();for(let j=0;j<=k;j++){for(const [x,c] of a[j])for(const [y,e] of b[k-j]){const [v,z]=dec(x),[w,u]=dec(y);const t=encode(v.concat(w).sort((a,b)=>a-b),z+u);out.set(t,mod((out.get(t)||0)+(j%2?-1:1)*c*e));}}for(const [x,c] of out)if(!c)out.delete(x);assert(!act(out,false).size&&!act(out,true).size);return out;}
 const calc=(mark,up,mup)=>{
 const cols=new Map();
 function add(v){for(const [a,w] of cols){const c=v.get(a);if(!c)continue;for(const [b,d] of w){const y=mod((v.get(b)||0)-c*d);if(y)v.set(b,y);else v.delete(b)}}if(v.size){const [a,c]=v.entries().next().value;const s=inv(c);for(const [b,d] of v)v.set(b,mod(s*d));cols.set(a,v);}}
 let h=m(mark?5:6,mark?1:0,0),cp=0,ct=0;
 const produce=([d1,s1,d2,s2],isTriple)=>{
  for(let k=0;k<=K;k++){const M=m(d1,s1,k),N=m(d2,s2,k),sym=isTriple&&!mark,ctHere=sym?M*(M+(k%2?-1:1))/2:M*N;
   if(isTriple)ct+=ctHere;else cp+=ctHere;
   if(!ctHere||cols.size>=(isTriple?mup:up))continue;
   const a=highs(d1,s1,k),b=highs(d2,s2,k);for(let i=0;i<a.length;i++)for(let j=sym?i+(k%2?1:0):0;j<b.length;j++){if(cols.size<(isTriple?mup:up))add(cup(a[i],b[j],k));}
  }
 };
 for(const g of mark?[[1,1,4,0],[2,0,3,1]]:[[2,0,4,0]])produce(g,false);
 const rankPair=cols.size;produce(mark?[2,1,3,0]:[3,0,3,0],true);
 return {h,cp,ct,rankPair,rank:cols.size,up,mup};
 };
 return {n,K,trivial:calc(false,ceilings.a,ceilings.b)};
}

function match(n,K){
const q=K>>1;
let m6=0,m5=0;
for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=b;c<=n;c++){
if(!(Math.abs(a-b)<=c&&c<=a+b))continue;
const active=[a,b,c].filter(j=>j<=q).length;
if(active<2||(n-b)%2||(n-c)%2)continue;
m5+=b!==c?active-1:(a%2?+(b<=q):+(a<=q)+ +(b<=q)-1);
if(a>b||(n-a)%2)continue;
if(a<b&&b<c)m6+=active-1;
else if(a!==c){const rep=a===b?a:b,other=a===b?c:a;m6+=+(rep<=q)+ +(other<=q)-1;}
}
return [m6,m5];
}
function counts(n){
 const K=n>>2,N=3*n;
 const dp=Array.from({length:7},()=>Array(N+1).fill(0));dp[0][0]=1;
 for(let i=0;i<=n;i++)for(let d=1;d<=6;d++)for(let s=i;s<=N;s++)dp[d][s]+=dp[d-1][s-i];
 const mu=(d,k)=>{const s=(d*n-k)/2;return s%1||s<0?0:dp[d][s]-(dp[d][s-1]||0);};
 let h0=0,p=0,t=0,m=0;
 for(let a=0;2*a<=n;a++)for(let b=0;2*a+4*b<=n;b++)for(let c=0;2*a+4*b+6*c<=n;c++)if((n-2*a-4*b-6*c)%10===0)h0++;
 for(let k=0;k<=K;k+=2){p+=mu(2,k)*mu(4,k);const a=mu(3,k);t+=a*(a+1)/2;}
 for(let a=0;a<=n;a+=2)for(let b=a;b<=n;b+=2)for(let c=b;c<=a+b&&c<=n;c+=2){
 const active=[a,b,c].filter(j=>2*j<=K);m+=Math.max(0,new Set(active).size-1);
 }
 if(mu(6,0)!==h0)throw Error('classical ambient check');
 return {n,K,h0,p,t,m,pc:p-m,tc:p+t-m};
}
const a=counts(32), z=verify(32,a.K,{a:a.pc,b:a.tc});
const t=z.trivial;
assert([a.h0,a.p,a.t,a.m,t.h,t.cp,t.ct,t.rankPair,t.rank].join() === [54,33,6,5,54,33,6,28,34].join());
assert(match(32,8)[0]===a.m);
return {n:32,K:a.K,ambient:t.h,pairRank:t.rankPair,mixedRank:t.rank,survivors:t.h-t.rank,knownRelations:a.m};
};
console.log(execute());
