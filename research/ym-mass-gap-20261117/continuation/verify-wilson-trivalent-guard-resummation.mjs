// Research-only exact controls for the trivalent Wilson guard resummation.
let checks=0;
function ck(x,m){++checks;if(!x)throw new Error(m)}
function eps(a,b,c){return a===b||a===c||b===c?0:((b-a+3)%3===1?1:-1)}
function make(n,edges,expected){return {n,edges,expected}}
const G={
 theta:make(2,[[0,1],[0,1],[0,1]],6),
 K4:make(4,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],6),
 K33:make(6,Array.from({length:9},(_,k)=>[Math.floor(k/3),3+k%3]),0),
 prism:make(6,[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]],6),
 cube:make(8,Array.from({length:8},(_,i)=>[1,2,4].filter(b=>!(i&b)).map(b=>[i,i|b])).flat())
};
// Exact computation in the adjoint SO(3) real basis. At each trivalent
// junction its normalized invariant is epsilon / sqrt(6).
function spin({n,edges}) {
  const inc=Array.from({length:n},(_,i)=>edges.flatMap(([a,b],j)=>a===i||b===i?[j]:[]));
  ck(inc.every(x=>x.length===3),"trivalent");
  const val=new Int8Array(edges.length).fill(-1);
  let assignments=0, signedSum=0;
  function go(k){
    if(k===edges.length){
      let s=1;for(const p of inc)s*=eps(...p.map(j=>val[j]));
      ck(s*s===1,"only valid colourings");
      ++assignments;signedSum+=s;return;
    }
    const [a,b]=edges[k];const forbidden=new Set([...inc[a],...inc[b]].map(j=>val[j]));
    for(let i=0;i<3;i++)if(!forbidden.has(i)){val[k]=i;go(k+1);val[k]=-1;}
  }
  go(0);return {assignments,signedSum,p:BigInt(signedSum)**2n,q:6n**BigInt(n)};
}
function matching({edges}){
  const touched=new Set();let m=0;
  for(const [a,b] of edges)if(!touched.has(a)&&!touched.has(b)){touched.add(a);touched.add(b);++m;}
  return m;
}
// A second computation uses independent Haar variables on S^3; fix vertex 0
// by common left invariance, expand (4 dot(q_u,q_v)^2 - 1), and integrate
// even monomials exactly. At degree <=6 the common denominator is 4*6*8.
function polynomial({n,edges}){
  const e=Array.from({length:n},()=>new Int8Array(4));
  const D=192n;let sum=0n,leaves=0;
  function moment(v){
    let t=0,p=1n;
    for(const k of e[v]){
      if(k%2)return 0n;
      t+=k/2;for(let j=1;j<k;j+=2)p*=BigInt(j);
    }
    const d=[1n,4n,24n,192n][t];
    return p*(D/d);
  }
  function walk(i,co){
    if(i===edges.length){
      ++leaves;
      for(let v=1;v<n&&co!==0n;v++)co*=moment(v);
      sum+=co;return;
    }
    walk(i+1,-co);
    const [a,b]=edges[i];
    if(a===0||b===0){
      const v=a===0?b:a;e[v][0]+=2;walk(i+1,4n*co);e[v][0]-=2;
    }else{
      for(let u=0;u<4;u++)for(let v=u;v<4;v++){
        e[a][u]++;e[a][v]++;e[b][u]++;e[b][v]++;
        walk(i+1,co*(u===v?4n:8n));
        e[a][u]--;e[a][v]--;e[b][u]--;e[b][v]--;
      }
    }
  }
  walk(0,1n);return {p:sum,q:D**BigInt(n-1),leaves};
}
function reduce(p,q){let a=p,b=q;while(b){[a,b]=[b,a%b]}return (p/a)+"/"+(q/a)}
const out={};
for(const [id,g] of Object.entries(G)){
 const s=spin(g);
 if(g.expected!==undefined)ck(Math.abs(s.signedSum)===g.expected,id+" exact spin-network value");
 ck(s.p<=s.q,id+" core bound");
 if(id!=="theta"){
  const m=matching(g);
  ck(5*m>=g.edges.length,id+" greedy cardinality");
  ck(s.p*3n**BigInt(m)<=s.q,id+" matching penalty");
 }
 const p=g.n<=4?polynomial(g):null;
 if(p)ck(s.p*p.q===p.p*s.q,id+" independent exact Haar integral");
 const e=g.edges.length;
 const smallQ=s.q*3n**BigInt(e);
 if(id==="theta")ck(s.p*27n===smallQ,id+" nonzero doubled theta and necessity of parallel-edge exception");
 out[id]={colourings:s.assignments,core:reduce(s.p,s.q),
          doubled:reduce(s.p,smallQ),haarLeaves:p?.leaves??0};
}
// Check general SU(2) trivalent multiplicity/parity independently via
// counting weight-zero minus weight-two in tensor products of characters.
for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let c=0;c<=20;c++){
 let z=0,w=0;
 for(let i=-a;i<=a;i+=2)for(let j=-b;j<=b;j+=2){
   const k=-i-j,l=2-i-j;
   z+=Math.abs(k)<=c&&(k+c)%2===0?1:0;
   w+=Math.abs(l)<=c&&(l+c)%2===0?1:0;
 }
 ck(z-w===((a+b+c)%2===0&&Math.abs(a-b)<=c&&c<=a+b?1:0),"fusion rule");
}
console.log(JSON.stringify({checks,out}));
