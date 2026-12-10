// True tensor-Clebsch overlaps and independent Laurent-jet/mixed-rank checks.
import assert from "node:assert/strict";
const cases=[[29,4,12],[29,9,15],[31,9,19],[34,10,19],[40,10,6],[40,10,22]];
function params(n,K){const q=K>>1,k=K-((K-n)&1),U=(n+k)/2;return {q,k,U,R:n-U-1,L:n-2*q-1};}
function rankCheck(p,n,K,J){
 const {q,R}=params(n,K),max=2*n+1,P=p, mod=x=>(x%P+P)%P;
 const pow=(x,k)=>{let a=1;for(;k;k>>=1,x=x*x%P)if(k&1)a=a*x%P;return a;};
 const inv=x=>{assert(x>0);return pow(x,P-2)};
 const C=Array.from({length:max+1},(_,i)=>Array(i+1).fill(1));
 for(let i=2;i<=max;i++)for(let k=1;k<i;k++)C[i][k]=(C[i-1][k-1]+C[i-1][k])%P;
 const choose=(i,k)=>k>=0&&k<=i?C[i][k]:0;
 const pc=new Map();
 // Input x^(2j-u)y^u in the spin-j factor, coupled into V_n tensor V_n.
 // First polarize across V_j tensor V_j then multiply by the singlet bracket.
 function pair(j,u){
   const key=j*(max+1)+u;
   if(pc.has(key))return pc.get(key);
   const r=n-j,h=r+u,w=new Int32Array(n+1),scale=inv(choose(2*j,u));
   for(let b=Math.max(0,u-j);b<=Math.min(u,j);b++){
     const v=choose(j,b)*choose(j,u-b)%P*scale%P;
     for(let s=0;s<=r;s++)w[b+s]=mod(w[b+s]+((s&1)?-1:1)*v*choose(r,s));
   }
   const out=[];for(let b=0;b<=n;b++)if(w[b]){assert(h-b>=0&&h-b<=n);out.push([b,h-b,w[b]]);}
   pc.set(key,out);return out;
 }
 // Encode tensor monomials in base n+1. Pair factors assigned to selected slots.
 const N=n+1,base=[1,N,N**2,N**3],degree=2*n-J;
 function highest(i,j,slots){
   const e=i+j-J;assert(0<=e&&e<=2*Math.min(i,j));const v=new Map();
   for(let a=0;a<=e;a++){
     const part=choose(e,a)*(a&1?-1:1);
     for(const [b,c,u] of pair(i,a))for(const [d,f,w] of pair(j,e-a)){
       const key=b*base[slots[0]]+c*base[slots[1]]+d*base[slots[2]]+f*base[slots[3]];
       v.set(key,mod((v.get(key)??0)+(part*u%P)*w));
     }
   }
   for(const [s,c] of v)if(c===0)v.delete(s);
   assert(v.size>0);
   return v;
 }
 const hc=Array.from({length:n+1},(_,x)=>inv(choose(n,x)));
 const wc=new Map();
 function precision(key){if(wc.has(key))return wc.get(key);
   let u=key,w=1,sum=0;for(let k=0;k<4;k++){const x=u%N;u=Math.floor(u/N);sum+=x;w=w*hc[x]%P;}
   assert.equal(sum,degree);wc.set(key,w);return w;
 }
 function normDot(a,b){
   let total=0;for(const [k,w] of a){const x=b.get(k);if(x!==undefined)total=(total+w*x%P*precision(k))%P;}
   return total;
 }
 const allowed=(i,j)=>Math.abs(i-j)<=J&&J<=i+j;
 const hard=[];
 for(let i=n-R;i<=n;i++)for(let j=n-q;j<=n;j++)if(allowed(i,j))hard.push(highest(i,j,[0,1,2,3]));
 let orthog=0;
 for(let a=0;a<hard.length;a++){
   assert(normDot(hard[a],hard[a]));
   // Orthogonality independent check on successive matched rows.
   if(a){assert.equal(normDot(hard[a-1],hard[a]),0);orthog++;}
 }
 const P13=[],P02=[],P03=[];
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
   if(i<=q&&allowed(i,j)){P02.push(highest(i,j,[0,2,1,3]));P03.push(highest(i,j,[0,3,1,2]));}
   if(j<=q&&allowed(i,j))P13.push(highest(i,j,[0,2,1,3]));
 }
 assert.equal(P13.length,(q+1)**2);assert.equal(P02.length,(q+1)**2);
 const left=P13.length;
 const matrix=hard.map(h=>Int32Array.from([...P13,...P02,...P03].map(v=>normDot(v,h))));
 function rank(cols){
  const s=matrix.map(m=>m.slice(0,cols));let r=0;
  for(let c=0;c<cols&&r<s.length;c++){
    const pivot=s.findIndex((v,j)=>j>=r&&v[c]!==0);
    if(pivot<0)continue;[s[pivot],s[r]]=[s[r],s[pivot]];const z=inv(s[r][c]);
    for(let j=r+1;j<s.length;j++){
      if(s[j][c]===0)continue;const v=s[j][c]*z%P;
      for(let k=c;k<cols;k++)s[j][k]=mod(s[j][k]-v*s[r][k]);
    }r++;
   }return r;
 }
 const sum=Array.from({length:q+1},(_,b)=>Math.min(q+1,R-q,J-q+b)).reduce((a,b)=>a+b,0);
 assert.equal(rank(left),left);assert.equal(rank(2*left),left+sum);
 const extra=Array.from({length:q+1},(_,b)=>gain(R,q,J,b)).reduce((a,b)=>a+b,0);
 const old=rank(2*left),joined=rank(3*left);
 assert(joined>=old+extra,[p,n,K,J,old,joined,extra]);
 return {p,n,K,J,hard:hard.length,old,joined,extra,matrixEntries:hard.length*left*3,orthog};
}

