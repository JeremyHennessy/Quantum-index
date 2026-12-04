import assert from "node:assert/strict";
let checks=0;
function moment(n,h,H){
 if(n%2)return 0n;
 let a=H;for(let j=n-1;j>0;j-=2)a*=BigInt(j);
 return a/h**BigInt(n/2);
}
// Check Var(|w+gamma X|² /2)=gamma² |w|²/h+3 gamma⁴/(2h²)
// moments are exact integers after scaling by powers of h.
for(let h=1n;h<=8n;h++)for(let gamma=1n;gamma<=6n;gamma++)
for(let i=-3n;i<=3n;i++)for(let j=-3n;j<=3n;j++){
  const w=[i,j,2n], P=h**2n;
  const m2=x=>x*x*P+gamma*gamma*moment(2,h,P);
  const m4=x=>x**4n*P+6n*x*x*gamma*gamma*moment(2,h,P)+gamma**4n*moment(4,h,P);
  const nr=w.map(m2).reduce((a,b)=>a+b,0n);
  let sq=w.map(m4).reduce((a,b)=>a+b,0n)*P;
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)sq+=2n*m2(w[a])*m2(w[b]);
  const norm=w.reduce((a,b)=>a+b*b,0n);
  assert.equal(sq-nr*nr,4n*P**2n*gamma*gamma*norm/h+6n*P**2n*gamma**4n/(h*h));
  checks++;
}
// Strict open-chain Gaussian precision: bound diagonal inverse via minors.
function det(lo,hi,N){
 let a=1n,b=0n;
 for(let i=lo;i<=hi;i++){const d=4+Number(i>0)+Number(i<N-1);[a,b]=[BigInt(d)*a-b,a];}
 return a;
}
for(let N=3;N<=75;N++)for(let t=0;t<N;t++){
 const C=det(0,t-1,N)*det(t+1,N-1,N), D=det(0,N-1,N);
 assert(4n*C<=D&&D<=6n*C);checks++;
}
console.log(checks+" exact assertions");
