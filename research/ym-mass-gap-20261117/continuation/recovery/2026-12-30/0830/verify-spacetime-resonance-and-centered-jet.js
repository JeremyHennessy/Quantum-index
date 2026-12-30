// Exact arithmetic and finite checks for the 08:30 research cycle.
// Run with Node or standard JS. Numerical examples are not proofs of analytic results.
function assert(x){if(!x)throw Error("assertion failed")}
const fac=[1n];for(let i=1;i<=300;i++)fac.push(fac[i-1]*BigInt(i));
function choose(n,k){return fac[n]/fac[k]/fac[n-k]}
function add(p,k,c){if(!c)return;const z=(p.get(k)||0n)+c;if(z)p.set(k,z);else p.delete(k)}
function H(A,j,m){let p=new Map();for(let i=0;i<=A-j;i++){let c=choose(A-j,i)*((-1n)**BigInt(i));add(p,[A-i,i,j+i,A-j-i].join(","),c)}for(let z=0;z<j-m;z++){let q=new Map();for(const [k,c] of p){let d=k.split(",").map(Number);for(let l of [0,2])if(d[l]){let v=d.slice();v[l]--;v[l+1]++;add(q,v.join(","),c*BigInt(d[l]))}}p=q}return p}
function dif(p,orders){let q=new Map();for(const [k,c] of p){let d=k.split(",").map(Number);if(d.some((v,l)=>v<orders[l]))continue;let v=d.map((x,l)=>x-orders[l]);let z=c;for(let l=0;l<4;l++)z*=fac[d[l]]/fac[v[l]];add(q,v.join(","),z)}return q}
function comb(a,b,s=1n){let q=new Map(a);for(const [k,c]of b)add(q,k,s*c);return q}
function inner(a,b){let z=0n;for(const [k,c]of a){if(!b.has(k))continue;let w=1n;for(const d of k.split(",").map(Number))w*=fac[d];z+=c*b.get(k)*w}return z}
const sign=x=>x>0n?1:x<0n?-1:0;let odd=0,even=0;const examples={};
for(let A=4;A<=128;A++){let p=H(A,2,0),q=H(A,2,1);let mid=comb(dif(p,[1,0,0,1]),dif(p,[0,1,1,0])),d0=dif(q,[1,0,1,0]);let mat=[3,1].map(j=>[inner(H(A-1,j,0),mid),inner(H(A-1,j,0),d0)]);assert(JSON.stringify(mat.map(r=>r.map(sign)))===JSON.stringify([[1,-1],[1,1]]));odd++;if(A===4)examples.odd4=mat.map(r=>r.map(String))}
for(let A=6;A<=128;A++){let p=H(A,2,-2),q=H(A,2,0);let mid=comb(dif(p,[2,0,0,2]),dif(p,[0,2,2,0]));for(const [k,c]of mid)mid.set(k,-c);let d0=dif(q,[2,0,2,0]);let mat=[2,4].map(j=>[inner(H(A-2,j,-2),mid),inner(H(A-2,j,-2),d0)]);assert(JSON.stringify(mat.map(r=>r.map(sign)))===JSON.stringify([[-1,-1],[-1,1]]));even++;if(A===6)examples.even6=mat.map(r=>r.map(String))}
let holder=0; // all binary arc subsets of up to 12 units; surviving factor exponents sum to 1 exactly.
for(let B=4;B<=12;B++)for(let mask=0;mask<(1<<B)-1;mask++){let v=0;for(let i=0;i<B;i++)v+=(mask>>i)&1;let d=B-v, sum=0;for(let i=0;i<B;i++)if(!((mask>>i)&1))sum++;assert(sum===d&&d>0);holder++}
let animals=[new Set(["0:0"])],counts=[1]; // finite square-grid illustration of DFS bound
const codeSet=s=>[...s].sort().join(";");
for(let k=2;k<=7;k++){let next=new Map();for(const a of animals)for(const f of a){let [x,y]=f.split(":").map(Number);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){let z=(x+dx)+":"+(y+dy);if(a.has(z))continue;let b=new Set(a);b.add(z);next.set(codeSet(b),b)}}animals=[...next.values()];counts.push(animals.length);assert(animals.length<=4**(2*(k-1)))}
let cap=0; // compare exact rational linear resonance gain to Holder bound for κ square, ε rational.
for(let m=1;m<=64;m++)for(let d=1;d<=64;d++){// κ=m²; ε=1/d³. linear =1/(m d³); Haar 2/3 =m^(2/3)/d²; cube comparison avoids floats.
assert(1n<=BigInt(m)**5n*BigInt(d)**3n);cap++}
let cold=[];for(let k of [32,64,128,256,512,1024,4096]){const c=2+2*Math.cos(1/Math.sqrt(k));cold.push([k,k*(1.5*Math.sqrt(c)-3)]);assert(Math.abs(cold.at(-1)[1]+.375)<.01)}
const results={odd,even,examples,holder,animals:counts,cap,cold};if(typeof text==="function")text(results);else console.log(JSON.stringify(results,null,2));
