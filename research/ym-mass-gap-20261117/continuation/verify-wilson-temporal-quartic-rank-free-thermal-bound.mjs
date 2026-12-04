// Exact finite checks (BigInt fractions): not Wilson sampling.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n};
const r=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const sum=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const minus=a=>[-a[0],a[1]];
const mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>r(a[0]*b[1],a[1]*b[0]);
const pow=(a,j)=>r(a[0]**BigInt(j),a[1]**BigInt(j));
const one=r(1),zero=r(0);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const check=(ok)=>{if(!ok)throw Error("certificate");checks++};
let checks=0,seed=3972853;
const rr=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%19-9;

const add=(A,B)=>Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)+(B[i]||0n));
const ds=A=>[0n,0n,...A.slice(1).map((x,i)=>-BigInt(i+1)*x)];
function pmul(A,B){const o=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)o[i+j]+=A[i]*B[j];return o;}
const scale=(c,A)=>A.map(x=>c*x);
const same=(A,B)=>Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)===(B[i]||0n)).every(Boolean);
for(let j=0;j<=350;j++){
 const J=BigInt(j*(j+2));
 let A=[1n],B=[0n],a2,b2;
 for(let n=1;n<=4;n++){[A,B]=[add(ds(A),pmul(B,[1n,0n,J])),add(add(A,ds(B)),pmul(B,[0n,-3n]))];if(n===2){a2=A;b2=B;}}
 check(same(add(add([1n],scale(-2n,a2)),A),[0n,0n,15n,0n,J*J+27n*J]));
 check(same(add(scale(-2n,b2),B),[0n,0n,0n,-10n*J-60n]));
}
const sub=(a,b)=>sum(a,minus(b));
for(let i=1;i<=700;i++){
 const l=r(1+i%17,20),q=r(1+i%19,23), x=r(rr(),7), N=8+2*(i%13),m=N/2;
 const d=pow(mul(l,q),m), avg=div(sum(pow(l,N),pow(q,N)),r(2));
 check(sub(avg,d)[0]>=0n);
 const step2=mul(mul(r(4),pow(sum(l,q),2)),mul(pow(mul(l,q),m-1),pow(x,2)));
 const f=div(mul(r(4),pow(sum(l,q),2)),mul(l,q));
 check(eq(step2,mul(f,mul(d,pow(x,2)))));
}
let numerical=0;
for(const beta of [8,16,32,64,128,256]) for(const j of [0,1,2,3,4,6,8]){
 let z=0, y=0, F=0;
 for(let i=1;i<4000;i++){
  const θ=i*Math.PI/4000,s=Math.sin(θ),c=Math.cos(θ);
  const w=(i%2?4:2)*s*Math.sin((j+1)*θ)*Math.exp(-2*beta*Math.sin(θ/2)**2);
  z+=w;y+=w*c;F+=w*s**4;
 }
 const J=j*(j+2),rhs=15/beta**2+(J*J+27*J)/beta**4-(10*J+60)/beta**3*y/z;
 if(Math.abs(F/z-rhs)>4e-12)throw Error("radial moment");numerical++;
}
console.log(JSON.stringify({exact:checks,numerical}));