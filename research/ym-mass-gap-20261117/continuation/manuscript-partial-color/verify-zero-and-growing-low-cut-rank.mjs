// Actual multihomogeneous bracket polynomials in the injective sixth-spinor chart.
function verify(){
const P=65521,b=32,zero=()=>new Map([[0,1]]),mod=x=>(x%P+P)%P;
function inv(x){let y=1,k=P-2;for(;k;k>>=1,x=mod(x*x))if(k&1)y=mod(x*y);return y}
const axes=Array.from({length:5},(_,i)=>b**i),all=[0,1,2,3,4,5],pairs=all.flatMap((i)=>all.filter(j=>j>i).map(j=>[i,j]));
const triples=pairs.filter(([i,j])=>i>0).map(([i,j])=>[0,i,j]);
const add=(v,k,a)=>{if(!a)return;const x=mod((v.get(k)||0)+a);if(x)v.set(k,x);else v.delete(k);};
const memo=new Map;
function bracket(i,j,s){if(j===5||s===0)return zero();const key=i+","+j+","+s;if(memo.has(key))return memo.get(key);const w=new Map;let x=1;for(let k=0;k<=s;k++){add(w,axes[i]*k+axes[j]*(s-k),(k&1)?-x:x);x=mod(x*(s-k)*inv(k+1));}memo.set(key,w);return w;}
function poly(terms){let v=zero();for(const [i,j,s] of terms){const w=new Map;for(const [k,x] of v)for(const [l,y] of bracket(i,j,s))add(w,k+l,x*y);v=w;}return v;}
function* columns(n){
 for(const [i,j] of pairs){const [a,b,c,d]=all.filter(x=>x!==i&&x!==j);
  for(let k=0;k<=n;k++)yield poly([[i,j,n],[a,b,k],[c,d,k],[a,c,n-k],[b,d,n-k]]);
 }
 if(n%2===0)for(const p of triples){const q=all.filter(i=>!p.includes(i));yield poly([p,q].flatMap(([a,b,c])=>[[a,b,n/2],[a,c,n/2],[b,c,n/2]]));}
}
function rank(n){
 const bases=new Map();let input=0, coeff=0,pairRank;
 for(const v of columns(n)){
  if(input===15*(n+1))pairRank=bases.size;input++;coeff+=v.size;
  for(;;){let k=-1;for(const i of v.keys())if(i>k)k=i;if(k<0)break;
   const a=v.get(k),w=bases.get(k);
   if(w){for(const [i,x] of w)add(v,i,-a*x)}
   else{const ai=inv(a);for(const [i,x] of v)v.set(i,mod(x*ai));bases.set(k,v);break;}
  }
 }
 return {n,input,coeff,pairRank:pairRank??bases.size,totalRank:bases.size};
}
function exactRank(n){
 function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a;}
 function addI(m,k,v){const x=(m.get(k)||0n)+v;if(x)m.set(k,x);else m.delete(k);}
 function polyB(terms){let v=new Map([[0,1n]]);
  for(const [i,j,s] of terms){if(j===5||!s)continue;const w=new Map;let a=1n;
   for(let k=0;k<=s;k++){const M=axes[i]*k+axes[j]*(s-k),c=k%2?-a:a;for(const [e,x] of v)addI(w,e+M,x*c);a=a*BigInt(s-k)/BigInt(k+1);}
   v=w;
  }
  return v;
 }
 const out=[];
 for(const [i,j] of pairs){const [a,b,c,d]=all.filter(x=>x!==i&&x!==j);
  for(let k=0;k<=n;k++)out.push(polyB([[i,j,n],[a,b,k],[c,d,k],[a,c,n-k],[b,d,n-k]]));
 }
 const pairCount=out.length;
 if(n%2===0)for(const p of triples){const q=all.filter(i=>!p.includes(i));out.push(polyB([p,q].flatMap(([a,b,c])=>[[a,b,n/2],[a,c,n/2],[b,c,n/2]])));}
 const basis=new Map;let pairRank,k=0;
 for(let v of out){if(k++===pairCount)pairRank=basis.size;
  while(v.size){
   let key=-1;for(const i of v.keys())if(i>key)key=i;
   const w=basis.get(key),a=v.get(key);
   if(!w){basis.set(key,v);break;}
   const b=w.get(key),g=gcd(a,b),l=b/g,r=a/g;
   const need=new Map;for(const [i,x] of v)addI(need,i,l*x);for(const [i,x] of w)addI(need,i,-r*x);
   let c=0n;for(const x of need.values()){c=gcd(c,x);if(c===1n)break;}
   if(c>1n)for(const [i,x] of need)need.set(i,x/c);
   v=need;
  }
 }
 return {n,pairExact:pairRank??basis.size,totalExact:basis.size};
}
const exact=[3,6].map(exactRank);
const tests=Array.from({length:17},(_,i)=>rank(i));
for(const a of exact){const b=tests[a.n];if(a.pairExact!==b.pairRank||a.totalExact!==b.totalRank)throw Error('field undercount');}
function choose2(seq){return seq.flatMap((a,i)=>seq.slice(i+1).map(b=>[a,b]));}
function matches(seq){if(!seq.length)return [[]];return seq.slice(1).flatMap(j=>matches(seq.filter(i=>i!==seq[0]&&i!==j)).map(m=>[[seq[0],j],...m]));}
const M=matches(all);
const overlap=(a,b)=>a.filter(x=>b.includes(x)).length;
let matchingCross=0, splitOrientations=0, traceChecks=0;
for(let i=0;i<M.length;i++)for(let j=0;j<M.length;j++)if(i!==j){
 for(const a of choose2(M[i]))for(const b of choose2(M[j])){
  if(!a.some(x=>b.some(y=>overlap(x,y)===1)))throw Error("missing matching cross");
  matchingCross++;
 }
}
for(const [u,v] of choose2(triples)){
 if(![1,2].includes(overlap(u,v)))throw Error("triple orientation");
 splitOrientations++;
}
for(let n=2;n<=60;n++)for(let K=0;2*K<n;K++){
 let mu=0, bound=0;
 for(let S=n%2;S<=K;S+=2)bound+=S+1;
 for(let j=0;j<=2*n;j+=2){
  let s=0;
  for(let S=Math.abs(n-j);S<=Math.min(K,n+j);S+=2)s+=S+1;
  if(s*(n+1-K)>bound*(j+1))throw Error("partial trace cap");
  mu+=s;traceChecks++;
 }
 if(mu!==Array.from({length:K+1},(_,S)=>S).filter(S=>S%2===n%2).reduce((a,S)=>a+(S+1)**2,0))throw Error("CG multiplicity");
}
return {prime:P,tests,exact,matchingCross,splitOrientations,traceChecks};
}
console.log(JSON.stringify(verify(),null,2));
