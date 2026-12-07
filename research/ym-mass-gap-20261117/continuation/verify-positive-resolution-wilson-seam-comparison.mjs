const A=(x,m)=>{if(!x)throw Error(m);};
function choose(n,k){let x=1;for(let j=1;j<=k;j++)x*=((n-j+1)/j);return x;}
const bin=(m,x,g)=>{let v=0;for(let j=0;j<=m;j++)v+=choose(m,j)*g(j/m)*x**j*(1-x)**(m-j);return v;};
let count=0;
for(let m=2;m<=128;m++)for(const rho of [.03,.14,.32,.47])for(const w of [.001,.03,.25,1,3]){
  const g=x=>Math.max(0,1-rho-x)**3;
  const L=Math.ceil(rho*m), B=6*m+2, x=Math.exp(-w), D=B-2-2*m;
  const actual=Math.abs(Math.exp(-(B-2)*w)*bin(m,1/x,g));
  const bound=(m/D)**L;
  A(actual<=bound*(1+1e-10),"mirror");
  A(Math.abs(bin(m,x,g)-g(x))<=6/(8*m)+1e-13,"Taylor"); count+=2;
}
for(let m=2;m<=14;m++)for(const rho of [.15,.3,.45])for(const w of [.01,.1,1.3,3]){
 const g=x=>Math.max(0,1-rho-x)**3, B=6*m+2;
 const coef=Array(m+1).fill(0);
 for(let j=0;j<=m;j++)for(let k=j;k<=m;k++)coef[k]+=choose(m,j)*g(j/m)*choose(m-j,k-j)*(-1)**(k-j);
 const C=t=>.37+Math.exp(-t*w)+Math.exp(-(B-t)*w);
 const observed=coef.reduce((s,c,k)=>s+c*C(1+k),0);
 const predicted=Math.exp(-w)*(bin(m,Math.exp(-w),g)+Math.exp(-(B-2)*w)*bin(m,Math.exp(w),g));
 A(Math.abs(observed-predicted)<2e-8,"wrapped identity");
 A(Math.abs(coef.reduce((a,b)=>a+b,0))<2e-8,"plateau");
 A(coef.reduce((a,b)=>a+Math.abs(b),0)<=3**m,"coefficient amplification");
 count+=3;
}
console.log(count+" checks passed.");
