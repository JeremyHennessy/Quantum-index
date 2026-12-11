// node verify-wilson-center-cumulant-switching.mjs
// Exact integer controls; no simulation of the original thermal law.
function test(p,s){if(!p)throw Error(s);}
function partitions(n){const X=[];const go=(p,m)=>{if(p.length===n){X.push(p);return;}for(let i=0;i<=m+1;i++)go([...p,i],Math.max(m,i));};go([0],0);return X;}
const reduced=p=>{const d=new Map();return p.map(x=>{if(!d.has(x))d.set(x,d.size);return d.get(x);});};
const count=p=>Math.max(...p)+1;
const fact=n=>n===0?1n:BigInt(n)*fact(n-1);
const mu=p=>(count(p)%2?1n:-1n)*fact(count(p)-1);
const key=x=>x.join(',');
function perms(v){return v.length===0?[[]]:v.flatMap((x,i)=>perms(v.filter((_,j)=>j!==i)).map(y=>[x,...y]));}
let bins=0, pairs=0, orbitTerms=0, switchTests=0;
for(let n=2;n<=7;n++){
 const P=partitions(n), coeff=P.map(mu);
 for(const cuts of P.slice(1)){
   const acc=new Map();
   for(const [i,p] of P.entries()){
    const k=key(reduced(p.map((lab,j)=>lab*n+cuts[j])));
    acc.set(k,(acc.get(k)??0n)+coeff[i]); pairs++;
   }
   for(const v of acc.values()){test(v===0n,'unpaid meet bucket');bins++;}
 }
}
// A thin independent cubical implementation in dual variables.
const d=4,L=8,dirs=m=>Array.from({length:d},(_,i)=>i).filter(i=>m&(1<<i));
const mod=(x)=>((x%L)+L)%L, plus=(v,i)=>v.map((x,j)=>mod(x+(i===j)));
const cell=(x,m)=>x.map(mod).join(',')+';'+m;
function split(s){const [x,m]=s.split(';');return [x.split(',').map(Number),Number(m)];}
function put(s,x){if(s.has(x))s.delete(x);else s.add(x);}
function plusSet(a,b){const c=new Set(a);for(const u of b)put(c,u);return c;}
function bd(s){const a=new Set();for(const x of s){const [v,m]=split(x);for(const i of dirs(m)){
 const n=m^(1<<i);put(a,cell(v,n));put(a,cell(plus(v,i),n));
}}return a;}
const cube=(x)=>new Set([cell(x,7)]);
const A=bd(cube([0,0,0,0])), B=bd(cube([4,4,4,4]));
const cross=(u,v)=>[...u].some(x=>v.has(x));
test(!cross(A,B)&&!cross(bdSingles(A),bdSingles(B)),'disjoint cubes must be separated');
function bdSingles(s){return new Set([...s].flatMap(x=>[...bd(new Set([x]))]));}
function weightedForms(X,Y){
 const all=[...new Set([...X,...Y])].sort();
 const aff=new Set([all[0]]);
 const signs=[aff,plusSet(aff,X),plusSet(aff,Y),plusSet(plusSet(aff,X),Y)];
 const weights=signs.map(S=>[...S].reduce((w,p)=>w*BigInt(2+(all.indexOf(p)*7)%5),1n));
 return {signs,weights};
}
function coefficient(samples,axes,parts){
 return parts.reduce((u,p)=>u+mu(p)*p.reduce((w,label,i)=>samples[label].has(axes[i])?w:0n,1n),0n);
}
function exactMoments(fiber,axes,parts){
 const Z=fiber.weights.reduce((u,v)=>u+v,0n);
 return parts.reduce((sum,p)=>{
  let value=mu(p)*Z**BigInt(axes.length-count(p));
  for(let b=0;b<count(p);b++){
   const ps=axes.filter((_,i)=>p[i]===b);
   value*=fiber.signs.reduce((u,S,j)=>u+(ps.every(q=>S.has(q))?fiber.weights[j]:0n),0n);
  }
  return sum+value;
 },0n);
}
const separated=weightedForms(A,B);
for(const n of [3,4]){
 const P=partitions(n), pp=perms(Array.from({length:n},(_,i)=>i));
 const nA=Math.ceil(n/2), axes=[...[...A].slice(1,1+nA),...[...B].slice(1,1+n-nA)];
 test(exactMoments(separated,axes,P)===0n,'true disjoint affine source cumulant');
 // Exhaust all replica tuples for k=3, and a fixed cover of the k=4 tuples.
 let full=0n, limit=n===3?4**n:36;
 for(let z=0;z<limit;z++){
  const cfg=Array.from({length:n},(_,i)=>n===3?(z>>(2*i))&3:((13*z+7)>>(2*i))&3);
  const original=cfg.map(i=>separated.signs[i]);
  if(n===3)full+=coefficient(original,axes,P)*cfg.reduce((u,j)=>u*separated.weights[j],1n);
  let orbital=0n;
  for(const pa of pp)for(const pb of pp){
   // Receive each component's affine bit from its designated replica.
   const s=pa.map((j,i)=>(cfg[j]&1)|(cfg[pb[i]]&2));
   test(s.reduce((u,j)=>u*separated.weights[j],1n)===cfg.reduce((u,j)=>u*separated.weights[j],1n),'switch product mass');
   orbital+=coefficient(s.map(j=>separated.signs[j]),axes,P); orbitTerms++;switchTests++;
  }
  test(orbital===0n,'orbit cumulant must disconnect');
 }
 if(n===3)test(full===exactMoments(separated,axes,P),'weighted replica formula');
}
// Connected two-cube control: a shared face really produces a mixed cumulant.
const C=bd(cube([0,0,1,0]));
const contact=[...A].filter(x=>C.has(x));
test(contact.length===1,'shared face');
const linked=weightedForms(A,C);
const a=[...A].find(x=>!C.has(x)), b=[...C].find(x=>!A.has(x)), c=contact[0];
const tr=exactMoments(linked,[a,b,c],partitions(3));
test(tr!==0n,'control accidentally annihilated a genuine linked cumulant');
// In the same lift class globally but not separately interchangeable through the torus.
const sheet=(z)=>new Set(Array.from({length:L*L},(_,i)=>cell([i%L,Math.floor(i/L),z,0],3)));
const S0=sheet(0), S2=sheet(2), solid=new Set();
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<2;z++)solid.add(cell([x,y,z,0],7));
test(!bd(S0).size&&!bd(S2).size&&!plusSet(bd(solid),plusSet(S0,S2)).size,'periodic pair is exact');
const period=S=>[...S].filter(c=>{const [w,m]=split(c);return m===3&&w[0]===0&&w[1]===0;}).length%2;
test(period(S0)===1&&period(S2)===1&&period(plusSet(S0,S2))===0,'nontrivial components cannot be exchanged independently');
console.log(JSON.stringify({partition_pairs:pairs,partition_buckets:bins,orbit_terms:orbitTerms,
  switch_tests:switchTests,connected_cumulant_numerator:String(tr),torus_topology_checks:2}));
