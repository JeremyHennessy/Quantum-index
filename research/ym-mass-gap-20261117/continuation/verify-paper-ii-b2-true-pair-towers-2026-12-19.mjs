// Run: node verify-paper-ii-b2-true-pair-towers-2026-12-19.mjs
// Literal BigInt coefficients; exact modular row operations (all residues < 11).
const expected={3:[60,60,150,150],5:[120,125,270,275],7:[180,185,390,395]};
const assert=(x,m)=>{if(!x)throw Error(m)};
let checked=0;
const ok=(x,m)=>{assert(x,m);checked++};
const bin=(n,k)=>{let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
const sign=n=>n%2?-1n:1n;
const plus=(m,k,v)=>{if(!v)return;const z=(m.get(k)||0n)+v;z?m.set(k,z):m.delete(k)};
const labs=[0,1,2,3,4,5], edges=(L)=>L.flatMap((u,a)=>L.slice(a+1).map(v=>[u,v]));
const bx=[0,1,2,4,5],ex=[3,6,7,8,9],coef=[[1,-1,1,0,0],[-1,0,0,-1,1],[-1,1,-1,-1,1],[-1,0,-1,0,1],[1,-1,0,1,0]];
for(const P of [3,5,7]){
 const p=BigInt(P),B=2*P+1,X=labs.map(i=>B**i),cache=new Map;
 const E=(m,i,j,n)=>{const z=new Map;for(let k=0;k<=n;k++){const c=sign(n-k)*bin(n,k),u=k*X[i]+(n-k)*X[j];for(const [x,v] of m)plus(z,x+u,c*v)}return z};
 const prod=es=>es.reduce((m,[i,j,n])=>E(m,i,j,n),new Map([[0,1n]]));
 const reduce=x=>Number((x%p+p)%p), digit=k=>{let n=0;for(let i=0;i<6;i++){if(k%B%P)++n;k=Math.floor(k/B);}ok(k===0,"radix overflow");return n};
 const project=q=>{const z=new Map;for(const [k,b] of q){if(!cache.has(k))cache.set(k,digit(k));if(cache.get(k)!==2)continue;const v=reduce(b);if(v)z.set(k,v);}return z;};
 const inv=Array.from({length:P},(_,x)=>Array.from({length:P},(_,y)=>y).find(y=>x*y%P===1)||0);
 const rank=(rows,desc)=>{const basis=new Map;for(const row of rows){const z=new Map(row);while(z.size){
   let k=desc?-Infinity:Infinity;for(const u of z.keys())if(desc?u>k:u<k)k=u;
   const t=z.get(k),b=basis.get(k);
   if(!b){const v=inv[t];ok(t*v%P===1,"nonunit pivot");basis.set(k,new Map([...z].map(([j,q])=>[j,q*v%P])));break}
   for(const [j,q] of b){const a=((z.get(j)||0)+P*P-t*q)%P;a?z.set(j,a):z.delete(j);}
 }}return basis.size};
 const R=[],S=[];
 for(const [i,j] of edges(labs)){
   const [u,v,w,z]=labs.filter(x=>x!==i&&x!==j);
   for(let a=0;a<=2*P;a++){
     const q=project(prod([[i,j,2*P],[u,v,a],[w,z,a],[u,w,2*P-a],[v,z,2*P-a]]));
     if(a%P===0)ok(!q.size,"pure Frobenius must vanish");
     if(q.size)R.push(q);
   }
   for(let a=0;a<2*P;a++){
     const f=prod([[i,j,2*P],[u,v,a],[w,z,a],[u,w,2*P-1-a],[v,z,2*P-1-a]]),q=new Map;
     for(const [k,w0] of f){plus(q,k+X[u]+X[z],w0);plus(q,k+X[v]+X[w],w0)}
     S.push(project(q));
   }
 }
 const tr=k=>edges(labs.slice(1)).map(([i,j])=>{const U=[0,i,j];return prod([...edges(U),...edges(labs.filter(x=>!U.includes(x)))].map(([u,v])=>[u,v,k]))});
 const t=tr(1),f=tr(P);
 for(const x of f)ok(!project(x).size,"pure triple Frobenius must vanish");
 const W=ex.map((j,i)=>{const c=new Map(t[j]),w=new Map(f[j]);for(let l=0;l<5;l++){for(const [k,v] of t[bx[l]])plus(c,k,-BigInt(coef[i][l])*v);for(const [k,v] of f[bx[l]])plus(w,k,-BigInt(coef[i][l])*v);}
 ok(c.size===0,"false integral relation");for(const [k,v] of w){ok(v%p===0n,"inexact division");w.set(k,v/p)}return project(w);});
 // One prefix pass per basis order; reverse order means reverse monomial pivots,
 // not reverse family order (which would change which increment is measured).
 for(const flip of [false,true]){
 const out=[rank(R,flip),rank([...R,...W],flip),rank([...R,...S],flip),rank([...R,...S,...W],flip)];
 ok(String(out)===String(expected[P]),"rank mismatch p="+P+" "+out);
 }
 console.log(P,expected[P]);
}
console.log(checked+" exact certificate checks before the repeated-multiplication fixture");

let fastChecks=0;
function verify(b){if(!b)throw Error("residue check");fastChecks++}
for(const ell of [3,5,7,9,11,25,49])for(let s=1;s<ell;s++){
 const p=[3,5,7,11].find(p=>ell%p===0),mod=x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
 // Inverse check by literal repeated multiplication in the monomial ring
 // truncated by x^ell+1=0, with no coefficient projection until the end.
 const D=ell+1,B=[1,D,D**2,D**3];let row=new Map([[0,1]]);
 const expand=(i,j)=>{const r=new Map;for(const [x,v] of row)for(const [k,a] of [[i,v],[j,-v]]){const y=x+B[k],w=((r.get(y)||0)+p+a)%p;w?r.set(y,w):r.delete(y)}row=r;};
 for(let i=0;i<s;i++){expand(0,1);expand(2,3);}
 for(let i=s;i<ell;i++){expand(0,2);expand(1,3);}
 const out=[];
 for(const [x,v] of row){let n=x,good=true;for(let i=0;i<4;i++){const a=n%D;good=good&&(a===0||a===ell);n=Math.floor(n/D);}if(good)out.push([x,v]);}
 verify(out.length===2);
 verify(out.every(([x,v])=>v===mod(-1n)&&(x===ell*(B[0]+B[3])||x===ell*(B[1]+B[2]))));
}
console.log(fastChecks+" direct repeated-multiplication residue checks");

