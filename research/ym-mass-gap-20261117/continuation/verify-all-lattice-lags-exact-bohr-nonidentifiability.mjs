// Exact rational fixture for z=(cosh(a*frequency)-1) and the analogous z^-2 paid moment.
// Row powers span the same Chebyshev sample space; physical frequency^-4 uses the analytic proof.
const abs=n=>n<0n?-n:n;const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const f=(a,b=1n)=>{if(!b)throw Error("division by zero"); if(b<0){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];};
const add=([a,b],[c,d])=>f(a*d+b*c,b*d), mul=([a,b],[c,d])=>f(a*c,b*d), div=([a,b],[c,d])=>f(a*d,b*c), neg=([a,b])=>[-a,b], pw=([a,b],k)=>k<0?f(b**BigInt(-k),a**BigInt(-k)):f(a**BigInt(k),b**BigInt(k));
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let checks=0;
const check=x=>{if(!x)throw Error("assertion");checks++;};
function solve(A,b) {
 const H=A.map((x,i)=>[...x,b[i]]),N=b.length;
 for(let j=0;j<N;j++){
  let i=j;while(i<N&&!H[i][j][0])i++;if(i===N)throw Error("singular");
  [H[i],H[j]]=[H[j],H[i]];
  const a=H[j][j];for(let k=j;k<=N;k++)H[j][k]=div(H[j][k],a);
  for(let x=0;x<N;x++)if(x!==j){const c=H[x][j];for(let k=j;k<=N;k++)H[x][k]=add(H[x][k],neg(mul(c,H[j][k])));}
 }
 return H.map(x=>x[N]);
}
for(let n=1;n<=7;n++)for(let base=1;base<=6;base++)for(let u=6;u<=10;u++){
 const z=Array.from({length:n+2},(_,i)=>f(BigInt(base+2*i),10n));
 const ex=[-2,...Array.from({length:n+1},(_,j)=>j)];
 const eps=pw(f(1n,2n),4*u), weight=pw(f(1n,2n),9*u);
 const A=ex.map(j=>z.map(x=>pw(x,j))), delta=solve(A,ex.map(j=>neg(mul(weight,pw(eps,j)))));
 const initial=delta.map(x=>add(f(1n),f(abs(x[0]),x[1])));
 const primed=initial.map((x,j)=>add(x,delta[j]));
 check(primed.every(x=>x[0]>0n));
 A.forEach((row,i)=>{
  const s=(x)=>x.reduce((y,a,j)=>add(y,mul(a,row[j])),f(0n));
  check(eq(s(initial),add(s(primed),mul(weight,pw(eps,ex[i])))));
 });
 check(eq(mul(weight,pw(eps,-2)),pw(f(1n,2n),u)));
 check(eq(div(weight,pw(f(1n,2n),10*u)),f(2n**BigInt(u))));
}
console.log(JSON.stringify({checks}));