// Exact rational coefficients and independent Gaussian moment checks.
let checks=0;const ok=x=>{if(!x)throw Error("failed "+checks);++checks;};
const R=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}const g=(a,b)=>b?g(b,a%b):a<0n?-a:a;const z=g(n,d);return [n/z,d/z];};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)), eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],sum=a=>a.reduce(add,R(0n)),dot=(a,b)=>sum(a.map((c,i)=>mul(c,b[i])));
const H=[[R(35n,6n),R(-1n,6n)],[R(-1n,6n),R(35n,6n)]], S=[[R(35n,204n),R(1n,204n)],[R(1n,204n),R(35n,204n)]], L=[[R(5n),R(-1n)],[R(-1n),R(5n)]];
for(let i=0;i<2;i++)for(let j=0;j<2;j++)ok(eq(dot(H[i],S[j]),R(BigInt(i===j))));
const ass=[-1n,0n,1n], probabilities=[R(1n,6n),R(2n,3n),R(1n,6n)]; // use scale sqrt(3) symbolically via matching positive even moments
const zvals=[[0n,1n],[1n,3n],[2n,3n],[3n,0n],[4n,9n]]; // exponent order, scale only where needed
const mom=d=>{if(d%2)return R(0n);return mul(sum(ass.map((x,i)=>mul(R(x**BigInt(d)),probabilities[i]))),R(3n**BigInt(d/2)));};
for(let i=0;i<5;i++)ok(eq(mom(i),R([1n,0n,1n,0n,3n][i])));
const M=(i,j)=>{if((i+j)%2)return R(0n);if(i+j===0)return R(1n);if(i+j===2)return S[i===2?0:1][j===2?1:0];if(i===4||j===4)return mul(R(3n),mul(S[0][0],S[0][0]));if(i===2&&j===2)return add(mul(S[0][0],S[1][1]),mul(R(2n),mul(S[0][1],S[0][1])));return mul(R(3n),mul(S[0][0],S[0][1]));};
for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let c=0;c<10;c++){
 const m=[R(BigInt(a)),R(BigInt(b))];const ell=[R(BigInt(c)),R(BigInt(c))];const q=L.map((row,i)=>sub(dot(row,m),ell[i]));const v=sub(dot(m,L.map(row=>dot(row,m))),mul(R(2n),dot(m,ell)));const K=add(mul(v,R(1n,2n)),R(BigInt(c)));
 const poly=[[0,0,K],[1,0,q[0]],[0,1,q[1]],[2,0,R(5n,2n)],[1,1,R(-1n)],[0,2,R(5n,2n)]];
 const E=sum(poly.map(([i,j,x])=>mul(x,M(i,j))));
 const E2=sum(poly.flatMap(([i,j,x])=>poly.map(([k,l,y])=>mul(mul(x,y),M(i+k,j+l)))));
 const B=L.map(row=>S.map(col=>dot(row,col))), trace=add(B[0][0],B[1][1]), var2=mul(R(1n,2n),sum(B.map((row,i)=>dot(row,[B[0][i],B[1][i]]))));
 ok(eq(E,add(K,mul(R(1n,2n),trace))));ok(eq(sub(E2,mul(E,E)),add(dot(q,S.map(row=>dot(row,q))),var2)));
}
const m=S[0],coef=mul(R(1n,2n),dot(m,L.map(row=>dot(row,m))));ok(coef[0]>0n);console.log(checks+" exact checks passed");
