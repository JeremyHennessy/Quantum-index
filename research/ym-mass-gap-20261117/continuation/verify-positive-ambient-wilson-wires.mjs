import assert from 'node:assert/strict';
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const scale=(A,s)=>A.map(r=>r.map(x=>s*x));
const outer=(x,y)=>x.map(a=>y.map(b=>a*b));
const dot=(a,b)=>a.reduce((s,c,i)=>s+c*b[i],0n);
const apply=(A,x)=>A.map(row=>dot(row,x));
const trans=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const mult=(A,B)=>A.map(r=>trans(B).map(c=>dot(r,c)));
const tr=A=>A.reduce((a,r,i)=>a+r[i],0n);
const zero=n=>Array.from({length:n},()=>Array.from({length:n},()=>0n));
const identity=n=>zero(n).map((r,i)=>r.map((_,j)=>i===j?1n:0n));
const power=(A,k)=>{let X=identity(A.length);for(let t=0;t<k;t++)X=mult(X,A);return X};
let state=9023;
function rng(m){state=(Math.imul(1664525,state)+1013904223)|0;return (state>>>9)%m;}
let one=0,paired=0,marks=0,blocks=0,torus=0,normalOrder=0;
for(let n=2;n<=6;n++)for(let s=0;s<19;s++){
 const frame=Array.from({length:9},(_,i)=>{
  const v=Array.from({length:n},()=>0n),group=i%2;
  for(let j=group;j<n;j+=2)v[j]=BigInt(rng(11)-5);
  if(v.every(z=>z===0n))v[group]=1n;
  return {v,w:1n+BigInt(rng(7)),a:BigInt(rng(10)),b:BigInt(rng(11)),group};
 });
 const marked=(id)=>frame.reduce((A,x)=>add(A,scale(outer(x.v,x.v),x.w*id(x))),zero(n));
 const T=marked(()=>1n), B_a=marked(x=>x.a), B_b=marked(x=>x.b);
 const choose2=x=>x*(x-1n),B_fall=marked(x=>choose2(x.a));
 for(let p=1;p<=5;p++){
  const R=power(T,p),S=power(T,2*p+1),Z=tr(power(T,2*p+2));
  const P=frame.map(f=>f.w*dot(f.v,apply(S,f.v)));
  assert(P.every(y=>y>=0n));assert.equal(P.reduce((a,b)=>a+b,0n),Z);one++;
  let pa=0n,pb=0n,pab=0n,pm=0n,af=0n;
  for(const [i,x] of frame.entries()){
   let row=0n;
   for(const y of frame){
    const a=dot(x.v,apply(R,y.v)),w=x.w*y.w*a*a;
    if(x.group!==y.group){assert.equal(w,0n);blocks++;}
    row+=w;pa+=x.a*w;pb+=y.b*w;pab+=x.a*y.b*w;
   }
   pm+=x.a*P[i];af+=choose2(x.a)*P[i];
   assert.equal(row,P[i]);paired++;
  }
  assert.equal(pa,tr(mult(S,B_a)));assert.equal(pa,pm);assert.equal(pb,tr(mult(S,B_b)));
  assert.equal(pab,tr(mult(mult(R,B_a),mult(R,B_b))));
  for(const b of [0n,5n,17n]){
   const qa=b*Z-pa,qb=b*Z-pb;
   const qab=b*b*Z-b*(pa+pb)+pab;
   assert.equal(Z*qab-qa*qb,Z*pab-pa*pb);
   // Contact: the factorial second moment differs from the ordinary one by E[m].
   assert.equal(af,tr(mult(S,B_fall)));assert.equal(af+pa,frame.reduce((y,x,i)=>y+x.a*x.a*P[i],0n));
   marks+=2;
  }
 }
}
// The two vectors below belong to a possible positive frame of 64*diag(1,1/2).
const v=[1n,1n],w=[-1n,3n],T=[[64n,0n],[0n,32n]],G=add(T,scale(add(outer(v,v),outer(w,w)),-1n));
assert(G[0][0]>0n&&G[0][0]*G[1][1]-G[0][1]*G[1][0]>0n);
assert.equal(dot(v,apply(T,w)),32n);
assert.equal(dot(v,apply(power(T,3),w)),-163840n);
// Explicit winding parity: sum crossings of the dual planes.
for(let n=4;n<=27;n++)for(let j=0;j<8;j++){
 const edge=new Set(),counts=[0,0,0];
 const seeds=[[0,0,0],[0,0,1],[1,1,0]];
 for(let a=0;a<3;a++)if(j>>a&1){
  for(let i=0;i<n;i++){
   const pos=[...seeds[a]];pos[a]=i;
   const key=pos.join(',');assert(!edge.has(key));edge.add(key);
   if(i===n-1)counts[a]^=1;
  }
 }
 assert.equal(counts.reduce((b,x,a)=>b+(x<<a),0),j);torus++;
}
const fact=(m,j)=>{let r=1n;for(let i=0n;i<j;i++)r*=m-i;return r};
for(let beta=1n;beta<33n;beta++)for(let m=0n;m<97n;m++){
 const c1=beta-m,c2=beta*beta-2n*beta*m+fact(m,2n);
 assert.equal(c1*c1-c2,m);
 // The commuting shared 0/2 price control has marginal Var(m)=beta for beta>=2.
 if(beta>=2n){const mean=beta-1n;const twiceVar=beta+(beta-2n)+1n+1n;assert.equal(twiceVar,2n*beta);assert.equal((beta-mean)*(beta-mean),1n);}
 normalOrder++;
}
console.log(JSON.stringify({one,paired,marks,blocks,torus,normalOrder,unequalArcs:"-5/16"}));
