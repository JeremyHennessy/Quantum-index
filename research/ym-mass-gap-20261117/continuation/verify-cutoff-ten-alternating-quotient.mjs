// Exact exterior-coordinate minor checks at the first nonzero alternating matching ambiguity. Based on verify-finite-alternating-sector-ranks.mjs; pair side is independently recoupled.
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

 const probes=bas(6,0).filter((_,i)=>i%101===0);
 function splits(t,k){const a=ind(t),out=[];for(let b=1;b<63;b++){const x=[],y=[];let sg=0;for(let i=0;i<6;i++)if((b>>i)&1){x.push(a[i]);sg+=y.length;}else y.push(a[i]);if(x.length===k)out.push([x,y,sg]);}return out;}
 const D2=new Map(probes.map(t=>[t,splits(t,2)])), D3=new Map(probes.map(t=>[t,splits(t,3)]));
 const key=a=>a.reduce((k,i)=>k+pw[i],0);
 const bc=Array.from({length:2*n+1},(_,i)=>{let c=[1];for(let j=1;j<=i;j++)c.push(mod(c.at(-1)*(i+1-j)*inv(j)));return c;});
 const pair=new Map(), fac=[1];for(let i=1;i<=2*n;i++)fac.push(mod(fac.at(-1)*i));
 for(let j=1;j<=n;j+=2){
  assert((n-j)%2===1);const r=n-j,v=new Map();for(let i=0;i<r-i;i++)v.set(pw[i]+pw[r-i],mod((i%2?-1:1)*bc[r][i]));
  assert(!act(v,false).size);
  pair.set(j,ladder(v,2*j).map((w,i)=>new Map([...w].map(([b,x])=>[b,mod(x*fac[2*j-i])]))));
 }
 function pcol(j1,j2,j3){
  const A=j1+j2-j3,B=j1+j3-j2,C=j2+j3-j1,W=new Map();
  for(let u=0;u<=A;u++)for(let v=0;v<=B;v++)for(let w=0;w<=C;w++){
     const id=(u+v)*100+A-u+w, cf=mod(((u+v+w)%2?-1:1)*bc[A][u]*bc[B][v]*bc[C][w]); W.set(id,mod((W.get(id)||0)+cf));
  }
  const out=new Map();
  for(const t of probes){let su=0;for(const [x,y,sg] of D2.get(t)){
   const i=x[0]+x[1]-n+j1,l=pair.get(j1)[i]?.get(key(x)); if(!l)continue;
   for(let v=0;v<4;v++)for(let w=v+1;w<4;w++){
    const j=y[v]+y[w]-n+j2,r=pair.get(j2)[j]?.get(pw[y[v]]+pw[y[w]]),cf=W.get(i*100+j); if(!r||!cf)continue;
    const rem=y.filter((_,j)=>j!==v&&j!==w),k=rem[0]+rem[1]-n+j3,last=pair.get(j3)[k]?.get(key(rem));if(!last)continue;
    su=mod(su+((sg+v+w-1)%2?-1:1)*mod(mod(l*r)*last)*cf);
   }
  }if(su)out.set(t,su);}
  return out;
 }
 function tcol(v,w,k){
  const a=ladder(v,k),b=ladder(w,k),out=new Map();
  for(const t of probes){let su=0;for(const [x,y,sg] of D3.get(t)){
    const j=x.reduce((a,b)=>a+b,0)-(3*n-k)/2;
    const l=a[j]?.get(key(x)),r=b[k-j]?.get(key(y));if(l&&r)su=mod(su+((sg+j)%2?-1:1)*l*r);
  }if(su)out.set(t,su);}
  return out;
 }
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

 let match=0, testsP=0;
 for(const a of pair.keys())if(a<=q)for(const b of pair.keys())if(b>a)for(const c of pair.keys())if(c>b&&c<=a+b){
   const v=pcol(a,b,c);if(q>=5&&a===3&&b===5&&c===7)match=v.size;add(v);testsP++;
 }
 const rp=cols.size;let tripleNonzero=0;
 for(let k=0;k<=K;k++)if(m(3,k)){const a=highs(3,k);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
    const w=tcol(a[i],a[j],k);tripleNonzero+=+(w.size>0);add(w);
 }}
 const rt=cols.size;assert(rp<=up&&rt<=ut);
 return {n,K,h,cp,ct,mp,rp,rt,up,ut,exact:rp===up&&rt===ut,unmatchedIfExact:rt===ut?cp+ct-mp-rt:null,tripleNonzero,probes:probes.length,testsP,match,rows:[...cols.keys()].map(ind)};
}
return [verify(24,6),verify(36,10),verify(38,10),verify(40,10),verify(42,10)];})();
const expected=[[24,6,2,4,1,2,2,2,1],[36,10,13,16,2,7,9,11,0],[38,10,16,17,1,7,10,11,0],[40,10,20,18,2,7,11,13,0],[42,10,24,19,1,7,12,13,0]];
for(let i=0;i<expected.length;i++){const x=results[i];const a=[x.n,x.K,x.h,x.cp,x.ct,x.mp,x.rp,x.rt,x.unmatchedIfExact];if(a.some((u,j)=>u!==expected[i][j]))throw Error('rank regression');if(x.K===10&&x.match===0)throw Error('missing ambiguity line');}
console.log(JSON.stringify(results));