// Run with Node.js; no dependencies.
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}
const q=(n,d=1n)=>{const g=gcd(n,d)*(d<0n?-1n:1n);return [n/g,d/g]};
const add=([a,b],[c,d])=>q(a*d+b*c,b*d), sub=([a,b],[c,d])=>q(a*d-b*c,b*d);
const mul=([a,b],[c,d])=>q(a*c,b*d), div=([a,b],[c,d])=>q(a*d,b*c);
const pow=(x,n)=>q(x[0]**BigInt(n),x[1]**BigInt(n));
const lt=([a,b],[c,d])=>a*d<b*c;
const z=q(0n), one=q(1n), two=q(2n);
const tr=A=>add(A[0][0],A[1][1]), det=A=>sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0]));
const tp=A=>A[0].map((_,i)=>A.map(row=>row[i]));
const mm=(A,B)=>A.map(row=>tp(B).map(col=>row.reduce((a,b,i)=>add(a,mul(b,col[i])),z)));
const plus=(A,B)=>A.map((row,i)=>row.map((a,j)=>add(a,B[i][j])));
let checks=0;
const chk=(t,s)=>{if(!t)throw Error(s);checks++};
const eq=(a,b,s)=>chk(a[0]===b[0]&&a[1]===b[1],s);
for(let j=1;j<=32;j++){
  const x=q(1n,1n<<BigInt(j)), k=q(BigInt(Math.ceil(Math.sqrt(j)))), a=div(x,k);
  const r=div(sub(one,x),add(one,x)), D=[[one,z],[z,r]];
  const A=[[z,sub(z,a)],[a,z]], dot=plus(mm(A,D),mm(D,tp(A)));
  const J=plus(mm(D,dot),mm(dot,D)).map(row=>row.map(v=>div(v,two)));
  const M=div(J[0][1],r), w=mul(x,pow(M,2));
  eq(M,mul(a,div(mul(two,x),sub(one,pow(x,2)))),'midpoint coefficient');
  eq(dot[0][0],z,'static vacuum');eq(dot[1][1],z,'static excited');
  for(let i=1;i<=16;i++){
    const y=q(BigInt(i),40n), yy=pow(y,2);
    const c=div(sub(one,yy),add(one,yy)), s=div(mul(two,y),add(one,yy));
    const O=[[c,sub(z,s)],[s,c]], T=mm(mm(O,D),tp(O));
    eq(tr(T),add(one,r),'trace invariant'); eq(det(T),r,'det invariant');
    for(const row of T)for(const e of row)chk(lt(z,e),'positive entries');
    let TN=T;
    for(let N=1;N<=8;N++){eq(tr(TN),add(one,pow(r,N)),'whole-period trace');TN=mm(TN,T)}
  }
  const ws=div(w,pow(x,5));
  chk(!lt(ws,div(q(4n),pow(k,2))),'lower dyadic coefficient');
  chk(lt(ws,div(q(8n),pow(k,2))),'upper dyadic coefficient');
  for(let N of [1,2,3,4,8,16,32]){
    const rn=pow(r,N), f=div(one,add(one,rn)), b=mul(rn,f);
    eq(add(f,b),one,'common occupations sum to one');
    eq(sub(f,b),div(sub(one,rn),add(one,rn)),'original KMS difference');
    chk(lt(q(1n,2n),f),'forward survives fixed period');
  }
}
for(let m=1;m<=100;m++){
  const V=1n<<BigInt(m);
  let count=1n;
  for(let j=1;j<=m;j++)count+=V/(1n<<BigInt(j));
  chk(count===V,'exact histogram and dormant filler');
}
console.log(checks+" exact assertions");
