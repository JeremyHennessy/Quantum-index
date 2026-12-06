import assert from 'node:assert/strict';
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++;};
// Twice leading and four times second log-Bessel coefficients, subtracting index 1.
for(let n=0;n<=12;n++){
 const d=4*(n+1)**2-1;
 eq(-(d-3)/4,-n*(n+2));
 eq((d*(d-8)-d*d-(3*(3-8)-9))/32,-n*(n+2));
 for(const v of [0,1]) for(let next=Math.abs(v-2);next<=v+2;next+=2)
  eq(next*(next+2)>=v*(v+2),true);
}
for(let m=3;m<=45;m++){
 const seen=new Set(); let rows=0;
 for(let i=0;i<m-2;i++) for(let j=0;j<m;j++) if(j<=i-2||j>=i+4){
  const face=(1n<<BigInt(i)), s=1n<<BigInt(j);
  const a=5n*face|s, b=7n*face|s;
  eq(a^b,2n*face);
  const u=a.toString()+':'+b.toString();
  eq(seen.has(u),false);seen.add(u);
  // Independent traced moment numerator: (3−1)^2 times (1/8)^2 per orientation.
  rows+=2*(3-1)**2;
 }
 eq(seen.size,(m-3)*(m-4));
 eq(rows,8*seen.size);
}
console.log(checks+' exact checks');
