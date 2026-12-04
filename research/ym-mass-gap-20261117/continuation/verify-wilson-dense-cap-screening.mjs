// Node 18+. Exact rational row-contraction and deterministic killed-path fixtures.
const r=[1n,20n], q=[21n,100n], rho=[21n,25n];
function check(x,msg){if(!x)throw Error(msg);}
for(let den=1n;den<=100n;den++){
  // 1/(5(1-r²)) = 80/399 < q; maximal row is 4q = rho.
  check(80n*q[1]<399n*q[0],"chord coefficient");
  check(4n*q[0]*rho[1]===rho[0]*q[1],"row sum");
  // H0 > 5.96; Haar Hessian absolute loss < 1.01; beta >= 2.
  let betaNum=2n*den+126n;
  check(596n*betaNum-101n*den>500n*betaNum,"cap Hessian");
}
let cases=0;
for(let n=3;n<=9;n++) for(let ex=0;ex<n*n;ex++){
  const bad=new Set([ex]);for(let i=0;i<n*n;i++) if(i%n===0||i%n===n-1||i<n||i>=n*(n-1))bad.add(i);
  let u=Array(n*n).fill(0n), s=1n;
  for(let k=1;k<=10;k++){
    s*=100n;
    u=u.map((_,i)=>bad.has(i)?2n*s:21n*(u[i-1]+u[i+1]+u[i-n]+u[i+n]));
    for(let i=0;i<n*n;i++){
      const d=Math.min(i%n,n-1-i%n,Math.floor(i/n),n-1-Math.floor(i/n),Math.abs(i%n-ex%n)+Math.abs(Math.floor(i/n)-Math.floor(ex/n)));
      check(u[i]*100n**BigInt(d)<=2n*s*84n**BigInt(d),"killed-path bound");
    }cases++;
  }
}
console.log(`100 exact constant checks, ${cases} killed-path iterates passed`);
