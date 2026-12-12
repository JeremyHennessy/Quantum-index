// Exact rational computation on the compact three-square Hamiltonian strip.
// Tensor Haar integrals and raw link Casimirs; no selected spin truncation in Taylor coefficients.
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){const r=a%b;a=b;b=r}return a};
const rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero divisor");if(b<0n){a=-a;b=-b}if(!a)return [0n,1n];const g=gcd(a,b);return [a/g,b/g]};
const plus=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), neg=x=>[-x[0],x[1]];
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]), div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]);
const same=(x,y)=>x[0]===y[0]&&x[1]===y[1],str=x=>x[0]+"/"+x[1];
const R0=rat(0),R1=rat(1), D=12, blank="0".repeat(D), pp=new Map([[blank,R1]]);
const assert=(x,m)=>{if(!x)throw Error(m)};
const addTerm=(p,e,c)=>{const z=plus(p.get(e)??R0,c);if(z[0])p.set(e,z);else p.delete(e)};
const scale=(p,k)=>new Map([...p].filter(()=>k[0]).map(([e,c])=>[e,mul(c,k)]));
const sum=(...ps)=>{const out=new Map();for(const p of ps)for(const [e,c]of p)addTerm(out,e,c);return out};
const expkey=(a,b)=>Array.from(a,(x,i)=>String(+x+ +b[i])).join("");
const prod=(p,q)=>{const out=new Map();for(const [a,c]of p)for(const [b,d]of q)addTerm(out,expkey(a,b),mul(c,d));return out};
const x=i=>new Map([[blank.slice(0,i)+"1"+blank.slice(i+1),R1]]);
const t=[0,1,2].map(i=>x(4*i)),A=t.map(q=>scale(q,rat(2))),V=sum(...t);
const dot=(i,j)=>sum(...[1,2,3].map(a=>prod(x(4*i+a),x(4*j+a))));
const pairs=[[0,1],[0,2],[1,2]];
const vol=sum(...[[1,2,3,1],[2,3,1,1],[3,1,2,1],[1,3,2,-1],[3,2,1,-1],[2,1,3,-1]]
 .map(([a,b,c,s])=>scale(prod(prod(x(a),x(4+b)),x(8+c)),rat(s))));
const even=[pp,...t.map(p=>prod(p,p)),...pairs.map(([i,j])=>prod(t[i],t[j])),...pairs.map(([i,j])=>dot(i,j))];
const odd=[...t];
for(let i=0;i<3;i++)for(let j=i;j<3;j++)for(let k=j;k<3;k++)odd.push(prod(prod(t[i],t[j]),t[k]));
for(const [i,j]of pairs)for(let k=0;k<3;k++)odd.push(prod(t[k],dot(i,j)));
odd.push(vol);
const mc=new Map();
function moment(e) {
 if(mc.has(e))return mc.get(e);
 let z=R1;
 for(let j=0;j<D;j+=4){
  const a=e.slice(j,j+4).split("").map(Number);
  if(a.some(x=>x%2)){z=R0;break}
  let n=1n,d=1n,M=0;
  for(const v of a){for(let k=1;k<v;k+=2)n*=BigInt(k);M+=v/2}
  for(let k=0;k<M;k++)d*=BigInt(4+2*k);
  z=mul(z,rat(n,d));
 }
 mc.set(e,z);return z;
}
const inner=(p,q)=>{let out=R0;for(const[a,c]of p)for(const[b,d]of q)
 out=plus(out,mul(mul(c,d),moment(expkey(a,b)))); return out;};
