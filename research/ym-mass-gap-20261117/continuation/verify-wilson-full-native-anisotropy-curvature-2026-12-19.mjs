// node verify-wilson-full-native-anisotropy-curvature-2026-12-19.mjs
const f=(a,b=1n)=>[a,b], add=([a,b],[c,d])=>f(a*d+c*b,b*d), mul=([a,b],[c,d])=>f(a*c,b*d);
const div=(a,[b,c])=>mul(a,f(c,b)), sub=(a,[n,d])=>add(a,f(-n,d)),pow=([a,b],n)=>f(a**BigInt(n),b**BigInt(n));
const z=f(0n),one=f(1n),sum=a=>a.reduce(add,z), eq=([a,b],[c,d])=>a*d===b*c,le=([a,b],[c,d])=>a*d<=b*c;
const ok=(t,msg)=>{if(!t)throw Error(msg)}; let checks=0;
const arr=F=>Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>F(i,j)));
const mm=(A,B)=>arr((i,j)=>sum([0,1].map(k=>mul(A[i][k],B[k][j]))));
const mp=(...xs)=>arr((i,j)=>sum(xs.map(x=>x[i][j])));
const sc=(A,k)=>arr((i,j)=>mul(A[i][j],k));
const tr=A=>add(A[0][0],A[1][1]);
for(let high=2n;high<=6n;high++)for(let low=1n;low<high;low++)for(let w=-2n;w<=2n;w++)for(let j=-2n;j<=2n;j++){
 const L=[f(high),f(low)],D=arr((i,j)=>i===j?L[i]:z),inv=arr((i,j)=>i===j?div(one,L[i]):z);
 const A=[[f(2n),f(w)],[f(w),f(3n)]],R=[[f(1n),f(j)],[f(j),f(-2n)]], K=mm(R,mm(inv,R));
 const H=mp(mm(A,D),mm(D,A),R);
 const H2=mp(mm(A,mm(A,D)),sc(mm(A,mm(D,A)),f(2n)),mm(D,mm(A,A)),sc(mp(mm(A,R),mm(R,A)),f(2n)),K);
 for(let i=0;i<2;i++){
  const completed=sum([0,1].map(k=>add(div(pow(add(R[i][k],mul(mul(f(2n),L[k]),A[i][k])),2),L[k]),mul(mul(f(2n),sub(L[i],L[k])),pow(A[i][k],2)))));
  ok(eq(completed,H2[i][i]),"completion exact");checks++;
 }
 for(let N=4;N<=9;N++){
  let Y=[arr((i,j)=>i===j?one:z),arr(()=>z),arr(()=>z)];const X=[D,H,sc(H2,f(1n,2n))];
  for(let k=0;k<N;k++)Y=Array.from({length:3},(_,d)=>mp(...Array.from({length:d+1},(_,i)=>mm(Y[i],X[d-i]))));
  const [t0,t1,t2]=Y.map(tr);
  const exact=div(sub(div(mul(f(2n),t2),t0),pow(div(t1,t0),2)),f(BigInt(N)));
  const q=div(L[1],L[0]);
  const g=mul(div(mul(f(4n),pow(q,2)),mul(pow(add(one,q),2),sub(one,q))),div(sub(one,pow(q,N-1)),sub(one,pow(q,N))));
  const wdiff=div(sub(pow(L[0],N),pow(L[1],N)),t0);
  const M=div(mul(add(L[0],L[1]),H[0][1]),mul(f(2n),mul(L[0],L[1])));
  const distinct=mul(f(2n),mul(wdiff,mul(pow(M,2),g)));
  const alternate=mul(div(f(2n),t0),mul(div(sub(pow(L[0],N-1),pow(L[1],N-1)),sub(L[0],L[1])),pow(H[0][1],2)));
  ok(eq(distinct,alternate),"exact two-slot placement");checks++;
  const weights=L.map(x=>div(pow(x,N),t0)),mu=div(t1,mul(f(BigInt(N)),t0));
  const stationary=mul(f(BigInt(N)),sub(sum(L.map((l,i)=>mul(weights[i],pow(div(H[i][i],l),2)))),pow(mu,2)));
  ok(le(add(distinct,stationary),exact),"contact cannot subtract positive pair and block variance");checks++;
  ok(le(f(BigInt(N-1),BigInt(N)),div(sub(one,pow(q,N-1)),sub(one,pow(q,N)))),"period geometric ratio");checks++;
 }
}
console.log({checks});
