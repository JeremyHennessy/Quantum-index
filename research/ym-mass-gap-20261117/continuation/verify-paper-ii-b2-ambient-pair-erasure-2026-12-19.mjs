// Exact polynomial-coordinate checks; no modular projector or invariant lift assumed.
function verify() {
 const v=[0,1,2,3,4,5], pairs=v.flatMap(i=>v.filter(j=>j>i).map(j=>[i,j]));
 const cuts=pairs.filter(([i])=>i>0).map(([i,j])=>[[0,i,j],v.filter(a=>a!==0&&a!==i&&a!==j)]);
 let tests=0;
 const ck=(a,b,msg)=>{tests++;if(a!==b)throw Error(msg+': '+a+' != '+b)};
 function ops(B,mod=0){
  const u=v.map(i=>B**i);
  const mon=(k,c=1)=>new Map([[k,c]]);
  const sum=(A,B,s=1)=>{for(const [k,v] of B)add(A,k,s*v);return A};
  function add(A,k,v){v+=(A.get(k)??0);if(mod)v=(v%mod+mod)%mod;if(v)A.set(k,v);else A.delete(k)}
  const mul=(A,B)=>{const X=new Map;for(const [i,a] of A)for(const [j,b] of B)add(X,i+j,a*b);return X};
  const br=(i,j,p=1)=>new Map([[p*u[i],1],[p*u[j],-1]]);
  const prod=L=>L.reduce(mul,mon(0));
  const eq=(A,B)=>{const C=sum(new Map(A),B,-1);ck(C.size,0,"polynomial difference");};
  return {u,mon,sum,mul,br,prod,eq};
 }
 {
  const {u,mon,sum,mul,br,prod,eq}=ops(5);
  for(const abc of v.flatMap(a=>v.filter(b=>a<b).flatMap(b=>v.filter(c=>b<c).map(c=>[a,b,c])))){
   const [a,b,c]=abc;const Delta=prod([br(a,b),br(a,c),br(b,c)]);
   for(const d of v.filter(d=>!abc.includes(d))){
    const L0=new Map(),L1=new Map();
    for(const [i,j,k,s] of [[a,b,c,1],[b,c,a,1],[c,a,b,1],[b,a,c,-1],[c,b,a,-1],[a,c,b,-1]]){
      ck(new Set([i,j,k,d]).size,4,"pair multiplier uses other variables");
      const square=mul(br(i,d),br(i,d));sum(L0,mul(square,mon(u[j])),s);sum(L1,mul(square,mon(2*u[j])),s);
    }
    eq(L0,Delta);eq(L1,mul(Delta,mon(u[d],2)));
    function reverse(A){const base=2*(u[a]+u[b]+u[c]+u[d]);return new Map([...A].map(([k,v])=>[base-k,v]));}
    eq(reverse(L0),mul(Delta,mon(2*u[d],-1)));
   }
  }
 }
 const relations=[[[3,1],[0,-1],[1,1],[2,-1]],[[6,1],[0,1],[4,1],[5,-1]],
                  [[7,1],[0,1],[1,-1],[2,1],[4,1],[5,-1]],[[8,1],[0,1],[2,1],[5,-1]],
                  [[9,1],[0,-1],[1,1],[4,-1]]];
 for(const p of [3,5,7]){
  const {u,mon,sum,mul,br,prod,eq}=ops(2*p+1,p*p);
  const L=[], bases=[];
  for(const groups of cuts){
   const edges=groups.flatMap(G=>pairs.filter(([i,j])=>G.includes(i)&&G.includes(j)));
   const powers=edges.map(([i,j])=>prod(Array.from({length:p},()=>br(i,j))));
   const leads=edges.map(([i,j])=>br(i,j,p)), base=prod(leads), direct=prod(powers), linear=new Map(base);
   powers.forEach((E,e)=>{
    const C=sum(new Map(E),leads[e],-1);
    for(const [k,x] of C){ck(x%p,0,"binomial correction");const [i,j]=edges[e],B=2*p+1;
      ck(Math.floor(k/u[i])%B+Math.floor(k/u[j])%B,p,"endpoint degree");
      ck(Math.floor(k/u[i])%B>0 && Math.floor(k/u[i])%B<p,true,"nonzero residue");}
    sum(linear,prod(leads.map((Q,f)=>f===e?C:Q)));
   });
   eq(linear,direct);L.push(direct);bases.push(base);
  }
  for(const rel of relations){
   const T=new Map(),T0=new Map();for(const [i,a] of rel){sum(T,L[i],a);sum(T0,bases[i],a);}
   ck(T0.size,0,"integral relation base");ck(T.size>0,true,"divided witness nonzero");
   for(const [k,a] of T){
    ck(a%p,0,"integral division");const B=2*p+1;
    ck(u.filter(ui=>(Math.floor(k/ui)%B)%p!==0).length,2,"two nonzero endpoint residues only");
   }
  }
 }
 return tests;
}
console.log(verify());
