import assert from 'node:assert/strict';
const graph=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]];
const across=(s,x,y)=>((s>>x)^(s>>y))&1;
const cut=s=>graph.reduce((q,[x,y])=>q+across(s,x,y),0);
const pop=s=>s.toString(2).replaceAll('0','').length;
const cutoff=[0,0,0,0,0,0,0,0,0,0,0,0];
for(let s=0;s<64;s++)cutoff[cut(s)]++;
assert.equal(cutoff[8],4);assert.equal(cutoff.slice(9).reduce((a,b)=>a+b,0),0);
let spectra=0;
const groups=new Map(), expected={6:[2,1,1,1],7:[2,1,1,0],8:[1,0,0,0]};
const swap=(s,x,y)=>across(s,x,y)?s^((1<<x)|(1<<y)):s;
for(const k of [6,7,8]){
 const a=Array.from({length:32},(_,i)=>2*i+1).filter(s=>pop(s)===3&&cut(s)===k);groups.set(k,a);
 for(let n=8;n<=15;n++){
  const traces=[0,1,2,3].map(g=>a.reduce((r,s)=>{
   let t=s;if(g&1)t=swap(t,0,1);if(g&2)t=swap(t,3,4);
   assert(a.includes(t)||a.includes(t^63));
   return r+(t===s?1:t===(s^63)?(-1)**n:0);
  },0));
  const d=[1,-1].flatMap(v=>[1,-1].map(u=>(traces[0]+u*traces[1]+v*traces[2]+u*v*traces[3])/4));
  assert.deepEqual(d,expected[k]);spectra+=4;
 }
}
function C(n,k){let a=1n;for(let j=1n;j<=k;j++)a=a*(n-j+1n)/j;return a;}
function betaNormalized(a,b){
 // Direct integration of x^a(1-x)^b modulo a prime, independent of factorial ratio.
 const P=1009n, mod=x=>(x%P+P)%P;
 const inv=x=>{let k=P-2n,r=1n;for(;k;k>>=1n,x=mod(x*x))if(k&1n)r=mod(r*x);return r;};
 let s=0n;for(let j=0n;j<=b;j++)s=mod(s+(-1n)**j*C(b,j)*inv(a+j+1n));
 assert.equal(mod((a+b+1n)*s*C(a+b,b)),1n);
}
let overlaps=0;
for(let n=1n;n<=80n;n++)for(let d=0n;d<=3n;d++){
 betaNormalized((3n-d)*n,d*n);overlaps++;
}
console.log(JSON.stringify({cuts:64,symmetry_counts:spectra,overlap_checks:overlaps}));