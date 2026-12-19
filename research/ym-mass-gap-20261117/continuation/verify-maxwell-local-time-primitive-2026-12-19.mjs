// Exact Hilbert-Gram certificate plus independent numerical Legendre control.
let checks=0;
const ok=x=>{if(!x)throw Error("check "+checks);checks++};
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const F=(n,d=1n)=>{if(!d)throw Error("zero denominator");const z=gcd(n,d)*(d<0n?-1n:1n);return [n/z,d/z]};
const neg=r=>[-r[0],r[1]];
const add=(r,s)=>F(r[0]*s[1]+s[0]*r[1],r[1]*s[1]);
const sub=(r,s)=>add(r,neg(s));
const mul=(r,s)=>F(r[0]*s[0],r[1]*s[1]);
const div=(r,s)=>F(r[0]*s[1],r[1]*s[0]);
const zero=r=>r[0]===0n, eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const moments=i=>{const q=BigInt(2*i+5);return F(2n**q-1n,q)};
const vals=[]; let old=null;
for(let m=0;m<=14;m++){
 const A=Array.from({length:m},(_,i)=>Array.from({length:m+1},(_,j)=>j===m?neg(moments(i+1)):moments(i+j+2)));
 for(let k=0;k<m;k++){
  ok(lt(F(0n),A[k][k]));
  const p=A[k][k];for(let j=k;j<=m;j++)A[k][j]=div(A[k][j],p);
  for(let i=0;i<m;i++)if(i!==k){const b=A[i][k];for(let j=k;j<=m;j++)A[i][j]=sub(A[i][j],mul(b,A[k][j]));}
 }
 const coeff=[F(1n),...A.map(r=>r[m])];
 for(let j=1;j<=m;j++)ok(zero(coeff.reduce((v,c,i)=>add(v,mul(c,moments(i+j))),F(0n))));
 const cur=coeff.reduce((v,c,i)=>add(v,mul(c,moments(i))),F(0n));
 const norm=coeff.reduce((a,c,i)=>coeff.reduce((v,d,j)=>add(v,mul(mul(c,d),moments(i+j))),a),F(0n));
 ok(eq(cur,norm));ok(lt(F(0n),cur));if(old)ok(lt(cur,old));old=cur;
 vals.push({m,c:Number(cur[0])/Number(cur[1])});
}
let min=Infinity,max=0;
for(let m=0;m<=300;m++){
 const current=vals[m];let a=1,b=5/3,K=.5;
 if(m)K+=1.5*b*b;
 for(let j=2;j<=m;j++){const c=((2*j-1)*(5/3)*b-(j-1)*a)/j;a=b;b=c;K+=(j+.5)*b*b;}
 if(current){
  // In y=x², then z=(2y-5)/3, the weight ranges [3/4,6].
  ok(current.c*K>=.75-1e-12&&current.c*K<=6+1e-12);
 }
 const scale=K/9**m;min=Math.min(min,scale);max=Math.max(max,scale);ok(scale>.1&&scale<1);
}
console.log(JSON.stringify({checks,values:vals.slice(0,7),min,max}));
