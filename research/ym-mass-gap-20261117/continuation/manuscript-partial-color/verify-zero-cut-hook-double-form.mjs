// Deterministic, exact integer/rational audit, Node >=18.
import assert from "node:assert/strict";
const bits=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
const comb=(n,k)=>Array.from({length:1<<n},(_,m)=>m).filter(m=>bits(m)===k);
const digits=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
const parts=(n,b=n)=>n===0?[[]]:Array.from({length:Math.min(n,b)},(_,i)=>i+1).flatMap(k=>parts(n-k,k).map(p=>[k,...p]));
const content=p=>p.reduce((z,r,i)=>z+r*(r-1)/2-r*i,0);
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const sign=a=>a.reduce((r,x,i)=>r*a.slice(i+1).reduce((s,y)=>s*(x>y?-1:1),1),1);
function pieri(){
  const mins={"4":-1,"3,1":-2,"2,2":-3,"2,1,1":-3,"1,1,1,1":-3};
  let pairs=0;
  for(const p of parts(4)){
    const values=[];
    for(const q of parts(6))if(p.every((m,i)=>m<=(q[i]??0))){
      const cols=q.flatMap((m,i)=>Array.from({length:m-(p[i]??0)},(_,j)=>(p[i]??0)+j));
      if(new Set(cols).size!==2)continue;
      values.push(content(q)-content(p));pairs++;
    }
    assert.equal(Math.min(...values),mins[p.join(",")]);
  }
  return pairs;
}
function signedSplits(){
  const masks=comb(6,3).filter(m=>m&1), index=new Map(masks.map((m,i)=>[m,i]));
  const d=masks.length, C=masks.map(()=>masks.map(()=>0));
  let transitions=0;
  for(let k=0;k<d;k++){
    const A=digits(masks[k],6), B=digits(masks[k]^63,6);
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
      const f=x=>x===i?j:x===j?i:x;
      const a=A.map(f), b=B.map(f), sg=sign(a)*sign(b);
      let m=a.reduce((w,x)=>w|1<<x,0);if(!(m&1))m^=63;
      C[index.get(m)][k]+=sg;transitions++;
    }
  }
  const S=C.map((r,i)=>r.map((v,k)=>v+(k===i?6:0)));
  assert.equal(S.reduce((z,r,i)=>z+r[i],0),0);
  for(let i=0;i<d;i++)for(let j=0;j<d;j++){
    assert.equal(S[i][j],S[j][i]);
    assert.equal(S[i][j]**2,+(i!==j));
    const sq=S[i].reduce((z,x,k)=>z+x*S[k][j],0);
    assert.equal(sq,i===j?9:0);
  }
  return transitions;
}
function weights(){
  const w=[6,4,2,0,-2,-4,-6];
  const wt=(k,u)=>{const m=new Map();for(const b of comb(7,k)){
    const x=digits(b,7).reduce((z,i)=>z+w[i],0);
    for(const y of u)m.set(x+y,(m.get(x+y)??0)+1);
  }return (m.get(0)??0)-(m.get(2)??0)};
  assert.equal(wt(3,[0]),1);
  assert.equal(wt(4,[0]),1);
  assert.equal(wt(5,w),1);
  assert.equal(wt(6,[0]),0);
  return 4;
}
// Use an unnormalized three-form with seven Fano triples and a fixed
// orientation. Its one-slot contracted Gram is three times the identity.
function doubleForm(){
  const lines=[[0,1,2],[0,3,4],[0,5,6],[1,3,5],[1,4,6],[2,3,6],[2,4,5]];
  const t=new Map(lines.map(a=>[a.reduce((m,i)=>m|1<<i,0),1]));
  const kOf=(a,b)=>128*a+b;
  const position=(m,i)=>bits(m&((1<<i)-1));
  const apply=(x,up)=>{
    const y=new Map();
    for(const [k,v] of x){
      const a=k>>7,b=k&127;
      for(let i=0;i<7;i++){
        const bit=1<<i;
        if(up?(a&bit||b&bit):(!(a&bit)||!(b&bit)))continue;
        const to=kOf(a^bit,b^bit),s=(position(a,i)+position(b,i))%2?-1:1;
        y.set(to,(y.get(to)??0)+s*v);
      }
    }
    return new Map([...y].filter(([,v])=>v!==0));
  };
  const X=new Map([...t].flatMap(([a,e])=>[...t].map(([b,f])=>[kOf(a,b),e*f])));
  const repeated=(x,u,j)=>{while(j--)x=apply(x,u);return x;};
  const weighted=new Map();
  const coeff=[360,-120,15,-1];
  for(let j=0;j<=3;j++)for(const [k,v] of repeated(repeated(X,false,j),true,j))weighted.set(k,(weighted.get(k)??0)+coeff[j]*v);
  assert.equal(apply(weighted,false).size,0);
  const prod=(x,y)=>[...x].reduce((z,[k,v])=>z+v*(y.get(k)??0),0);
  assert.equal(prod(X,X),49);
  assert.equal(prod(apply(X,false),apply(X,false)),63);
  assert.equal(prod(repeated(X,false,2),repeated(X,false,2)),252);
  assert.equal(prod(repeated(X,false,3),repeated(X,false,3)),1764);
  assert.equal(prod(weighted,weighted),360*prod(X,weighted));
  assert.equal(35*prod(X,weighted),24*360*49);
  for(let d=11;d<450;d+=4){
    const lhs=2*(d-5)*(d-3)*(d+2),rhs=(d+3)*(d-4)*(d-2);
    assert.equal(lhs-rhs,d**3-9*d*d+8*d+36);assert(lhs>rhs);
  }
  return weighted.size;
}
export function run(){
  return {pieriExtensions:pieri(),splitTransitions:signedSplits(),finiteWeightMultiplicityChecks:weights(),primitiveCoefficientsExamined:doubleForm(),inequalityFixtures:110};
}
if(typeof process!=="undefined" && process.argv[1]?.endsWith("verify-zero-cut-hook-double-form.mjs")) console.log(JSON.stringify(run()));
