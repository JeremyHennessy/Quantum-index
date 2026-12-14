// Node.js, exact edge-label and Haar-moment checks for a two-face link of K=33 boxes.
const yes=(x,m)=>{if(!x)throw Error(m);};
const axes=[0,1,2],add=(a,b)=>a.map((x,i)=>x+b[i]),step=(a,i,h=1)=>a.map((x,j)=>x+(i===j?h:0));
const k=(a,d)=>a.join(",")+":"+d;
const un=e=>{const [v,d]=e.split(":");return [v.split(",").map(Number),Number(d)];};
const plaq=(o,i,j)=>[k(o,i),k(o,j),k(step(o,j),i),k(step(o,i),j)];
const p=plaq([1,0,0],1,2),q=plaq([1,1,0],1,2), e=k([1,1,0],2);
const a=p.filter(x=>x!==e),b=q.filter(x=>x!==e);
const sp=new Map([
 ["0,-1,0:0",2],["0,-1,0:1",2],["1,-1,0:1",2],["0,0,0:0",3],
 ["0,0,-1:0",1],["0,0,-1:2",1],["1,0,-1:2",1],["0,1,0:0",1],["0,1,0:2",1],["0,1,1:0",1]
]);
const withL=L=>new Map([...sp,...L.map(x=>[x,1])]);
const s=withL(a),t=withL(b),mid=withL([e]),reverse=withL([...a,...q]);
const E=M=>[...M.values()].reduce((v,j)=>v+j*(j+2),0);
const label=(M,x)=>M.get(x)||0;
const set=M=>[...M].sort(([a],[b])=>a.localeCompare(b)).map(([e,j])=>e+"="+j).join(";");
function gauss(M){
 const m=new Map;for(const [f,j] of M){const [o,d]=un(f);for(const v of [o,step(o,d)]){
  const i=v.join(",");m.set(i,[...(m.get(i)||[]),j]);
 }}
 return [...m.values()].every(A=>{const v=A.reduce((s,x)=>s+x,0);return v%2===0&&2*Math.max(...A)<=v;});
}
function box(M){
 const Z=[...M.keys()].flatMap(x=>{const [o,d]=un(x);return [o,step(o,d)];});
 return [axes.map(i=>Math.min(...Z.map(x=>x[i]))),axes.map(i=>Math.max(...Z.map(x=>x[i])))];
}
yes([s,t,mid,reverse].every(gauss),"Gauss qualification");
yes(String([s,t,mid,reverse].map(E))==="66,66,60,78","exact intermediate energy");
yes(JSON.stringify(box(s))==="[[0,-1,-1],[1,1,1]]","input box");
yes(JSON.stringify(box(t))==="[[0,-1,-1],[1,2,1]]","target box");
function moves(M,f){
 const out=[];
 for(let w=0;w<16;w++){
  const L=f.map((x,i)=>label(M,x)+(w>>i&1?1:-1));if(L.some(x=>x<0))continue;
  const Q=new Map(M);L.forEach((j,i)=>{if(j)Q.set(f[i],j);else Q.delete(f[i]);});
  if(gauss(Q))out.push(Q);
 }
 return out;
}
const fan=new Map([
 ["0,-1,0:0",2],["0,-1,0:1",2],["1,-1,0:1",2],["0,0,0:0",4],
 ["0,0,-1:0",1],["0,0,-1:2",1],["1,0,-1:2",1],
 ["0,0,0:2",1],["0,0,1:0",1],["1,0,0:2",1]
]);
let starts=[fan];
for(const f of [plaq([0,0,0],0,1),plaq([0,0,0],1,2),plaq([0,0,1],0,1)])
 starts=starts.flatMap(x=>moves(x,f).filter(y=>E(y)===66));
yes(starts.some(x=>set(x)===set(s)),"source not in the previously fixed first-order overgraph box");
const diff=new Set([...a,...b]),F=[];
for(let x=0;x<=2;x++)for(let y=-1;y<=2;y++)for(let z=-1;z<=1;z++)for(const [i,j] of [[0,1],[0,2],[1,2]]){
 const f=plaq([x,y,z],i,j);
 if(f.filter(x=>diff.has(x)).length===3)F.push(f);
}
const paths=[];
for(const f of F)for(const d of F){
 const odd=[...f,...d].filter(x=>f.includes(x)!==d.includes(x));
 if(odd.length!==6||!odd.every(x=>diff.has(x)))continue;
 for(const u of moves(s,f))for(const v of moves(u,d))if(set(v)===set(t))paths.push(E(u)/2);
}
yes(String(paths.sort((x,y)=>x-y))==="30,39","both and only two orders");
// For any momentum either the input and translated output share an oriented edge,
// or the sum of label changes is the combined occupancy (36). A linked second order
// word has at most eight single-edge changes, so the relative shift must be zero.
const shifts=new Map;
for(const A of s.keys())for(const B of t.keys()){
 const [x,i]=un(A),[y,j]=un(B);if(i!==j)continue;const v=x.map((p,k)=>p-y[k]);shifts.set(v.join(","),v);
}
const cost=(A,B)=>[...new Set([...A.keys(),...B.keys()])].reduce((n,e)=>n+Math.abs(label(A,e)-label(B,e)),0);
let minNonzero=Infinity;
for(const [j,d] of shifts){
 const v=new Map([...t].map(([e,j])=>{const [x,i]=un(e);return [k(add(x,d),i),j];}));
 if(j==="0,0,0")yes(cost(s,v)===6,"zero shift template difference");
 else minNonzero=Math.min(minNonzero,cost(s,v));
}
yes(shifts.size===26&&minNonzero===26&&[...s.values(),...t.values()].reduce((a,b)=>a+b,0)===36,"translation alias check");
// Q8 samples are a degree-two exact quadrature for each independent quaternion.
// Endpoints supply one coefficient and each plaquette supplies one per path/edge.
const V=Array.from({length:8},(_,j)=>Array.from({length:4},(_,i)=>i===(j>>1)?(j%2?1:-1):0));
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0), H=Array.from({length:4},()=>Array(4).fill(0));
for(const A of V)for(const B of V)for(const U of V)for(let i=0;i<4;i++)for(let j=0;j<4;j++)
 H[i][j]+=(2*A[i])*(2*B[j])*(2*dot(A,U))*(2*dot(U,B));
yes(H.every((r,i)=>r.every((w,j)=>w===(i===j?128:0))),"independent recoupling product");
const norm=H[0][0], quad=V.length**3;
const productNumerator=BigInt(norm), productDenominator=4n*BigInt(quad);
const denominatorNumerator=6n-3n, denominatorDenominator=18n;
yes(16n*productNumerator===productDenominator&&96n*productNumerator*denominatorNumerator===productDenominator*denominatorDenominator,"exact signed resolvent difference");
console.log({energies:{source:33,target:33,intermediate:paths},sourceBox:box(s),targetBox:box(t),
 p,q,possibleShiftCount:shifts.size,minNonzeroShiftLabelCost:minNonzero,
 normalizedHaarNumerator:H[0][0],denominator:quad,coefficient:"1/96"});
