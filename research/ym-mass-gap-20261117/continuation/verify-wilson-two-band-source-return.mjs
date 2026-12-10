// Node >=18, no third-party dependencies. Deterministic rational fixtures.
import assert from 'node:assert/strict';
const gcd = (a,b) => { if(a<0n)a=-a; if(b<0n)b=-b; while(b)[a,b]=[b,a%b]; return a; };
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d);if(d<0n){d=-d;n=-n}const s=gcd(n,d);return[n/s,d/s];};
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>[-x[0],x[1]];
const sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>F(x[0]*y[1],x[1]*y[0]);
const pow=(x,p)=>F(x[0]**BigInt(p),x[1]**BigInt(p));
const le=(x,y)=>x[0]*y[1]<=y[0]*x[1];
const sum=xs=>xs.reduce(add,F(0));
const zero=F(0), one=F(1);
const dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const eq=(x,y)=>assert.deepEqual(x,y);
function inverse(B){
  const n=B.length, A=B.map((row,i)=>row.concat(B.map((_,j)=>F(i===j?1:0))));
  for(let i=0;i<n;i++){
    const j=A.findIndex((row,k)=>k>=i && row[i][0]!==0n); assert(j>=0);
    [A[j],A[i]]=[A[i],A[j]];
    const p=A[i][i]; A[i]=A[i].map(x=>div(x,p));
    for(let k=0;k<n;k++) if(k!==i){const q=A[k][i]; A[k]=A[k].map((x,h)=>sub(x,mul(q,A[i][h])));}
  }
  return A.map(row=>row.slice(n));
}
function resolventFixtures(){
  let fixtures=0, pairs=0, twoAtomCosts=0;
  for(const d of [16,35,128,251]) for(let n=2;n<=7;n++) for(let j=0;j<8;j++){
    const e=F(1,d), x=[mul(e,F(2+j%3,1)),mul(e,F(5+(2*j)%3,1))];
    for(let k=2;k<n;k++) x.push(k%2?F(5+k+j,3):F(1+k*j,4*d));
    const ints=x.map((_,i)=>F((i+1)*(i+3)+j));
    const w=ints.map(a=>div(a,sum(ints)));
    const b=x.map((a,i)=>sub(a,dot(w,x)));
    const Q=x.map((_,i)=>x.map((_,k)=>sub(F(i===k?1:0),w[k])));
    const Z=Q.map((row,i)=>Q.map((_,k)=>add(
      dot(row,x.map((v,l)=>mul(v,Q[l][k]))), i===k?e:zero)));
    const R=inverse(Z), rb=R.map(row=>dot(row,b)), r2b=R.map(row=>dot(row,rb));
    const wnorm=(a,b)=>dot(w,a.map((v,i)=>mul(v,b[i])));
    const r=x.map(a=>div(one,add(e,a))), m=k=>dot(w,r.map(v=>pow(v,k)));
    const g=m(1), m2=m(2), m3=m(3);
    const s2=wnorm(rb,rb), s3=wnorm(rb,r2b);
    eq(wnorm(b,rb),sub(add(e,dot(w,x)),div(one,g)));
    eq(s2,sub(div(m2,pow(g,2)),one));
    eq(s3,div(sub(mul(g,m3),pow(m2,2)),pow(g,3)));
    const num=[];
    for(let i=0;i<n;i++) for(let k=0;k<i;k++){pairs++;num.push(mul(mul(mul(w[i],w[k]),mul(r[i],r[k])),pow(sub(r[i],r[k]),2)));}
    eq(sum(num),sub(mul(g,m3),pow(m2,2)));
    const gamma=div(mul(w[0],w[1]),F(8**6)), M=div(F(5),w[0]);
    assert(le(div(gamma,e),s3)&&le(s2,M));
    if(n===2){
      const loc=add(mul(w[1],x[0]),mul(w[0],x[1]));
      const mass=mul(mul(w[0],w[1]),pow(sub(x[0],x[1]),2));
      eq(s3,div(mass,pow(add(e,loc),3))); eq(s2,div(mass,pow(add(e,loc),2)));
      assert(le(mul(div(gamma,F(2)),pow(e,2)),mass));
      assert(le(loc,mul(F(7),e)));
      twoAtomCosts++;
    }
    fixtures++;
  }
  return {fixtures,pairs,twoAtomCosts};
}
const N=7;
const id=(r,mu)=>[...r,mu].join(",");
const move=(r,mu,k=1)=>r.map((x,i)=>(x+(i===mu?k:0)+N)%N);
const face=(r,mu,nu)=>[id(r,mu),id(move(r,mu),nu),id(move(r,nu),mu),id(r,nu)].sort();
const xor=(a,b)=>[...new Set([...a,...b])].filter(x=>a.includes(x)!==b.includes(x)).sort();
const key=a=>[...a].sort().join(";");
const all=[];
for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)all.push(face([x,y,z],i,j));
function stripAudit(){
  let faces=0;
  const coupling=[1,3,0], shapes=[];
  for(const [r,nu,delta,gap2,wt] of [[[1,1,1],1,-6,F(577,16),F(9,577)],[[4,4,4],2,3,F(145,16),F(9,580)]]){
    const F0=face(r,0,nu), mid=face(move(r,0),0,nu), F2=face(move(r,0,2),0,nu);
    const a=xor(F0,F2), b=xor(a,mid);
    assert.equal(a.length,8); assert.equal(b.length,8);
    const counts=z=>coupling.map((_,i)=>z.filter(s=>s.endsWith(","+i)).length);
    const ca=counts(a), cb=counts(b);
    assert.equal(ca[0],4);assert.equal(cb[0],6);assert.equal(ca[nu],4);assert.equal(cb[nu],2);
    const gap=mul(F(3,2),dot(coupling.map(x=>F(x)),cb.map((x,i)=>F(x-ca[i]))));
    eq(gap,F(delta));
    const t=F(1,8); eq(add(pow(gap,2),mul(F(4),pow(t,2))),gap2);
    eq(div(mul(pow(t,2),pow(gap,2)),gap2),wt);
    for(const [src,dst] of [[a,b],[b,a]]){
      const passing=[];for(const f of all){const toggled=xor(src,f);if(toggled.length===8)passing.push([key(f),key(toggled)]);faces++;}
      assert.deepEqual(passing,[[key(mid),key(dst)]]);
    }
    shapes.push({a,b,mid});
  }
  for(const i of [0,1])for(const src of [shapes[i].a,shapes[i].b])assert.equal(xor(src,shapes[1-i].mid).length,12);
  return {faces,stripWitnesses:shapes.length};
}
export function run(){
 const out={...stripAudit(),...resolventFixtures()};
 return out;
}
if(typeof process!=="undefined" && process.argv[1]?.endsWith("verify-wilson-two-band-source-return.mjs")) console.log(JSON.stringify(run()));
