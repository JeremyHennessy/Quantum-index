// Exact polynomial SU(2) Casimir projectors in monomial coordinates.
// All vector coefficients and scalar checks are integers.
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function choose(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z;}
function add(v,i,a){if(a){const s=(v.get(i)||0n)+a;if(s)v.set(i,s);else v.delete(i);}}
let checks=0, laws=0, intersections=0, exactPath=0;
for(let n=1;n<=5;n++){
 const d=n+1, D=Array.from({length:6},(_,i)=>d**i);
 const digit=(x,i)=>Math.floor(x/D[i])%d;
 const bn=[...Array(d).keys()].map(i=>choose(n,i));
 const common=bn.reduce((a,b)=>a*b/gcd(a,b),1n);
 const inner=(x,y)=>{let s=0n;for(const [row,c] of x){const q=y.get(row)||0n;if(q)s+=c*q*D.reduce((a,_,i)=>a*(common/bn[digit(row,i)]),1n);}return s;};
 const Cas=(v,ix)=>{
  const y=new Map();
  for(const [i,c] of v){
   const H=ix.reduce((s,a)=>s+n-2*digit(i,a),0);
   add(y,i,BigInt(H*H+2*H)*c);
   for(const a of ix){
    const A=digit(i,a);if(!A)continue;
    const j=i-D[a];
    for(const b of ix){
     const B=digit(j,b);if(B<n)add(y,j+D[b],4n*BigInt(A*(n-B))*c);
    }
   }
  } return y;
 };
 const diff=(v,ix,e)=>{const w=Cas(v,ix);for(const [i,a] of v)add(w,i,-e*a);return w;};
 function proj(v,ix,ok){
  const vals=[];for(let k=n*ix.length%2;k<=n*ix.length;k+=2)vals.push([k,BigInt(k*(k+2))]);
  const den=vals.map(([,a])=>vals.reduce((p,[,b])=>a===b?p:p*(a-b),1n));
  const L=den.reduce((a,b)=>a*abs(b)/gcd(a,b),1n);
  const sum=new Map();
  for(let j=0;j<vals.length;j++)if(ok(vals[j][0])){
   let w=v;
   for(let k=0;k<vals.length;k++)if(j!==k)w=diff(w,ix,vals[k][1]);
   for(const [i,e] of w)add(sum,i,e*(L/den[j]));
  } return [sum,L];
 }
 for(const [match,tree] of [
  [[[0,2],[1,4],[3,5]],[[0,1],[2,3],[4,5]]],
  [[[0,3],[1,4],[2,5]],[[0,1],[0,1,2],[4,5]]]
 ]){
  let f=new Map([[0,1n]]);
  for(const [a,b] of match){
   const w=new Map();
   for(const [i,c] of f)for(let k=0;k<=n;k++)add(w,i+k*D[a]+(n-k)*D[b],c*bn[k]*(k%2?-1n:1n));
   f=w;
  }
  if(Cas(f,[0,1,2,3,4,5]).size)throw Error("not total singlet");
  const f2=inner(f,f);
  for(const K of new Set([0,...(n>=2?[1,Math.floor(n/4),Math.min(2,n-1)]:[])])){
   let psi=f,scale=1n;let sumLoss=0n, allDen=BigInt(d)**3n;
   for(const ix of tree){
    const [u,L]=proj(f,ix,k=>k<=K);
    let num=0n, den=BigInt(d)**BigInt(ix.length);
    if(ix.length===2)num=BigInt((Math.floor(K/2)+1)**2);
    else for(let k=n%2;k<=K;k+=2)num+=BigInt((k+1)**2);
    if(inner(f,u)*den!==L*f2*num)throw Error("rank marginal");
    sumLoss+=num*(allDen/den);laws++;
    const [t,J]=proj(psi,ix,k=>k>K);psi=t;scale*=J;
   }
   const aNum=BigInt((Math.floor(K/2)+1)**2), aDen=BigInt(d)**2n;
   const pi=tree.filter(q=>q.length===2);
   for(let i=0;i<pi.length;i++)for(let j=i+1;j<pi.length;j++){
    const [x,l]=proj(f,pi[i],k=>k<=K),[y,t]=proj(x,pi[j],k=>k<=K);
    if(inner(f,y)*aDen**2n!==l*t*f2*aNum**2n)throw Error('two pair independence');intersections++;
   }
   const p2=inner(psi,psi);
   if(tree.some(q=>q.length===3)&&2*K<n){
    let gNum=0n;for(let k=n%2;k<=K;k+=2)gNum+=BigInt((k+1)**2);
    const dd=BigInt(d)**4n, nn=dd-2n*aNum*aDen-gNum*BigInt(d)+aNum**2n;
    if(p2*dd!==scale**2n*f2*nn)throw Error('exact path');exactPath++;
   }if(!p2||p2*allDen<scale**2n*f2*(allDen-sumLoss))throw Error("union");
   const [w,L]=proj(psi,match[0],k=>k===0);
   if(inner(w,w)*scale**2n*f2 < L**2n*p2*p2)throw Error("cross overlap");
   checks++;
  }
 }
}
console.log(JSON.stringify({checks,laws,intersections,exactPath}));
