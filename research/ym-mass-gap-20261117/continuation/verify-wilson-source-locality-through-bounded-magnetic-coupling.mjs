// Exact rational comparisons without floating point; Q and B scaled to integers.
let n=0;
const check=b=>{if(!b)throw Error("assertion "+n);n++};
const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((z,x,k)=>z+x*b[k][j],0n)));
const power=(a,m)=>{let b=a.map((r,i)=>r.map((_,j)=>1n*BigInt(i===j)));while(m--)b=mul(b,a);return b};
const st=[0,1,2,3],su=[0,1],Q=[[5n,3n],[3n,5n]];
const verify=(v,w,num,den)=>{const a=v.reduce((p,c)=>p+c,0n),b=w.reduce((p,c)=>p+c,0n);for(let i=0;i<v.length;i++){check(v[i]*b*den<=w[i]*a*num);check(w[i]*a*den<=v[i]*b*num)}};
for(let i=1n;i<=32n;i++)for(let j=1n;j<=15n;j++){
 const B=[[5n+i,j],[j,1n+4n*i]];
 const d=st.map(k=>17n+(i*BigInt(k+1)+j*BigInt(k*k+3))%6n);
 const min=d.reduce((a,b)=>a<b?a:b),max=d.reduce((a,b)=>a>b?a:b);
 const T=st.map(k=>st.map(l=>d[k]*d[l]*Q[k>>1][l>>1]*B[k%2][l%2]));
 const ell=2,qe=power(Q,ell),qa=qe[0][0],qb=qe[0][1];
 const ka=qa*max**BigInt(2*ell),kb=qb*min**BigInt(2*ell);
 const h=power(T,5).map(r=>r.reduce((a,b)=>a+b,0n)); // not asserted to be Perron
 for(const z of su)verify([h[z],h[2+z]],[1n,1n],ka,kb);
 for(const m of [1,2,3,4]){
  const L=4+Number(i%4n),ta=power(T,m),tb=power(T,L),tn=mul(ta,tb),q=power(Q,m);
  const sa=max**BigInt(2*m),sb=min**BigInt(2*m);
  for(const z of su)for(const w of su){
   const ret=st.map(k=>tb[2*(k>>1)+z][2*(k%2)+w]);
   verify(ret,[1n,1n,1n,1n],ka**2n,kb**2n);
   const actual=st.map(k=>ta[2*(k>>1)+z][2*(k%2)+w]*tb[2*(k%2)+w][2*(k>>1)+z]);
   verify(actual,q.flat(),sa*ka**2n,sb*kb**2n);
  }
  for(const z of su){
   verify([tn[z][z],tn[2+z][2+z]],[1n,1n],ka**2n,kb**2n);
   for(const x of su){let row=su.map(y=>su.reduce((c,w)=>c+ta[2*x+z][2*y+w]*h[2*y+w],0n));verify(row,q[x],sa*ka,sb*kb)}
  }
 }
}
console.log(n+" exact inequalities passed");
