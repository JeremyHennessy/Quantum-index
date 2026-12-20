let checks=0;
const A=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],M=(a,b)=>[a[0]*b[0],a[1]*b[1]],N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>{if(b[0]===0n)throw Error("divide by zero");return b[0]<0n?[-a[0]*b[1],-a[1]*b[0]]:[a[0]*b[1],a[1]*b[0]]},n=x=>[BigInt(x),1n],pow=(x,j)=>[x[0]**BigInt(j),x[1]**BigInt(j)],sum=x=>x.reduce(A,n(0));
const eq=(a,b,m)=>{if(a[0]*b[1]!==b[0]*a[1])throw Error(m);checks++}, le=(a,b,m)=>{if(a[0]*b[1]>b[0]*a[1])throw Error(m);checks++};
for(let x=1n;x<=6n;x++)for(let y=1n;y<=6n;y++)for(let z=1n;z<=6n;z++){
 const m=40n,d=[m-y-z,m],q=d,L=S(n(1),d),c=[[y,m],[z,m]],a=[[[m-x-y,m],[x,m]],[[x,m],[m-x-z,m]]];
 const sch=a.map((row,i)=>row.map((e,j)=>A(e,D(M(c[i],c[j]),L))));
 for(let i=0;i<2;i++){
  eq(sum(sch[i]),n(1),"retained stochastic");
  eq(sch[0][1],sch[1][0],"reversible");
  const zz=D(M(c[i],sum(c)),L);eq(zz,c[i],"all excursions with constant source");
 }
 // Independent finite path enumeration uses the tail as an exact recurrence check.
 for(let k=1;k<=7;k++){
  const series=sum(Array.from({length:k},(_,i)=>pow(d,i)));
  eq(A(series,D(pow(d,k),L)),D(n(1),L),"geometric first return");
 }
 le(sum(c.map(x=>M(x,x))),M(d,L),"true PSD transfer block gain");
 for(let u=1n;u<=4n;u++)for(let v=1n;v<=4n;v++){
  const yf=[u,100n],yi=[v,100n],f=S(n(1),yf),i=S(n(1),yi),df=S(f,d),di=S(i,d);
  const C2=M(c[0],c[1]);
  eq(S(A(a[0][1],D(C2,df)),sch[0][1]),D(M(yf,C2),M(df,L)),"multiplicative clock");
  le(D(sum(c.map(x=>M(x,x))),M(df,L)),D(q,df),"clock debit");
  const rhs=D(pow(yf,3),M(pow(L,3),df));eq(S(D(n(1),df),sum([0,1,2].map(j=>D(pow(yf,j),pow(L,j+1))))),rhs,"signed cubic remainder exact");
  const g=[n(2),n(-3)],h=[n(-1),n(4)],p=D(sum(c.map((x,j)=>M(x,g[j]))),df),r=D(sum(c.map((x,j)=>M(x,h[j]))),di);
  const J=[[n(2),n(-5),n(7)],[n(-5),n(6),n(-8)],[n(7),n(-8),n(9)]];
  const pair=(a,b)=>sum(J.flatMap((row,j)=>row.map((v,k)=>M(M(a[j],v),b[k]))));
  eq(pair([...g,p],[...h,r]),sum([pair([...g,n(0)],[...h,n(0)]),pair([n(0),n(0),p],[...h,n(0)]),pair([...g,n(0)],[n(0),n(0),r]),M(M(p,r),J[2][2])]),"both signed energy clocks");
 }
}
console.log(checks+" exact checks");