function gain(R,q,J,b){return Math.min(Math.floor((b+1)/2),Math.max(0,J-2*q+b-1),Math.max(0,R-2*q-1));}
const samples=[1000003,1000033].flatMap(p=>cases.map(([n,K,J])=>rankCheck(p,n,K,J)));
let grades=0,pivots=0,partitions=0,positive=0;
const P=1000003,mod=x=>(x%P+P)%P;
function pow(x,k){let v=1;for(;k;k>>=1,x=x*x%P)if(k&1)v=v*x%P;return v;}
const iv=x=>pow(x,P-2);
const pascal=Array.from({length:150},(_,i)=>Array(i+1).fill(1));
for(let i=2;i<pascal.length;i++)for(let j=1;j<i;j++)pascal[i][j]=(pascal[i-1][j-1]+pascal[i-1][j])%P;
for(let q=1;q<=32;q++)for(let t=0;t<q;t++){
 const m=4*q+1,k=Math.min(t+1,q-t),edge=k;
 const A=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>pascal[m][edge+i-j]));
 for(let i=0;i<k;i++){assert(A[i][i]);const ainv=iv(A[i][i]);
  for(let r=i+1;r<k;r++){const factor=A[r][i]*ainv%P;
    for(let j=i;j<k;j++)A[r][j]=mod(A[r][j]-factor*A[i][j]);}
  pivots++;
 }partitions++;
}
function integerSum(n,K){
 const {R,q}=params(n,K),D=Math.max(0,R-2*q-1);
 let total=0;
 for(let b=0;b<=q;b++){
   const d=Math.min(Math.floor((b+1)/2),D);
   const lo=q+1,hi=n-q-1,shift=2*q-b+1;
   const start=Math.max(lo,shift+1),end=Math.min(hi,shift+d);
   const ramp=d>0&&end>=start?(end-start+1)*(start+end-2*shift)/2:0;
   total+=ramp+d*Math.max(0,hi-Math.max(lo,shift+d+1)+1);
 }return 2*total;
}
for(let n=29;n<=180;n++)for(let K=0;(K<=Math.floor(9*n/29)||n-3*K>=4);K++){
 const {R,q}=params(n,K);let total=0;
 for(let J=q+1;J<=n-q-1;J++)for(let b=0;b<=q;b++){
   const rr=Math.floor((b+1)/2),h=J-q+b,d=gain(R,q,J,b);
   const a=new Set(Array.from({length:q+1},(_,i)=>i));
   for(let l=0;l<=q;l++)a.add(l-h);
   const before=Math.min(R+1,a.size);
   if(n<=46) {
     for(let l=1;l<=rr;l++)a.add(-l);
     assert.equal(Math.min(R+1,a.size)-before,d);
   }
   assert(before+d<=q+1+Math.min(R-q,h));
   positive+=d>0?1:0;total+=2*d;grades++;
 }
 assert.equal(total,integerSum(n,K));
}
const convergence=[];
for(const n of [400,1000,4000,20000]){
 const x=integerSum(n,n/4)/(((n+1)**3+(n+1))/2);
 assert(Math.abs(x-11/1024)<0.0009);convergence.push([n,x]);
}
assert.equal(393/512-11/1024,775/1024);
console.log(JSON.stringify({samples,positive,grades,pivots,partitions,convergence}));
