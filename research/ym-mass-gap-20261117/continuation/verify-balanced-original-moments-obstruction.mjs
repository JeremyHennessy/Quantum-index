// Exact rational three-state comparators. Run: node verify-balanced-original-moments-obstruction.mjs
// Frozen conventions: b=1/n, eps=2^(-n^2), original period 2, comparison in counting coordinates.
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b===0n)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const plus=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>plus(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const abs=a=>a[0]<0n?neg(a):a, pow=(a,n)=>Q(a[0]**BigInt(n),a[1]**BigInt(n));
const cmp=(a,b)=>{const d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0};
const sum=a=>a.reduce(plus,Q(0));
const ids=[0,1,2], mat=f=>ids.map(i=>ids.map(j=>f(i,j)));
const I=mat((i,j)=>Q(Number(i===j))), tr=m=>sum(ids.map(i=>m[i][i]));
const multiply=(a,b)=>mat((i,j)=>sum(ids.map(k=>mul(a[i][k],b[k][j]))));
const dot=(a,b)=>sum(ids.map(i=>mul(a[i],b[i])));
const mf=(a,b)=>sum(a.flat().map((x,i)=>mul(x,b.flat()[i])));
const determinant=(a)=>sum(ids.map(j=>mul(a[0][j],cofactor(a,0,j))));
function cofactor(a,i,j){const r=ids.filter(x=>x!==i),c=ids.filter(x=>x!==j);
  const d=sub(mul(a[r[0]][c[0]],a[r[1]][c[1]]),mul(a[r[0]][c[1]],a[r[1]][c[0]]));return (i+j)%2?neg(d):d;}
const counts={identity:0,positivity:0,balance:0,moments:0,rowEnvelope:0,spectral:0};
function check(k, ok){counts[k]++;if(!ok)throw Error(k+" check "+counts[k]);}
for(let n=4;n<=32;n++){
  const b=Q(1,n),e=Q(1,2n**BigInt(n*n)),e2=pow(e,2), w=[e,e,Q(1)];
  const B=[[Q(2),Q(-1),neg(e)],[Q(-1),Q(3),mul(Q(-2),e)],[neg(e),mul(Q(-2),e),mul(Q(3),e2)]];
  const C=mat((i,j)=>plus(I[i][j],mul(b,B[i][j])));
  const det=determinant(C),M=mat((i,j)=>div(cofactor(C,j,i),det));
  const P=mat((i,j)=>div(mul(M[i][j],w[j]),w[i])), MP=multiply(C,M);
  for(const i of ids){
    check("balance",cmp(sum(P[i]),Q(1))===0);
    check("balance",cmp(dot(B[i],w),Q(0))===0);
    for(const j of ids){
      check("identity",cmp(MP[i][j],I[i][j])===0);
      check("identity",cmp(mul(pow(w[i],2),P[i][j]),mul(pow(w[j],2),P[j][i]))===0);
      check("positivity",cmp(M[i][j],Q(0))>0);
    }
  }
  const R=mat((i,j)=>Q(0));
  R[0][2]=R[2][0]=Q(n);
  R[0][0]=neg(div(mul(Q(n),P[0][2]),P[0][0]));
  R[2][2]=neg(div(mul(Q(n),P[2][0]),P[2][2]));
  const K=mat((i,j)=>mul(M[i][j],R[i][j]));
  const vv=[Q(1),Q(0),neg(e)], c=mul(Q(n),P[0][2]);
  for(const i of ids){
    check("balance",cmp(dot(R[i],P[i]),Q(0))===0);
    check("balance",cmp(dot(K[i],w),Q(0))===0);
    for(const j of ids)check("identity",cmp(K[i][j],neg(mul(c,mul(vv[i],vv[j]))))===0);
  }
  const Z=mf(M,M);
  check("positivity",cmp(Z,Q(1))>=0&&cmp(Z,Q(3))<=0);
  check("rowEnvelope",cmp(abs(R[0][0]),Q(2))<=0&&cmp(abs(R[2][2]),Q(2))<=0);
  check("rowEnvelope",cmp(M[0][2],mul(Q(2),mul(b,e)))<=0);
  for(const i of [0,2])for(let k=1;k<=8;k++)if(n>=k){
    // exp(k*n) <= 2^(2*k*n). Independently use the actual, exact original-law row weight.
    const j=2-i, row=sum(M[i].map(x=>pow(x,2)));
    const rare=div(mul(pow(M[i][j],2),Q(2n**BigInt(2*k*n))),row);
    check("moments",cmp(rare,Q(1))<=0);
  }
  for(let k=1;k<=7;k++){
    const p0=sum(ids.flatMap(i=>ids.map(j=>mul(pow(M[i][j],2),pow(abs(R[i][j]),k)))));
    check("moments",cmp(div(p0,Z),Q(2**k+1))<=0);
  }
  const BM=multiply(B,K),MB=multiply(K,B),comm=mat((i,j)=>sub(BM[i][j],MB[i][j]));
  const delta2=sub(mul(Q(2),mf(B,B)),pow(tr(B),2));
  check("spectral",cmp(delta2,plus(sub(Q(5),mul(Q(10),e2)),mul(Q(9),pow(e2,2))))===0&&cmp(delta2,Q(4))>0);
  check("spectral",cmp(tr(B),Q(6))<0);
  const W=div(mf(comm,comm),mul(Q(2),mul(Z,delta2)));
  check("spectral",cmp(W,Q(0))>0);
  check("spectral",cmp(abs(sub(W,Q(1,15))),Q(2,n))<=0);
  if(n>=16)check("spectral",cmp(W,Q(1,24))>=0);
  // Any balanced mark bounded by L has abs(R'_AA) <= L*(1-P_AA)/P_AA.
  for(let L=1;L<=5;L++)if(n>=8*L){
    const cap=div(mul(Q(L),sub(Q(1),P[0][0])),P[0][0]);
    check("rowEnvelope",cmp(sub(abs(R[0][0]),cap),Q(1,3))>0);
  }
}
console.log(JSON.stringify(counts));
