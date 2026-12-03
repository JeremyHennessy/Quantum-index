// Exact transfer commutator and finite-range averaging checks.
const mm=(a,b)=>a.map((r,i)=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0n)));
const sub=(a,b)=>a.map((r,i)=>r.map((x,j)=>x-b[i][j]));
const I=[[1n,0n],[0n,1n]], pow=(a,n)=>{let x=I;while(n-->0)x=mm(x,a);return x;};
const dot=(a,b)=>a.flat().reduce((s,x,i)=>s+x*b.flat()[i],0n);
let c=0;
for(const T of [[[3n,1n],[1n,2n]],[[4n,1n],[1n,5n]],[[8n,3n],[3n,4n]]])for(const B of [[[2n,4n],[4n,-3n]],[[1n,0n],[0n,2n]]])
for(const R of [2,4,6])for(const u of [1,3])for(const v of [2,8]){
 const k=2,l=v+R+k+u,D=pow(T,l);
 const X=sub(mm(mm(pow(T,v+R),B),pow(T,u)),mm(mm(pow(T,v),B),pow(T,R+u)));
 const Y=mm(mm(pow(T,v),sub(mm(pow(T,R),B),mm(B,pow(T,R)))),pow(T,u));
 if(dot(sub(X,Y),sub(X,Y))!==0n||dot(D,D)!==pow(T,2*l)[0][0]+pow(T,2*l)[1][1])throw Error("commutator or partition");
 c+=2;
}
for(const M of [4,8,13])for(const J of [1,2,3]){
 const n=2*M, coeff=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Math.abs(i-j)<=J?1n:0n));
 let total=0n,numer=0n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const cov=coeff[i].reduce((s,x,k)=>s+x*coeff[j][k],0n);
  if(i===j)total+=cov;
  if(Math.floor(i/M)===Math.floor(j/M))numer+=cov;
 }
 if(numer>BigInt(Math.min(M,4*J+1))*total)throw Error("finite-range projection");
 c++;
}
console.log(c+" exact finite transfer and projection checks passed.");