// Unit quaternion product table: a*b = sign times unit component.
function qu(a,b) {
 if(!a)return [b,1];if(!b)return [a,1];if(a===b)return [0,-1];
 return [6-a-b,((b-a+3)%3===1)?1:-1];
}
const descriptors=[];
for(let j=0;j<3;j++)descriptors.push([[j,"L",1]]); // top tail becomes one axis-conjugated left Casimir
for(let j=0;j<3;j++)descriptors.push([[j,"R",-1],...Array.from({length:2-j},(_,k)=>[j+k+1,"C",1])]); // bottom tail
descriptors.push([[0,"R",-1],[1,"C",1],[2,"C",1]]); // left vertical
for(let j=0;j<3;j++)descriptors.push([[j,"R",1],...(j<2?[[j+1,"L",-1]]:[])]); // right variation on each retained vertical
function diff(p,ds,a) {
 const out=new Map();
 for(const[e,c]of p)for(const[j,typ,k]of ds)for(let b=0;b<4;b++){
  const parts=typ==="C"?[[qu(a,b),k],[qu(b,a),-k]]:typ==="L"?[[qu(a,b),k]]:[[qu(b,a),k]];
  for(const [[v,s],q]of parts){
   const target=4*j+v,from=4*j+b,degree=+e[target];if(!degree)continue;
   const ar=e.split("").map(Number);ar[target]--;ar[from]++;addTerm(out,ar.join(""),mul(c,rat(degree*s*q)));
  }
 }
 return out;
}
const K=p=>scale(sum(...descriptors.flatMap(ds=>[1,2,3].map(a=>diff(diff(p,ds,a),ds,a)))),rat(-1,2));
const P=p=>sum(...A.map(a=>scale(a,inner(a,p))));
const Q=p=>sum(p,scale(P(p),rat(-1)));
const gram=(bas,operator)=>{const O=bas.map(operator);return bas.map(p=>O.map(q=>inner(p,q)))};
const identity=z=>z;
const target=(p,makeP)=>sum(scale(p,rat(6)),scale(K(p),rat(-1)),...(makeP?[P(p)]:[]));
function solve(M,v) {
 const r=M.map((row,i)=>[...row,v[i]]),n=v.length;
 for(let i=0;i<n;i++){
   const j=r.findIndex((a,k)=>k>=i&&a[i][0]);assert(j>=i,"singular exact system "+i);
   [r[i],r[j]]=[r[j],r[i]];
   for(let k=i+1;k<n;k++)if(r[k][i][0]){
     const s=div(r[k][i],r[i][i]);
     for(let l=i;l<=n;l++)r[k][l]=plus(r[k][l],neg(mul(s,r[i][l])));
   }
 }
 const y=Array(n).fill(R0);
 for(let i=n-1;i>=0;i--){let s=r[i][n];for(let j=i+1;j<n;j++)s=plus(s,neg(mul(r[i][j],y[j])));y[i]=div(s,r[i][i]);}
 return y;
}
const comb=(basis,coords)=>sum(...basis.map((p,i)=>scale(p,coords[i])));
const em=gram(even,p=>target(p,false)), om=gram(odd,p=>target(p,true));
for(const M of [em,om])for(let i=0;i<M.length;i++)for(let j=0;j<M.length;j++)assert(same(M[i][j],M[j][i]),"Casimir selfadjointness");
function inv(src,bs,M,mode) {
 const ans=comb(bs,solve(M,bs.map(a=>inner(a,src))));
 const err=sum(target(ans,mode),scale(src,rat(-1)));
 assert(!inner(err,err)[0],"true polynomial inverse residual");
 return ans;
}
const VA=A.map(a=>prod(V,a)), W=VA.map(s=>inv(s,even,em,false)), BW=W.map(w=>Q(prod(V,w)));
const R2=BW.map(p=>inv(p,odd,om,true));
const M2=VA.map(p=>W.map(w=>inner(p,w))), N=W.map(w=>W.map(v=>inner(w,v)));
const prodM=(X,Y)=>X.map(row=>Y[0].map((_,j)=>row.reduce((s,v,i)=>plus(s,mul(v,Y[i][j])),R0)));
const NM=prodM(N,M2),MN=prodM(M2,N);
const M4=BW.map((w,i)=>R2.map((v,j)=>plus(inner(w,v),mul(rat(-1,2),plus(NM[i][j],MN[i][j])))));
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 assert(same(M2[i][j],M2[2-i][2-j])&&same(M4[i][j],M4[2-i][2-j]),"reflection");
 assert(same(M4[i][j],M4[j][i]),"symmetric");
}
const prev=[[-61, -5,0],[-5,-66,-5],[0,-5,-61]].map(row=>row.map(v=>rat(v,840)));
assert(prev.every((r,i)=>r.every((x,j)=>same(x,M2[i][j]))),"separate grade-4 denominator check");
const r0=[1,-1,1].map(x=>rat(x)),r3=[1,2,1].map(x=>rat(x));
const project=(M,p,q)=>p.reduce((s,x,i)=>q.reduce((z,y,j)=>plus(z,mul(mul(x,y),M[i][j])),s),R0);
assert(!project(M2,r3,r0)[0],"leading rotation vanishes");
const off=project(M4,r3,r0);
assert(off[0]!==0n,"fourth coefficient must be positive or negative");
console.log({even:even.length,odd:odd.length,M2:M2.map(r=>r.map(str)),M4:M4.map(r=>r.map(str)),offRaw:str(off),twoOffRaw:str(mul(rat(2),off)),moments:mc.size});

// Independent oracle: differentiate ten ORIGINAL link variables by finite sampling,
// then refix the actual spanning tree at every sample (no analytic descriptor reuse).
const vv=(a,b)=>a.map((v,i)=>v+b[i]), sc=(a,s)=>a.map(v=>v*s), invq=a=>[a[0],-a[1],-a[2],-a[3]];
const qunit=[1,0,0,0];
function qm(a,b){
 return [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
}
const coord=U=>{
 const T=[qunit],D=[U[6]];
 for(let i=0;i<3;i++){T.push(qm(T[i],U[i]));D.push(qm(D[i],U[3+i]));}
 const v=[qunit];for(let i=1;i<=3;i++)v.push(qm(qm(T[i],U[6+i]),invq(D[i])));
 return [1,2,3].flatMap(i=>qm(invq(v[i-1]),v[i]));
};
const ev=(p,y)=>[...p].reduce((s,[a,c])=>s+Number(c[0])/Number(c[1])*[...a].reduce((m,n,i)=>m*y[i]**(+n),1),0);
const hh=.0015, shapes=[...even,...odd],Kshape=shapes.map(K);
let rawChecks=0,maxRawError=0;
for(const seed of [1,4,7,12]){
 const U=Array.from({length:10},(_,j)=>{
   const z=[.9*Math.sin(seed+j+.3),.6*Math.cos(seed*2+.7*j),Math.sin(.9*j-.2*seed),.45+.7*Math.cos(j+.4*seed)];
   return sc(z,1/Math.hypot(...z));
 });
 const init=coord(U), samples=[];
 for(let e=0;e<10;e++)for(let a=1;a<=3;a++){
   const mods=[-2,-1,1,2].map(k=>{const q=qunit.map((v,i)=>i===0?Math.cos(k*hh):i===a?Math.sin(k*hh):0);
    const W=[...U];W[e]=qm(q,W[e]);return coord(W);});
   samples.push(mods);
 }
 shapes.forEach((p,j)=>{
   const f0=ev(p,init);
   const raw=samples.reduce((s,[a,b,c,d])=>s+(ev(p,a)-16*ev(p,b)+30*f0-16*ev(p,c)+ev(p,d))/(24*hh*hh),0);
   const err=Math.abs(raw-ev(Kshape[j],init));
   maxRawError=Math.max(err,maxRawError);
   assert(err<3e-7,"raw ten-link Casimir mismatch "+[j,err]);rawChecks++;
 });
}
console.log({rawChecks,maxRawError});
