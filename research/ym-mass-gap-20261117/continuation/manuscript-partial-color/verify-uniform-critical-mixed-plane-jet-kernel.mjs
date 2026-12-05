// Exact diagnostics for the uniform proof; no large-degree minor computations.
const yes=(v,m)=>{if(!v)throw Error(m);};
const key=a=>a.join(",");
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-1-i},(_,j)=>[i,i+j+1])).flat();
const comps=(b,d)=>b===1?[[d]]:Array.from({length:d+1},(_,i)=>comps(b-1,d-i).map(v=>[i,...v])).flat();
const zero=n=>Array(n).fill(0);
const add=(P,a,c)=>{let h=key(a);P.set(h,(P.get(h)||0n)+c);};
const choose=(n,k)=>{let q=1n;for(let j=0;j<k;j++)q=q*BigInt(n-j)/BigInt(j+1);return q;};
const get=(W,a)=>W.get(key(a))||0n;
function weights(n,k) {
 let W=new Map([[key(zero(n)),1n]]);
 for(const [i,j] of pairs(n)){
  const N=new Map;
  for(const [h,c] of W)for(let d=-k;d<=k;d++){
    const a=h.split(",").map(Number);
    a[i]+=d;a[j]-=d;
    add(N,a,c*(d%2?-1n:1n)*choose(2*k,k+d));
  }
  W=N;
 }
 return W;
}
// k xi_i, with alpha=1/k. Monomial quotient expansion is exact.
function op(a,i,k){
 const P=new Map;add(P,a,BigInt(a[i]-k*i));
 for(let j=0;j<a.length;j++)if(j!==i){
  const A=a[i],B=a[j],mn=Math.min(A,B),mx=Math.max(A,B);
  for(let l=mn;l<mx;l++){
   const v=a.slice();v[i]=l+(j<i?1:0);v[j]=A+B-v[i];
   add(P,v,BigInt((A>B?1:-1)*k));
  }
 }
 return P;
}
let adjoints=0,support=0,node=0;
for(const n of [3,4,5])for(const k of [1,2,3]){
 const W=weights(n,k);
 for(let d=0;d<=4;d++){
  const L=comps(n,d);
  for(let i=0;i<n;i++)for(const a of L)for(const b of L){
    let p=0n,q=0n;
    for(const [u,c] of op(a,i,k))p+=c*get(W,u.split(",").map((x,j)=>b[j]-Number(x)));
    for(const [v,c] of op(b,i,k))q+=c*get(W,v.split(",").map((x,j)=>Number(x)-a[j]));
    yes(p===q,"Hermitian Laurent constant term");adjoints++;
  }
 }
}
for(let m=1;m<=13;m++)for(const a of comps(5,2*m).filter(v=>Math.max(...v)<=m))for(let i=0;i<5;i++){
 const corner=a.filter(x=>x===m).length===2;
 for(const [v,c] of op(a,i,3))if(c){
  const b=v.split(",").map(Number);
  yes(Math.max(...b)<=m&&b.every(x=>x>=0)&&b.reduce((x,y)=>x+y)===2*m,"cap");
  if(!corner)yes(b.filter(x=>x===m).length<2,"strict lower subspace");
  support++;
 }
}
for(const [i,j] of pairs(5)){
 const gamma=Array.from({length:5},(_,u)=>u===i||u===j?1:0);
 yes(gamma.reduce((s,x)=>s+5*x-2,0)===0,"standard edge map");
 for(let k=0;k<4;k++){
  const a=gamma[k]-gamma[4];
  yes(a===Number(i===k||j===k)-Number(i===4||j===4),"centered corner map");
  node++;
 }
}
console.log(JSON.stringify({adjoints,support,node}));