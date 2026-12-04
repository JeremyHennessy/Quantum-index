// Exact finite identity and periodic routing fixture, Node.js (no dependencies).
const ck=(v,msg)=>{if(!v)throw Error(msg)};
function add(a,b){return a.map((v,i)=>v+b[i]);}
function sub(a,b){return a.map((v,i)=>v-b[i]);}
function mul(a,b){const [w,x,y,z]=a,[W,X,Y,Z]=b;return [w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W];}
function sq(a){return a.reduce((s,x)=>s+x*x,0n);}
const I=[0n,1n,0n,0n],J=[0n,0n,1n,0n],K=[0n,0n,0n,1n];
let quaternionChecks=0,loopChecks=0;
for(let X=-6n;X<=6n;X++)for(let Y=-6n;Y<=6n;Y++)for(let Z=-6n;Z<=6n;Z++){
 const k=X*X+Y*Y+Z*Z,den=1n+k,u=[1n-k,2n*X,2n*Y,2n*Z];
 ck(sq(u)===den*den,"unit parametrization");
 const q=sq(sub(mul(I,u),mul(u,I)))+sq(sub(mul(J,u),mul(u,J)))+sq(add(mul(K,u),mul(u,K)));
 ck(q===4n*den*den+8n*u[3]*u[3],"chiral exact identity");
 quaternionChecks++;
}
for(const L of [4,6,8,10])for(let X=0;X<L;X++)for(let Y=0;Y<L;Y++)for(let Z=0;Z<L;Z++){
 if((X+Y+Z)%2)continue;
 const r=[X,Y,Z],step=(v,i)=>v.map((x,k)=>(x+(k===i?1:0))%L);
 const blacks=new Set(),turns=new Set(),bonds=new Map();
 const addBond=(x,y)=>{const key=[x.join(","),y.join(",")].sort().join("|");bonds.set(key,1+(bonds.get(key)||0));};
 for(const [i,j] of [[0,1],[0,2],[1,2]]){
  const a=step(r,i),b=step(r,j),d=step(a,j); ck(d.join()===step(b,i).join(),"closure");
  for(const v of [a,b]){blacks.add(v.join());turns.add([v.join(),r.join(),d.join()].join("|"));addBond(r,v);addBond(v,d);}
 }
 ck(blacks.size===3&&turns.size===6&&bonds.size===9&&Math.max(...bonds.values())===2,"packet congestion");
 loopChecks++;
}
console.log({quaternionChecks,loopChecks});
