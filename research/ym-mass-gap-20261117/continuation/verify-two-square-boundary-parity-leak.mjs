const ck=(x,m)=>{if(!x)throw Error(m)};let checks=0;
const sq=x=>x*x;
const mode=l=>{const rho=1+l/2-Math.sqrt(l*(l+4))/2,c=Math.sqrt(1+4/l)/4;return {rho,c,s:1/(4*c),v:1/(2*c+.5)}};
const m=mode(3),p=mode(5),re=m.rho**2,ro=m.rho*p.rho;
ck(re>ro&&ro>p.rho**2&&ro>m.rho**3,"first levels isolated");checks++;
function inv(A){const M=A.map((r,i)=>[...r,...A.map((_,j)=>+(i===j))]);const n=A.length;
 for(let i=0;i<n;i++){let s=M[i][i];ck(s>0,"positive pivot");for(let j=0;j<2*n;j++)M[i][j]/=s;
 for(let k=0;k<n;k++) if(k!==i){let a=M[k][i];for(let j=0;j<2*n;j++)M[k][j]-=a*M[i][j];}}
 return M.map(r=>r.slice(n));
}
function coeff(e){
 let q=inv([[1/m.v,-e],[-e,1/p.v]]);
 return [sq(6*q[0][0]*q[0][1]/(Math.sqrt(6)*m.s)),sq(3*(q[0][0]*q[1][1]+sq(q[0][1]))/Math.sqrt(3*m.s*p.s))];
}
function covariance(L,e,f){
 let H=[[1/m.v,-e,0,0],[-e,1/p.v,0,0],[0,0,1/m.v,-f],[0,0,-f,1/p.v]];
 for(const [i,a] of [m,p].entries()){
  const r=a.rho**L,g=a.s*(1-r*r);H[i][i]+=r*r/g;H[i+2][i+2]+=r*r/g;
  H[i][i+2]=H[i+2][i]=-r/g;
 }
 const T=inv(H);
 return 3*(T[0][2]*T[1][3]+T[0][3]*T[1][2]);
}
for(let i=0;i<160;i++) {
 let e=.4*Math.exp(-i/8),[a,b]=coeff(e),[a0,b0]=coeff(0);
 ck(a>0&&a0===0&&b>=b0,"endpoint derivative overlaps");checks++;
 const l=Math.log(b/a)/Math.log(re/ro);
 for(let L of [3,6,10,20,40,80,120,Math.max(8,Math.floor(l)-4), Math.ceil(l)+4]){
  let s=a*re**L, t=b*ro**L;
  const x=covariance(L,e,e),y=covariance(L,e,-e),z=covariance(L,0,0);
  ck(x>0&&z>0,"same-sign and untouched covariance");
  ck(Math.abs(x-(s+t)) <= 4*(.6**L)*(s+t)+1e-12*(s+t),"direct Gaussian normalized asymptotic");
  ck(Math.abs(y-(t-s)) <= 4*(.6**L)*(s+t)+1e-12*(s+t),"opposite endpoint normalized asymptotic");
  if(s>2*t)ck(y<0,"late reversal");
  if(t>2*s)ck(y>0,"early correlation");
  checks+=4;
 }
}
for(let n=1n;n<=64n;n++){
 let a=n,b=n+2n; // X,Y independent 3-vectors with variances a,b.
 let ef2=3n*a*b, ex2=3n*a, ex4=15n*a*a;
 ck(b*ex4-ef2*ex2===6n*a*a*b,"exact Wick covariance with square");checks++;
}
console.log({checks,re,ro,logCrossoverCoefficient:2/Math.log(re/ro)});
