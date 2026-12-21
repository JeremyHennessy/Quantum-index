let checks=0;const ck=p=>{if(!p)throw Error('check '+checks);checks++};
const moment=n=>{if(n%2)return 0;let a=1;for(let k=2;k<=n;k+=2)a*=(k-1)/(k+2);return a;};
// u=t*x, psi=x^n, S^3 Haar. All expressions are exact polynomials in t.
for(let n=0;n<=100;n++)for(let p=-32;p<=32;p++){
 const t=p/17;
 const kinetic=n===0?0:n*n*(moment(2*n-2)-moment(2*n));
 const lhs=kinetic-2*n*t*(moment(2*n-1)-moment(2*n+1))+t*t*(moment(2*n)-moment(2*n+2));
 const rhs=kinetic-3*t*moment(2*n+1)+t*t*(moment(2*n)-moment(2*n+2));
 ck(Math.abs(lhs-rhs)<1e-13);
 // Odd part psi=x^n+x^(n+1) exposes the first-order divergence term.
 const gx=2*(2*n+1)*(moment(2*n)-moment(2*n+2));
 ck(Math.abs(gx-3*(2*moment(2*n+2)))<1e-13);
}
for(let n=1;n<=100;n++){
 const r=2**(-n/10);const vol=(r-Math.sin(2*r)/2)/Math.PI;
 ck(vol<=2*r**3/(3*Math.PI)+1e-15);
 ck(vol>=8*r**3/(3*Math.PI**3)-1e-15);
 const sq=(r+Math.sin(r))/Math.PI;
 ck(sq>=r/Math.PI&&sq<=2*r/Math.PI);
}
for(let m=1;m<=100;m++)for(let j=1;j<=m;j++)for(const eta of [0,.001,.1,1,10]){
 const a=.02,rho=.01,K=40,C=4,theta=j/m,cost=C*rho*rho*(eta/a/m+3*K+1);
 ck(Math.min(1,cost/theta)>=0);
 if(cost<theta)ck(a*m*(theta/(C*rho*rho)-3*K-1)>eta);
}
for(let m=2;m<=15;m++)for(let mask=0;mask<2**m;mask++){
 let used=0,pairs=0;for(let i=0;i<m;i++)if(mask&(1<<i)){used++;for(let l=0;l<m;l++)if(l!==i&&(mask&(1<<l)))pairs++;}
 ck(pairs===used*(used-1));
}
for(let m=3;m<=100;m++)for(let k=2;k<=m;k++){
 const ratio=m*(m-1)/(k*(k-1));
 ck(ratio>=1&&ratio<=2*(m/k)**2+1e-12);
}
console.log(checks);
