// Node, exact fraction arithmetic. These fixtures do not simulate a Wilson spectrum.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return [a/g,b/g]};
const z=q(0),o=q(1),half=q(1,2),two=q(2),four=q(4);
const add=([a,b],[c,d])=>q(a*d+b*c,b*d),sub=([a,b],[c,d])=>q(a*d-b*c,b*d),mul=([a,b],[c,d])=>q(a*c,b*d);
const pow=([a,b],n)=>q(a**BigInt(n),b**BigInt(n)),sq=a=>pow(a,2),le=([a,b],[c,d])=>a*d<=c*b,eq=(a,b)=>le(a,b)&&le(b,a);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), mat=(n,f)=>arr(n,i=>arr(n,j=>f(i,j)));
const tr=a=>mat(a.length,(i,j)=>a[j][i]), M=(a,b)=>mat(a.length,(i,j)=>a[i].map((x,k)=>mul(x,b[k][j])).reduce(add,z));
const plus=(a,b)=>mat(a.length,(i,j)=>add(a[i][j],b[i][j])), minus=(a,b)=>mat(a.length,(i,j)=>sub(a[i][j],b[i][j]));
const times=(a,g)=>mat(a.length,(i,j)=>mul(a[i][j],g)), same=(a,b)=>a.every((r,i)=>r.every((x,j)=>eq(x,b[i][j])));
const weight=(a,l,x,y)=>a.flatMap((r,i)=>r.map((v,j)=>mul(mul(pow(l[i],x),pow(l[j],y)),sq(v)))).reduce(add,z);
const check=(v,s)=>{if(!v)throw Error(s)};
function rot(n,i,j,t){
 const c=q(1-t*t,1+t*t),s=q(2*t,1+t*t);
 return mat(n,(a,b)=>a===i&&b===j?sub(z,s):a===j&&b===i?s:a===b?(a===i||a===j?c:o):z);
}
let blocks=0,splits=0,bounds=0,plateaus=0,intermediates=0;
for(let r=2;r<=5;r++)for(let k=1;k<=5;k++)for(let n=2;n<=4;n++)for(let d=1;d<n;d++){
 const I=mat(r,(i,j)=>i===j?o:z),U=M(rot(r,0,r-1,k),rot(r,k%r,(k+1)%r,k+2)),Ut=tr(U);
 check(same(M(U,Ut),I),"orthogonality");
 const l=I.map((_,i)=>i===0?o:q(1+i%2,3+k%3)),A=mat(r,(i,j)=>i===j?pow(l[i],d):z);
 const V=minus(U,I),Vt=tr(V),J=times(minus(U,Ut),half),W=M(V,Vt);
 check(same(W,M(Vt,V)),"unitary normal displacement");
 check(same(minus(times(I,two),plus(U,Ut)),W),"centered secant");
 const C=minus(M(J,A),M(A,J)),G=M(M(V,A),Vt),L=times(plus(M(W,A),M(A,W)),half),R=minus(G,L),B=minus(M(M(U,A),Ut),A);
 check(same(B,plus(C,R)),"split");splits++;
 const E2=weight(W,l,0,2*n), H=weight(V,l,0,2*n);
 for(const [x,y,s] of [[weight(J,l,0,2*n),H,"odd norm"],[E2,mul(four,H),"second/first"],[weight(G,l,n-d,n-d),E2,"gain"],[weight(L,l,n-d,n-d),E2,"loss"],[weight(R,l,n-d,n-d),mul(four,E2),"remainder"]]){check(le(x,y),s);bounds++;}
 for(let i=0;i<r;i++)for(let j=0;j<r;j++){
  const m=mul(half,add(pow(l[i],d),pow(l[j],d)));
  const sum=arr(r,k=>mul(mul(V[i][k],Vt[k][j]),sub(pow(l[k],d),m))).reduce(add,z);
  check(eq(R[i][j],sum),"intermediate channel");intermediates++;
  if(eq(l[i],l[j])){check(eq(C[i][j],z),"plateau cancellation");plateaus++;}
 }
 blocks++;
}
// Independent integer checks for the differentiated SU(2) character recurrence.
const p=[[1n],[0n,2n]];
for(let j=1;j<=30;j++){const a=p[j],b=p[j-1],v=Array(a.length+1).fill(0n);a.forEach((x,i)=>v[i+1]+=2n*x);b.forEach((x,i)=>v[i]-=x);p.push(v);}
let character=0;
for(let j=0;j<=29;j++){
 const a=Array(j+2).fill(0n),b=Array(j+2).fill(0n);
 p[j].forEach((x,i)=>{if(i){a[i-1]+=4n*BigInt(i)*x;a[i+1]-=4n*BigInt(i)*x}a[i+1]-=6n*x;});
 p[j+1].forEach((x,i)=>b[i]-=BigInt(2*j+3)*x);if(j)p[j-1].forEach((x,i)=>b[i]+=BigInt(2*j+1)*x);
 check(a.every((x,i)=>x===b[i]),"character generator");character++;
}
console.log(JSON.stringify({blocks,splits,bounds,intermediates,plateaus,character}));
