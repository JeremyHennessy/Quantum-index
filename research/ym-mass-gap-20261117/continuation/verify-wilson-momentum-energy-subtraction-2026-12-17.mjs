// Reproduce both local coefficient cancellations using exact matrix arithmetic.
const n=8,Z=()=>Array.from({length:n},()=>Array(n).fill(0n));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const sc=(s,A)=>A.map(r=>r.map(x=>s*x));
const prod=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((v,x,k)=>v+x*B[k][j],0n)));
const comm=(A,B)=>add(prod(A,B),sc(-1n,prod(B,A)));
const diag=v=>Z().map((r,i)=>r.map((_,j)=>i===j?v[i]:0n));
const MV=(A,v)=>A.map(r=>r.reduce((s,x,j)=>s+x*v[j],0n));
const inner=(u,v)=>u.reduce((s,x,j)=>s+x*v[j],0n);
let checks=0;const eq=(x,y)=>{if(x!==y)throw Error(String(x)+" != "+String(y));checks++;};
for(let m=1n;m<=36n;m++){
 const T=[1,2,4].map((mask,s)=>{const t=Z(),w=840n*(m+BigInt(s));for(let i=0;i<n;i++){t[i][i]=w;t[i][i^mask]=-w;}return t;});
 const psi=Array.from({length:n},(_,i)=>BigInt(i+1)),t=T.reduce(add,Z());
 const V0=psi.map(x=>m*x*x-3n*x);
 const V1=MV(t,psi).map((v,i)=>{eq(v%psi[i],0n);return -v/psi[i]-V0[i];});
 const V=[diag(V0),diag(V1)],parts=T.concat(V),H=parts.reduce(add,Z());
 const ex=A=>inner(psi,MV(A,psi));
 MV(H,psi).forEach(x=>eq(x,0n));
 T.forEach(A=>T.forEach(B=>comm(A,B).forEach(r=>r.forEach(x=>eq(x,0n)))));
 for(let k=-7n;k<=7n;k++){
   const f=[k,2n*k-1n,m+k,5n*k-1n,k-m];
   const B=parts.map((q,u)=>sc(f[u],q)).reduce(add,Z());
   const shifted=parts.map((q,u)=>sc(f[u]+31n,q)).reduce(add,Z());
   const b=MV(B,psi),exact=2n*inner(b,MV(H,b));
   eq(ex(comm(B,comm(H,B))),exact);
   eq(ex(comm(shifted,comm(H,shifted))),exact);
   let assembled=Z(), total=0n;
   for(let e=0;e<T.length;e++)for(let p=0;p<V.length;p++){
     const C=comm(T[e],V[p]);
     eq(ex(comm(H,C)),0n);
     assembled=add(assembled,sc(f[T.length+p]-f[e],C));
     for(let u=0;u<parts.length;u++)
       total+=(f[T.length+p]-f[e])*(f[u]-f[e])*ex(comm(parts[u],C));
   }
   const truth=comm(H,B);
   assembled.forEach((r,i)=>r.forEach((v,j)=>eq(v,truth[i][j])));
   eq(total,exact);
   if(exact<0n)throw Error("Negative vacuum f-sum");checks++;
 }
}
// Acoustic derivative line: mass w/2 at w=1/h. First moment O(w^2),
// inverse fifth O(w^-4), despite zero homogeneous source.
for(let h=2n;h<=513n;h++){
 const w=[1n,h], mass=[1n,2n*h];
 eq(w[0]*mass[0]*2n*h*h,w[1]*mass[1]);
 eq(mass[0]*w[1]**5n*2n,mass[1]*w[0]**5n*h**4n);
}
console.log(checks+" assertions passed");
