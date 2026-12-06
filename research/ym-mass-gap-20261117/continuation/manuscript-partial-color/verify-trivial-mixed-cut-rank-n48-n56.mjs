const execute=()=>{
// Symmetric product / marked-carrier finite cut-image rank.
const P=65519,mod=a=>(a%P+P)%P;
function inv(a){let b=P-2,r=1;for(;b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r}
function assert(x){if(!x)throw Error("rank certificate")}
for(let d=2;d*d<=P;d++)assert(P%d!==0);
function verify(n,K,ceilings){
 const B=new Map(),mem=new Map(),hc=new Map(),pw=Array.from({length:7},(_,i)=>128**(i+1));
 const encode=(a,z=0)=>a.reduce((x,y,i)=>x+(y+1)*pw[i],z);
 function dec(t){if(!mem.has(t)){const z=t%128,a=[];for(let y=Math.floor(t/128);y;y=Math.floor(y/128))a.push(y%128-1);mem.set(t,[a,z]);}return mem.get(t);}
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
 for(let l=0;l<x.length;){let u=l+1,a=x[l];while(u<x.length&&x[u]===a)u++;if(down?a<n:a>0)put(t+j*pw[down?u-1:l],c*(u-l)*(down?n-a:a));l=u;}
 }
 for(const [t,c] of o)if(!c)o.delete(t);return o;
 }
 function m(d,s,k){return bas(d,s,k).length-bas(d,s,k+2).length;}
 const LC=new Map();
 function ladder(v,k){let a=LC.get(v);if(!a){a=[v];LC.set(v,a);}while(a.length<=k)a.push(act(a.at(-1),true));return a;}
 const mono=new Map([[encode([0]),1]]);
 const I=Array.from({length:7*n+1},(_,j)=>j?inv(j):0);
 function add(cols,v){for(const [a,w] of cols){const c=v.get(a);if(!c)continue;for(const [b,d] of w){const y=mod((v.get(b)||0)-c*d);if(y)v.set(b,y);else v.delete(b)}}if(v.size){const [a,c]=v.entries().next().value;const s=inv(c);for(const [b,d] of v)v.set(b,mod(s*d));cols.set(a,v);}}
 function combine(a,b){let i=0,j=0,k=0,t=0;while(i<a.length||j<b.length){const x=j===b.length||(i<a.length&&a[i]<=b[j])?a[i++]:b[j++];t+=(x+1)*pw[k++];}return t;}
 function tops(v,u,a,b,r,project=false){
   const y=ladder(v,r),z=ladder(u,r),out=new Map();let c=1;
   for(let i=0;i<=r;i++){
     const zr=[...z[r-i]].map(([t,val])=>[dec(t)[0],val]);
     const zz=project?zr.filter(([w])=>w[0]===0):null;
     for(const [t,h] of y[i]){const ch=mod(c*h),x=dec(t)[0];for(const [w,e] of (!project||x[0]===0?zr:zz)){
       const tt=combine(x,w),q=mod((out.get(tt)||0)+ch*e);if(q)out.set(tt,q);else out.delete(tt);
     }}
     if(i<r)c=mod(mod(-c*(r-i)*(b-r+i+1))*mod(I[i+1]*I[a-i]));
   }
   if(!project)assert(!act(out,false).size);return out;
 }
 function highs(d,s,w){
  assert(!s);const key=d+":"+w;if(hc.has(key))return hc.get(key);
  if(d===1)return w===n?[mono]:[];
  const expected=m(d,0,w),cols=new Map(),d1=d===4?2:d-1,d2=d-d1;
  for(let a=0;a<=d1*n&&cols.size<expected;a+=2){
    if(!m(d1,0,a))continue;
    for(let b=Math.max(Math.abs(a-w),d1===d2?a:0);b<=Math.min(a+w,d2*n)&&cols.size<expected;b+=2){
      if(!m(d2,0,b))continue;
      const r=(a+b-w)/2;
      if(d1===d2&&a===b&&r%2)continue;
      for(const v of highs(d1,0,a))for(const u of highs(d2,0,b))if(cols.size<expected)add(cols,tops(v,u,a,b,r));
    }
  }
  assert(cols.size===expected);const out=[...cols.values()];hc.set(key,out);return out;
 }
 function cup(v,w,k){return tops(v,w,k,k,k,true);}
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
const result=[];
for(const [n,target] of [[48,[141,80,13,13,67,80]],[56,[207,93,16,13,80,96]]]){
 const a=counts(n),t=verify(n,a.K,{a:a.pc,b:a.tc}).trivial;
 assert(match(n,a.K)[0]===a.m);
 assert([a.h0,a.p,a.t,a.m,t.rankPair,t.rank].join()===target.join());
 assert(a.h0===t.h&&a.p===t.cp&&a.t===t.ct);
 result.push({n,K:a.K,ambient:t.h,pairRank:t.rankPair,mixedRank:t.rank,surviving:t.h-t.rank});
}
return result;
};
console.log(execute());
