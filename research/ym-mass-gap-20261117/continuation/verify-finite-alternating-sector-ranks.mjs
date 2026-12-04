// Node.js ES module; exact prime-field arithmetic. See manuscript-partial-color/FINITE-ALTERNATING-SECTOR-RANKS-2026-12-04.md
const results=(()=>{
// Finite sign-sector rank certificate, all prime-field products exact in binary64.
const P=65521,mod=a=>(a%P+P)%P;
function inv(a){let b=P-2,r=1;for(;b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r}
function assert(x){if(!x)throw Error("certificate")}
for(let d=2;d*d<=P;d++)assert(P%d!==0);
function verify(n,K){
 const B=new Map(),cache=new Map(),pw=Array.from({length:n+1},(_,i)=>2**i);
 function basis(d,w){let out=[],sum=(d*n-w)/2;if(sum%1||sum<0)return out;function rec(at,j,s,m){if(!j){if(s===0)out.push(m);return}for(let i=at;i+j<=n+1;i++){if(j*i+j*(j-1)/2>s)break;if(j*n-j*(j-1)/2<s)break;rec(i+1,j-1,s-i,m+pw[i]);}}rec(0,d,sum,0);return out;}
 function act(v,down){const out=new Map();for(const [a,c] of v){for(let i=0;i<=n;i++){if(!has(a,i))continue;const j=down?i+1:i-1;if(j<0||j>n||has(a,j))continue;const m=a-pw[i]+pw[j];out.set(m,mod((out.get(m)||0)+c*(down?n-i:i)));}} for(const [a,c] of out)if(!c)out.delete(a);return out}
 function has(a,i){return Math.floor(a/pw[i])%2===1}
 function ind(a){if(!cache.has(a))cache.set(a,Array.from({length:n+1},(_,i)=>i).filter(i=>has(a,i)));return cache.get(a)}
 function highs(d,w){const a=bas(d,w),b=bas(d,w+2),idx=new Map(a.map((x,i)=>[x,i]));const rows=new Map(b.map(x=>[x,new Uint32Array(a.length)]));for(const x of a){for(const [y,c] of act([[x,1]],false))rows.get(y)[idx.get(x)]=c}const rr=[...rows.values()],piv=[];let j=0;
 for(let i=0;i<a.length&&j<rr.length;i++){let k=j;while(k<rr.length&&!rr[k][i])k++;if(k===rr.length)continue;[rr[j],rr[k]]=[rr[k],rr[j]];const s=inv(rr[j][i]);for(let l=i;l<a.length;l++)rr[j][l]=mod(rr[j][l]*s);for(k=j+1;k<rr.length;k++){const c=rr[k][i];if(c)for(let l=i;l<a.length;l++)rr[k][l]=mod(rr[k][l]-c*rr[j][l])}piv.push(i);j++}
 assert(piv.length===b.length);
 return a.flatMap((_,i)=>{if(piv.includes(i))return [];const v=new Uint32Array(a.length);v[i]=1;for(let k=piv.length-1;k>=0;k--){let s=0;for(let l=piv[k]+1;l<a.length;l++)s=mod(s+rr[k][l]*v[l]);v[piv[k]]=mod(-s)}const x=new Map(a.flatMap((q,l)=>v[l]?[[q,v[l]]]:[]));assert(act(x,false).size===0);return [x]});
 }
 function bas(d,w){const key=d+":"+w;if(!B.has(key))B.set(key,basis(d,w));return B.get(key)}
 function m(d,w){return bas(d,w).length-bas(d,w+2).length;}
 function ladder(v,k){const a=[v];for(let i=1;i<=k;i++)a.push(act(a[i-1],true));assert(!act(a[k],true).size);return a;}
 function cup(v,w,k){const a=ladder(v,k),b=ladder(w,k),out=new Map();for(let j=0;j<=k;j++){for(const [x,c] of a[j])for(const [y,e] of b[k-j]){let sign=j,ok=true;for(const i of ind(x))for(const l of ind(y)){if(i===l)ok=false;if(i>l)sign++;}if(ok)out.set(x+y,mod((out.get(x+y)||0)+(sign%2?-1:1)*c*e));}}for(const [x,c] of out)if(!c)out.delete(x);assert(!act(out,false).size&&!act(out,true).size);return out;}
 const q=K>>1;assert(n>=6*q+2);
 let h=m(6,0),cp=0,ct=0,mp=0;
 for(let a=0;a<=n;a++)for(let b=a;b<=n;b++)for(let c=b;c<=Math.min(n,a+b);c++){
   if([a,b,c].some(j=>(n-j)%2!==1))continue;
   const r=[a,b,c].filter(j=>j<=q).length;if(r<2)continue;
   if(a<b&&b<c)mp+=r-1;
   else if(a!==c){const z=a===b?a:b,w=a===b?c:a;
    mp+=(a+b+c)%2 ? +(z<=q) : Math.max(0,+(z<=q)+(w<=q)-1);
   }
 }
 for(let k=0;k<=K;k++){cp+=m(2,k)*m(4,k);const t=m(3,k);ct+=t*(t+(k%2?1:-1))/2;}
 const cols=new Map();function add(v){for(const [a,w] of cols){const c=v.get(a);if(!c)continue;for(const [b,d] of w){const y=mod((v.get(b)||0)-c*d);if(y)v.set(b,y);else v.delete(b)}}if(v.size){const [a,c]=v.entries().next().value;const s=inv(c);for(const [b,d] of v)v.set(b,mod(s*d));cols.set(a,v);}}
 const up=Math.min(cp-mp,h),ut=Math.min(cp+ct-mp,h);assert(up>=0&&ut>=0);
 for(let k=0;k<=K&&cols.size<up;k++)if(m(2,k)&&m(4,k)){const a=highs(2,k),b=highs(4,k);for(const x of a)for(const y of b){if(cols.size<up)add(cup(x,y,k));}}
 const rp=cols.size;let tripleNonzero=0;
 for(let k=0;k<=K;k++)if(m(3,k)){const a=highs(3,k);for(let i=0;i<a.length;i++)for(let j=i+(k%2?0:1);j<a.length;j++){
  if(cols.size<ut||n===24){const w=cup(a[i],a[j],k);tripleNonzero+=+(w.size>0);add(w);}
 }}
 const rt=cols.size;assert(rp<=up&&rt<=ut);
 return {n,K,h,cp,ct,mp,rp,rt,up,ut,exact:rp===up&&rt===ut,unmatchedIfExact:rt===ut?cp+ct-mp-rt:null,tripleNonzero};
}
const all=[];for(let n=16;n<=33;n++)all.push(verify(n,Math.floor(n/4)));return all;
})();
if(results.length!==18||!results.every((v,i)=>v.exact&&v.mp===[0,1,0,1,0,1,0,1,2,1,2,1,2,1,2,1,2,5][i]&&v.unmatchedIfExact===Number(v.n===24))||results[8].tripleNonzero!==1) throw Error("rank checkpoint");
console.table(results);
