// 09:00 independent structural checks. Quaternion second derivative exact algebra verified on finite integer pairs; finite fixtures not a proof of analytic estimates.
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);function assert(x){if(!x)throw Error("check")}
let fixtures=0,scalar=0,residual=0;
for(let k=1;k<=4096;k++){let Y=Array.from({length:4},(_,i)=>[0,...[0,1,2].map(j=>((k*(i+3)*(j+7)+13*i*j)%17)-8)]),P=Array.from({length:4},(_,i)=>((k*(i+5)+i)%19)-9);let S=Y.reduce(add),d2=[0,0,0,0],comm=[0,0,0,0];for(let i=0;i<4;i++){d2=add(d2,qmul(Y[i],Y[i]));for(let j=i+1;j<4;j++){let x=qmul(Y[i],Y[j]);d2=add(d2,add(x,x));comm=add(comm,sub(x,qmul(Y[j],Y[i])))}}
assert(d2.every((x,i)=>x===add(qmul(S,S),comm)[i]));assert(-qmul(d2,P)[0]===P[0]*(S.slice(1).reduce((x,y)=>x+y*y,0))-qmul(comm,P)[0]);fixtures++;
}
// Exact scaled integer identity for Mtilde and R; multiply all by 32κ.
for(let k=1;k<=32;k++)for(let a=-4;a<=4;a++)for(let c=Math.abs(a);c<=4;c++){let W=k*(4-a),M=k*(4-c),T=BigInt(k+7),KW=BigInt(k*(4-a)+5),K=BigInt(k);
let lhs=32n*K*(BigInt(W)-T);
let Mtilde=4n*K*K*BigInt(16-c*c);
let Ddiag=K*BigInt(c*c-a*a)-8n*T; // actually Ddiag=κ(c²−a²)−8T+2KW/κ−9a/(4κ).
let diag=4n*K*Ddiag+8n*KW-9n*BigInt(a);
let R=4n*BigInt(W*W)-8n*KW+9n*BigInt(a);
assert(lhs===Mtilde+diag+R);assert(Mtilde===32n*K*BigInt(M)-4n*BigInt(M*M));residual++}
// Harmonic low-frequency comparator, λ rational quarters: (4−λ/4)−(−8+2λ)/8=5−λ/2.
for(let k=0;k<=48;k++){// multiply by 32 for λ=k/4
let M32=128-2*k,Qover8_32=-32+2*k;assert(M32-Qover8_32===160-4*k);scalar++}
// Bell polynomial weighted order exact partition count; each derivative j≥2 has κ exponent <=j/2.
let bell=0;function rec(n,j,twow){if(n===0){assert(twow<=0);bell++;return}if(j>n)return;for(let c=0;c*j<=n;c++)rec(n-c*j,j+1,twow+c*(j===1?1:2)-c*j)}
for(let n=1;n<=18;n++)rec(n,1,0);
const results={quaternionHessian:fixtures,residual,scalar,bell};if(typeof text==="function")text(results);else console.log(JSON.stringify(results,null,2));

const fac=[1n];for(let i=1;i<=128;i++)fac.push(fac[i-1]*BigInt(i));const ch=(n,k)=>k<0||k>n?0n:fac[n]/fac[k]/fac[n-k];let transform=0,quotient=0;
for(let J=0;J<=48;J++)for(let L=0;L<=J;L++){for(let k=0;k<=J;k++){let s=0n;for(let i=L;i<=Math.min(J,k);i++){s+=ch(J-L,i-L)*2n**BigInt(J-i)*(-1n)**BigInt(i-L)*2n**BigInt(i)*ch(J-i,k-i)}assert(s===(k===L?2n**BigInt(J):0n));transform++}}
function det(A){if(A.length===0)return 1n;let n=A.length,d=1n;A=A.map(a=>a.slice());for(let k=0;k<n-1;k++){if(!A[k][k])return 0n;let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=A[i][j]*p-A[i][k]*A[k][j];assert(v%d===0n);A[i][j]=v/d}d=p;}return A[n-1][n-1]}
for(let J=0;J<=32;J++)for(let M=1;M<=J+2;M++)for(let e=0;e<2;e++){let n=Math.max(0,1+Math.floor((Math.min(J,M-1)-e)/2)),a=Math.max(0,J-M+1),k=Math.min(a,n),A=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>ch(M,e+2*j-i)));assert(det(A)>0n);quotient++;if(a>0&&a<n){for(let r=0;r<a;r++){let B=A.map((row,i)=>row.map((v,j)=>j===r?ch(M,e+2*a-i):v));let d=det(B);if(a===1)assert(d>0n);else { // nonsorted Bareiss pivots may require swapping; test order by moving replacement to end, positivity
let C=A.map((row,i)=>[...row.filter((_,j)=>j!==r),ch(M,e+2*a-i)]);assert(det(C)>0n)}quotient++}}}
results.transform=transform;results.quotient=quotient;
if(typeof text==="function")text(results);else console.log(JSON.stringify(results,null,2));
