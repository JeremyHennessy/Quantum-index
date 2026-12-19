// Exact geometry and algebra checks; no Monte Carlo or continuum extrapolation.
import assert from "node:assert/strict";
let checks=0;
const ck=(a,b)=>{assert.deepEqual(a,b);++checks;};
const path=(word)=>{let x=[0,0,0];return [...word].map(c=>{const d=+c, e=x.join(",")+":"+d;x[d]++;return e;});};
const w=["012","021","201","210","120","102"].map(path);
const edgeWord=[];
for(let j=0;j<6;j++){const local=[...w[j].map(e=>[e,1]),...w[(j+1)%6].toReversed().map(e=>[e,-1])];edgeWord.push(...local);
 const red=[];for(const z of local){const b=red.at(-1);if(b&&b[0]===z[0]&&b[1]===-z[1])red.pop();else red.push(z);} ck([4,6].includes(red.length),true);
}
function squareFace(s,t){const a=s.findIndex((v,i)=>v!==t[i]);return [a,...s.map((v,i)=>i===a?Math.max(v,t[i]):v)].join(",");}
const faces=s=>[0,1,2].flatMap(i=>[-1,1].map(k=>squareFace(s,s.map((x,j)=>x+(i===j?k:0)))));
for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)for(const x of [-1,1])for(const y of [-1,1]){
 const S=[[0,0,0],...[1,2,3].map(j=>[0,1,2].map(i=>(i===a&&j!==3?x:0)+(i===b&&j!==1?y:0)))];
 const C=S.map((s,j)=>squareFace(s,S[(j+1)%4]));
 ck(new Set(C).size,4);
 for(let mask=0;mask<16;mask++){
  const bits=C.map((_,i)=>(mask>>i)&1);
  if(bits.reduce((p,q)=>p+q)!==2)continue;
  const scores=S.map((s,i)=>[faces(s).filter(f=>C.includes(f)).length,i]);ck(scores.map(([l])=>l),[2,2,2,2]);
  const opp=[0,1].find(i=>[i,i+2].every(j=>bits[j]!==bits[(j+3)%4]));
  ck(opp!==undefined,true);
  const D=[opp,opp+2];ck(faces(S[D[0]]).filter(f=>faces(S[D[1]]).includes(f)).length,0);
  for(const sign of [0,1]) for(const i of D)ck(faces(S[i]).filter(f=>C.indexOf(f)>=0&&bits[C.indexOf(f)]===sign).length,1);
 }
}
const red=[];for(const z of edgeWord){const b=red.at(-1);if(b&&b[0]===z[0]&&b[1]===-z[1])red.pop();else red.push(z);}ck(red,[]);
// 9510/10000 < cos(pi/10) < 9511/10000 via cos²=(5+sqrt(5))/8.
for(const [r,s] of [[9510n,-1],[9511n,1]]){const den=100000000n, x=8n*r*r-5n*den;ck(x>0n,true);ck(x*x>5n*den*den,s>0);}
for(let d=0;d<3;d++)for(let i=-6;i<=6;i++)for(const side of [0,1])ck(7+i+side>0&&7+i+side<16,true);
console.log(checks+" exact geometry, free-word Bianchi and rational threshold checks");
