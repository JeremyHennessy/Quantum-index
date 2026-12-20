import assert from "node:assert/strict";
let checks=0;
const ok=x=>{assert.ok(x);checks++};
const eq=(a,b)=>{assert.equal(a,b);checks++};
const pow=(x,n)=>x**BigInt(n);
// Integer-scaled check of the tilted heat comparison on arbitrary finite spectra.
for(let d=2n;d<=11n;d++)for(let N=7;N<=12;N++)for(let M=N+1;M<=22;M++){
  let left=0n,right=0n;
  for(let a=1n;a<=d;a++){
    right+=pow(a,M)*pow(2n,M-N+2);
    if(2n*a>=d) left+=pow(a,N-2)*pow(d,M-N+2);
  }
  ok(left<=right);
}
// Independent product high-to-high transition counting, retaining every spectator.
for(let v=1;v<=7;v++)for(let a=1n;a<=3n;a++)for(let b=1n;b<=4n;b++){
  const z=1n+a+b;
  let num=0n;
  const w=[1n,a,b];
  for(let i=0;i<3**v;i++){
    let x=i,p=1n,k=0;
    for(let j=0;j<v;j++){const h=x%3;x=Math.floor(x/3);p*=w[h];if(h===1)k++;}
    num+=BigInt(k)*p;
  }
  eq(num,BigInt(v)*a*pow(z,v-1));
}
console.log(checks+" exact heat-cut and complete-spectator counting assertions");
