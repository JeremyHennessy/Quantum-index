// Exact rational kernel budgets and independent finite-matrix sum rule.
const ck=(b,m)=>{if(!b)throw Error(m)};
let soft=0,hard=0,fs=0;
for(let H=1n;H<=30n;H++)for(let W=1n;W<=180n;W++){
 const a=W*W,b=H*H,d=(a+b)*(a+4n*b)*(a+9n*b);
 ck(d>=36n*b*b*b,'soft domination');
 ck(d>=a*a*a,'positive hard difference');
 ck((d-a*a*a)*a<=14n*b*d,'hard retiming');
 soft++;hard++;
}
for(let E1=1n;E1<=15n;E1++)for(let E2=E1+1n;E2<=20n;E2++){
 const E=[0n,E1,E2], p=[17n,7n,3n], M=[[4n,-2n,1n],[-2n,3n,7n],[1n,7n,-2n]];
 let dc=0n, pairs=0n;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 dc+=2n*p[i]*(E[j]-E[i])*M[i][j]**2n;
 if(j>i)pairs+=(p[i]-p[j])*(E[j]-E[i])*M[i][j]**2n;
 }
 ck(dc===2n*pairs && pairs>=0n,'matrix f-sum');fs++;
}
console.log({soft,hard,fs});
