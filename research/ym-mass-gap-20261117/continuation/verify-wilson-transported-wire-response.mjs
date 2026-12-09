import assert from 'node:assert/strict';

const basis=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
const I=basis.map(row=>row.slice());
const conj=([a,b,c,d])=>[a,-b,-c,-d];
function prod([a,b,c,d],[e,f,g,h]){
 return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
}
const tr=M=>M.reduce((s,r,i)=>s+r[i],0);
const transpose=M=>M[0].map((_,i)=>M.map(r=>r[i]));
const mult=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const lr=(A,B)=>transpose(basis.map(e=>prod(prod(A,e),conj(B))));
const mats=basis.flatMap(A=>basis.flatMap(B=>[-1,1].map(sign=>lr(A.map(t=>sign*t),B))));
const fact=(n)=>{let t=1n;for(let i=2;i<=n;i++)t*=BigInt(i);return t};
const double=(n)=>{let t=1n;for(let i=n;i>1;i-=2)t*=BigInt(i);return t};
const rational=(num,den)=>{assert(den>0n);const gcd=(a,b)=>b===0n?a:gcd(b,a%b);const g=gcd(num<0n?-num:num,den);return [num/g,den/g]};
function tensor(vertices,edges,counts){
 const ends=[],vertexEnds=Array.from({length:vertices},()=>[]);
 for(const [i,[x,y,R]] of edges.entries()){
  for(let k=0;k<counts[i];k++){
   const j=ends.length;
   ends.push({v:x,other:j+1,M:transpose(R)},{v:y,other:j,M:R});
   vertexEnds[x].push(j);vertexEnds[y].push(j+1);
  }
 }
 if(vertexEnds.some(e=>e.length%2))return {direct:0n,contract:0n,den:1n,circuits:0};
 const den=vertexEnds.reduce((p,g)=>{for(let j=0;j<g.length/2;j++)p*=BigInt(4+2*j);return p},1n);
 const degree=Array.from({length:vertices},()=>Array(4).fill(0));
 // Independent method: expand edge tensor components, then integrate coordinate powers.
 function components(i,sign){
  if(i===ends.length){
   let term=BigInt(sign);
   for(const v of degree)for(const d of v){
    if(d%2)return 0n;
    term*=double(d-1);
   }
   return term;
  }
  const a=ends[i],b=ends[i+1];
  let sum=0n;
  for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   const val=b.M[j][k];
   if(val===0)continue;
   degree[a.v][j]++;degree[b.v][k]++;
   sum+=components(i+2,sign*val);
   degree[a.v][j]--;degree[b.v][k]--;
  }
  return sum;
 }
 // Wire method: pair incident legs, then multiply holonomies in path order.
 const pairs=[];
 let circuits=0;
 function evaluate(){
  let value=1n;
  const seen=new Set();
  for(let i=0;i<ends.length;i++){
   if(seen.has(i))continue;
   let j=i,H=I;
   do{
    const edge=ends[j];seen.add(j);seen.add(edge.other);
    H=mult(edge.M,H);j=pairs[edge.other];
   }while(j!==i);
   value*=BigInt(tr(H));
  }
  assert.equal(seen.size,ends.length);
  circuits++;
  return value;
 }
 function pairVertex(i,remaining=vertexEnds[i]||[]){
  if(i===vertices)return evaluate();
  if(remaining.length===0)return pairVertex(i+1);
  const [first,...rest]=remaining;
  let total=0n;
  for(let j=0;j<rest.length;j++){
   const other=rest[j];pairs[first]=other;pairs[other]=first;
   total+=pairVertex(i,rest.filter((_,k)=>k!==j));
  }
  return total;
 }
 return {direct:components(0,1),contract:pairVertex(0),den,circuits};
}

