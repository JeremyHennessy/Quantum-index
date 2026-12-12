// Segre cubic standard coordinates; fixture independent of bracket-strip and Cox models.
const assert=(x,m)=>{if(!x)throw Error(m)};
const base=16,pw=[1,16,256,4096,65536],exp=(m,i)=>Math.floor(m/pw[i])%base;
const plus=(a,b,s=1)=>{const r=new Map(a);for(const [k,v]of b){const x=(r.get(k)||0)+s*v;if(x)r.set(k,x);else r.delete(k)}return r};
const times=(a,b)=>{const r=new Map();for(const[i,x]of a)for(const[j,y]of b){const s=(r.get(i+j)||0)+x*y;if(s)r.set(i+j,s);else r.delete(i+j)}return r};
const c=x=>new Map(x?[[0,x]]:[]),v=i=>new Map([[pw[i],1]]);
const power=(a,k)=>{let r=c(1);while(k--)r=times(r,a);return r};
const sums=(a)=>a.reduce((s,v)=>plus(s,v),c(0));
const X=Array.from({length:5},(_,i)=>v(i)),Z=[...X,plus(c(0),sums(X),-1)];
const F=sums(Z.map(x=>power(x,3)));
function mon(n,D=5) {
 const out=[];if(n<0)return out;
 function go(i,n,e){if(i===D-1){out.push(e+n*pw[i]);return}for(let h=0;h<=n;h++)go(i+1,n-h,e+h*pw[i]);}
 go(0,n,0);return out;
}
function pairRet(a){if(!a.length)return [[]];return a.slice(1).flatMap((v,j)=>pairRet(a.slice(1,j+1).concat(a.slice(j+2))).map(r=>[[a[0],v],...r]));}
const planes=pairRet([0,1,2,3,4,5]).map(m=>m.slice(0,2).map(([i,j])=>plus(Z[i],Z[j])));
const nodes=[];
for(let i=1;i<5;i++)for(let j=i+1;j<6;j++){
 const sign=Z.map((_,k)=>k===0||k===i||k===j?1:-1);
 const L=[1,2,3,4].map((k)=>plus(Z[k],Z[0],-sign[k]));
 const Q=plus(sums(L.map((x,j)=>plus(c(0),power(x,2),sign[j+1]))),power(sums(L),2),sign[5]);
 nodes.push({L,Q});
}
assert(planes.length===15&&nodes.length===10,"full classical orbit counts");
const U=q=>{const P=q; const mod=n=>(n%=P)<0?n+P:n;const inv=n=>{let a=mod(n),r=1;for(let k=P-2;k;k>>=1){if(k&1)r=mod(r*a);a=mod(a*a)}assert(mod(r*n)===1,"prime pivot");return r};return {mod,inv}};
function rank(n,P){
 const {mod,inv}=U(P),monom=mon(n), ix=new Map(monom.map((m,j)=>[m,j])),pivots=[];
 let count=0;
 return {get r(){return count},put(A){
  const a=new Int32Array(monom.length);for(const[k,v]of A){assert(ix.has(k),"degree");a[ix.get(k)]=mod(v)}
  for(let i=0;i<a.length;i++){const x=a[i];if(!x)continue;
   if(pivots[i]){const t=pivots[i];for(let j=i;j<a.length;j++)a[j]=mod(a[j]-x*t[j]);}
   else {const b=inv(x);for(let j=i;j<a.length;j++)a[j]=mod(a[j]*b);pivots[i]=a;count++;return}
  }
 }};
}
function withMon(A,degree,put){
 for(const m of mon(degree))put(times(A,new Map([[m,1]])));
}
function finished(n,K,P){
 const k=n-(K>>1), r=Math.ceil((3*n-K)/2), S=rank(n,P);
 withMon(F,n-3,A=>S.put(A));
 const ambient=mon(n).length-S.r, relationRank=S.r;
 for(const [L,M]of planes)for(let h=0;h<=k;h++)withMon(times(power(L,h),power(M,k-h)),n-k,A=>S.put(A));
 const pair=S.r-relationRank;
 for(const {L,Q}of nodes)for(let j=Math.max(0,r-n);j<=Math.floor(n/2);j++){
  // The z-free lift in the proof is spanned by all x monomials of ordinary degree n-2j.
  for(const m of mon(n-2*j,4)){let A=power(Q,j);
   for(let l=0;l<4;l++)A=times(A,power(L[l],exp(m,l)));S.put(A);}
 }
 return {n,K,ambient,pair,all:S.r-relationRank,survivor:mon(n).length-S.r};
}
const cases=[[1,0,5],[2,0,15],[3,0,29],[4,1,55]];
const out=cases.map(([n,K,expect])=>{
 const a=finished(n,K,65521),b=finished(n,K,65519);
 assert(a.all===expect&&JSON.stringify(a)===JSON.stringify(b),"Cox comparison");
 return a;
});
const R=(n,q)=>(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,B=m=>m<2?0:m*(m-1)/2;
const T=(n,k)=>{let v=0;for(let j=0;j<=n;j++)if(Math.abs(2*j-n)<=k&&k<=2*j+n&&(n-k)%2===0)v++;return v};
let pc=0,tc=0,negative=0;
for(let n=1;n<=64;n++)for(let K=0;K<n;K++){
 const q=K>>1,k=n-q,r=Math.ceil((3*n-K)/2);
 let C=0;
 for(let j=k;j<=n;j++)C+=(j+1)*B(n-j+2);
 for(let j=k-1;j<=n-3;j++)C-=(j+1)*B(n-j-1);
 assert(C===R(n,q),"plane Hilbert");pc++;
 let lhs=0,rhs=0;
 for(let j=r-n;j<=Math.floor(n/2);j++)lhs+=(n-2*j+1)**2;
 for(let d=n%2;d<=K;d+=2)rhs+=T(n,d)**2;
 assert(lhs===rhs,"node Hilbert");tc++; if(lhs)negative++;
}
// Integral cubic and one explicit failure of the raw degree-2 node cube.
const r2=rank(2,65521);r2.put(nodes[0].Q);assert(r2.r===1,"nonzero second-degree node element");
const rawDegreeTwoCube=mon(2-3).length;assert(rawDegreeTwoCube===0,"ordinary powers cannot add it");
console.log({out,pc,tc,nonemptySymbolicButOrdinaryDegreeEmpty:negative,rawDegreeTwoCube});
