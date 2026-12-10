// Direct SU(2) coupling-basis overlap, with no truncated jet computation.
import assert from "node:assert/strict";
const cases=[
 [29,0,1],[29,4,3],[29,4,12],[29,4,26],[29,9,5],[29,9,15],[29,9,24],
 [31,9,19],[34,10,6],[34,10,19],[37,11,30],[40,12,22]
];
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
 const P13=[],P02=[];
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
   if(i<=q&&allowed(i,j))P02.push(highest(i,j,[0,2,1,3]));
   if(j<=q&&allowed(i,j))P13.push(highest(i,j,[0,2,1,3]));
 }
 assert.equal(P13.length,(q+1)**2);assert.equal(P02.length,(q+1)**2);
 const left=P13.length;
 const matrix=hard.map(h=>Int32Array.from([...P13,...P02].map(v=>normDot(v,h))));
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
 return {p,n,K,J,hard:hard.length,rank:left+sum,matrixEntries:hard.length*left*2,orthog};
}
const samples=[1000003,1000033].flatMap(p=>cases.map(([n,K,J])=>rankCheck(p,n,K,J)));
let bds=0,grades=0,strict=0,margin=0,empty=0;
const choose3=x=>x>=3?x*(x-1)*(x-2)/6:0;
for(let n=29;n<=240;n++)for(let K=0;(K<=Math.floor(9*n/29)||n-3*K>=4);K++){
 const {q,k,U,R,L}=params(n,K),C=Math.min(q+1,R-q);
 assert(n-q>U&&U>=q&&R>=q&&L>=C&&q+1>=C);
 if(K>Math.floor(9*n/29))margin++; if(k<0)empty++;
 let delta=0;
 for(let J=q+1;J<=n-q-1;J++){
   const d=n+q-J;assert(d>=2*q+1&&d<=n-1);
   let u=0,v=0;
   for(let b=0;b<=q;b++){
     const height=Math.min(R-q,J-q+b);
     u+=Math.min(q+1,height);v+=height;
   }
   assert.equal(v===u,R<=2*q+1||J===q+1);
   if(v>u)strict++;delta+=2*u;grades++;
 }
 assert.equal(delta,2*(C*L*(q+1)-choose3(C+1)));bds++;
}
// Independent dimension and nine-cut input for the in-scope example n=29, K=9.
const n=29,K=9,{q,k,R,L}=params(n,K);let dim=0,matchingUnion=0;
for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let J=0;J<=n;J++){
 if(Math.abs(i-j)>J||J>i+j)continue;
 dim++;if(Math.min(i,j,J)<=q)matchingUnion++;
}
const C=Math.min(q+1,R-q),extra=2*(C*L*(q+1)-choose3(C+1));
const r9=matchingUnion+6*choose3(k+3),cross=3*L*(q+1)**2+(q+1)**3-choose3(q+2);
assert.deepEqual([dim,r9,extra,r9+cross+extra],[13515,3200,960,5765]);
console.log(JSON.stringify({bds,grades,strict,margin,empty,samples,matchingUnion,r9,dim,extra}));