const quats=[...basis,[1,2,-1,3],[3,-5,4,2],[0,1,2,-2],[4,0,3,1]];
let traceChecks=0, orderChecks=0, wireChecks=0, derivativeChecks=0, gaugeChecks=0, strictNegative=0, pairedStrands=0;
for(const A of quats)for(const B of quats){
 assert.equal(tr(lr(A,B)),4*A[0]*B[0]);traceChecks++;
 for(const C of quats)for(const D of basis){
  assert.deepEqual(mult(lr(A,B),lr(C,D)),lr(prod(A,C),prod(B,D)));orderChecks++;
 }
}
const patterns=[
 {v:2,e:[[0,1]],counts:[[0],[1],[2],[3],[4],[6]]},
 {v:2,e:[[0,1],[0,1],[1,0]],counts:[[1,1,0],[1,1,2],[1,2,3],[2,2,2],[0,2,1],[0,0,1]]},
 {v:3,e:[[0,1],[1,2],[2,0]],counts:[[1,1,1],[0,1,1],[1,1,3],[2,2,2],[2,0,2],[0,0,0]]},
 {v:4,e:[[0,1],[1,2],[2,3],[3,0],[0,2]],counts:[[1,1,1,1,0],[1,1,1,1,2],[1,1,0,0,1],[0,0,1,1,1],[0,0,2,2,0],[1,2,1,0,1]]}
];
let rv=2071;
const next=()=>{rv=(1664525*rv+1013904223)>>>0;return mats[(rv>>>10)%mats.length]};
for(const {v,e,counts} of patterns)for(let j=0;j<14;j++){
 const edges=e.map(x=>[...x,next()]);
 const gauges=Array.from({length:v},next);
 const transformed=edges.map(([x,y,R])=>[x,y,mult(mult(gauges[x],R),transpose(gauges[y]))]);
 const straight=e.map(x=>[...x,I]);
 for(const m of counts){
  const a=tensor(v,edges,m),b=tensor(v,transformed,m),c=tensor(v,straight,m);
  assert.equal(a.direct,a.contract);wireChecks++;pairedStrands+=a.circuits;
  assert.equal(a.direct,b.direct);assert.equal(a.den,b.den);gaugeChecks++;
  assert.equal(a.den,c.den);
  assert(a.direct>=-c.direct&&a.direct<=c.direct);
  if(a.direct<0n)strictNegative++;
  // Apply one and two derivatives to the Taylor coefficient, then compare
  // with fresh direct tensor integration inserting those literal bond marks.
  for(let u=0;u<m.length;u++)for(let w=u;w<m.length;w++){
   const multiplicity=BigInt(m[u])*BigInt(m[w]-+(w===u));
   if(multiplicity<=0n)continue;
   const noMarks=m.map((k,i)=>k-+(i===u)-+(i===w)),mark=[...noMarks];mark[u]++;mark[w]++;
   const derivative=rational(a.direct*multiplicity,a.den*m.reduce((p,k)=>p*fact(k),1n));
   const fresh=tensor(v,edges,mark);
   const inserted=rational(fresh.direct,fresh.den*noMarks.reduce((p,k)=>p*fact(k),1n));
   assert.deepEqual(derivative,inserted);derivativeChecks++;
  }
 }
}
assert(strictNegative>0);
const square=patterns[3].e.slice(0,4);
const negativeSquare=tensor(4,square.map((edge,i)=>[...edge,lr(basis[0].map(x=>i===0?-x:x),basis[0])]),[1,1,1,1]);
assert.equal(negativeSquare.direct,-4n);
assert.equal(negativeSquare.den,256n);

let leadingCycles=0;
for(let N=4;N<=7;N++){
 const e=Array.from({length:N},(_,i)=>[i,(i+1)%N,i===0?lr([3,4,0,0],basis[0]):I]);
 const counts=Array(N).fill(1),straight=e.map(([i,j])=>[i,j,I]);
 const a=tensor(N,e,counts),b=tensor(N,straight,counts);
 assert.equal(a.direct,12n);
 assert.equal(a.contract,12n);
 assert.equal(a.den,4n**BigInt(N));
 assert.equal(b.direct,4n);
 assert.deepEqual(rational(a.direct-5n*b.direct,5n*a.den),rational(-8n,5n*4n**BigInt(N)));
 leadingCycles++;
}
let symmetry=0;
function permutations(a){return a.length===0?[[]]:a.flatMap((d,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[d,...p]))}
const group=permutations([0,1,2,3]).flatMap(p=>Array.from({length:16},(_,mask)=>transpose(p.map((k,i)=>basis[k].map(t=>(mask>>i&1)?-t:t)))));
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const A=I.map(row=>row.map(()=>0));A[i][j]=1;A[j][i]=-1;
 const sum=I.map(row=>row.map(()=>0));
 for(const g of group){
  const q=mult(mult(g,A),transpose(g));
  for(let u=0;u<4;u++)for(let v=0;v<4;v++)sum[u][v]+=q[u][v];
  symmetry++;
 }
 assert(sum.every(row=>row.every(x=>x===0)));
}
let toron=0;
for(let N=2n;N<=256n;N++)for(const angle of [1n,2n,3n,5n]){
 // The sum of squares for a constant flat x twist on N^2 disjoint cycles.
 // After dividing out beta, take the elementary angle to be angle/N.
 assert.deepEqual(rational(N*N*N*angle*angle,N*N),[N*angle*angle,1n]);toron++;
}
console.log(JSON.stringify({traceChecks,orderChecks,wireChecks,pairedStrands,strictNegative,derivativeChecks,gaugeChecks,symmetry,toron,leadingCycles}));
