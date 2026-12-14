// Exact finite SU(2) pair relations, n=8 cutoff K=2. Node, no dependencies.
// Labels 0,...,4 are the active five vertices and 5 is the spectator.
function check(ok,why){if(!ok)throw Error(why);}
function* perms(A){if(!A.length){yield [];return;}for(let i=0;i<A.length;i++)for(const p of perms(A.filter((_,j)=>i!==j)))yield [A[i],...p];}
const I=[0,1,2,3,4,5], P=[...perms(I.slice(0,5))].map(p=>[...p,5]), H=P.filter(p=>p[0]+p[1]===1);
const sign=p=>p.reduce((r,x,i)=>r*(-1)**p.slice(i+1).filter(y=>x>y).length,1);
const W=[1,9,81,729,6561], zeros=()=>new Map;
const add=(M,k,x)=>{const t=(M.get(k)||0n)+x;if(t)M.set(k,t);else M.delete(k);};
function word(s){return s.trim().split(/ +/).flatMap(v=>Array.from({length:+(v.slice(2)||1)},()=>[+v[0],+v[1]]));}
const base=[
 word("017 05 15 23 24 256 347"),
 word("017 05 15 233 24 254 345 452"),
 word("017 05 12 23 256 347 45")
];
const c=[17n,-70n,-36n];
const B=[
 word("017 05 15 237 24 34 456"),
 word("017 05 12 237 34 457"),
 word("017 03 12 237 458")
];
const deg=f=>I.map(i=>f.reduce((n,e)=>n+Number(e.includes(i)),0));
check([...base,...B].every(f=>String(deg(f))===String(I.map(()=>8))),"original multidegree");
check(H.length===12&&P.length===120,"stabilizer orders");
function ep(f,p,z){let a=1n;for(const [i,j] of f){const x=p[i],y=p[j];a*=BigInt(y===5?1:x===5?-1:z[y]-z[x]);}return a;}
function ea(f,G,z){return G.reduce((s,p)=>s+BigInt(sign(p))*ep(f,p,z),0n);}
function cp(f,p){
 let a=new Map([[0,1n]]);
 for(const [i,j] of f){const x=p[i],y=p[j];if(y===5)continue;const b=zeros();
  for(const [k,v] of a){if(x===5)add(b,k,-v);else{add(b,k+W[y],v);add(b,k+W[x],-v);}}a=b;
 }return a;
}
function alt(f,G){const a=zeros();for(const p of G)for(const [k,v] of cp(f,p))add(a,k,BigInt(sign(p))*v);return a;}
function sum(A,C){const a=zeros();A.forEach((m,i)=>{for(const [k,v] of m)add(a,k,v*C[i]);});return a;}
function det(M){if(!M.length)return 1n;return M[0].reduce((s,a,i)=>s+(-1n)**BigInt(i)*a*det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0n);}
function counts(k,L=[-8,-6,-4,-2,0,2,4,6,8],s=0,a=new Map){
 if(k===0){a.set(s,(a.get(s)||0)+1);return a;}
 for(let i=0;i+k<=L.length;i++)counts(k-1,L.slice(i+1),s+L[i],a);return a;
}
const N5=counts(5),N4=counts(4);
check(N5.get(8)===8&&N5.get(10)===6&&N4.get(2)===11&&N4.get(4)===11,"alternating multiplicities");
const z=[[-2,-1,0,1,2],[-2,-1,0,1,3],[-2,-1,0,2,3],[-3,-1,0,1,2]];
const e=z.slice(0,2).map(p=>base.map(f=>ea(f,P,p)));
check(det(e.map(r=>r.slice(0,2)))===316036546560000n,"two independent global alternating polynomials");
check(e.every(r=>r.reduce((s,a,i)=>s+a*c[i],0n)===0n),"alternating relation, evaluation");
check(!sum(base.map(f=>alt(f,P)),c).size,"alternating relation, independent exact coefficient comparison");
const R=sum(base.map(f=>alt(f,H)),c), bo=B.map(f=>alt(f,H));
check(R.size===528,"nonzero seed");
const div=[4n,12n,12n,512n], gr=z.map((p,i)=>[...B.map(f=>ea(f,H,p)),base.reduce((s,f,j)=>s+c[j]*ea(f,H,p),0n)].map(a=>{check(a%div[i]===0n,"integral row scale");return a/div[i];}));
check(det(gr)===-284497920000n,"boundary separation minor");
// Full K6 matching boundary at 01: complementary same-cut intersections only.
// Noncrossing bracket bases with weight-zero-minus-weight-two count 6 for each residual.
function* basis(D,i=0,S=[],F=[]){
 if(i===6){if(!S.length)yield F;return;}
 for(let k=0;k<=Math.min(S.length,D[i]);k++){
  if(S.length+D[i]-2*k>D.slice(i+1).reduce((a,b)=>a+b,0))continue;
  const T=S.slice(),G=F.slice();
  for(let r=0;r<k;r++)G.push([T.pop(),i]);for(let r=k;r<D[i];r++)T.push(i);yield* basis(D,i+1,T,G);
 }
}
const columns=[];
for(let i=2;i<6;i++)for(let j=i+1;j<6;j++){
 const D=I.map(k=>k===0||k===1||k===i||k===j?1:8), F=[...basis(D)];
 check(F.length===6,"complete pair overlap");
 for(const f of F)columns.push(alt([...f,...Array(7).fill([0,1]),...Array(7).fill([i,j])],H));
}
// Exact span membership certificates: solve 3 coordinates of the independent
// columns using an integer adjugate and check every remaining coefficient.
const rows=[];for(const k of new Set(bo.flatMap(x=>[...x.keys()]))){
 const v=bo.map(f=>f.get(k)||0n);
 let A=[...rows.map(x=>x[1]),v];const d=A.length;
 const subs=d===1?[[0],[1],[2]]:d===2?[[0,1],[0,2],[1,2]]:[[0,1,2]];
 if(subs.some(J=>det(A.map(r=>J.map(j=>r[j])))!==0n))rows.push([k,v]);
 if(rows.length===3)break;
}
const M=rows.map(x=>x[1]), d=det(M);check(d!==0n,"boundary basis coefficient minor");
for(const q of columns){
 const b=rows.map(([k])=>q.get(k)||0n);
 const v=I.slice(0,3).map(j=>det(M.map((r,i)=>r.map((x,h)=>h===j?b[i]:x))));
 check(!sum([q,...bo],[d,...v.map(x=>-x)]).size,"full matching span comparison");
}
const S6=[...perms(I)],K=S6.filter(p=>p[0]+p[1]===1);
check(!sum(base.map(f=>alt(f,K)),c).size,"global lift has zero sign sum before quotient");
console.log({exactSeedTerms:R.size,exactBoundaryColumns:columns.length,rankBoundaryAlternating:3,
  witnesses:gr.map(r=>r.map(String)),determinant:String(det(gr)),globalAlternation:true,exactLiftSignSum:true});
