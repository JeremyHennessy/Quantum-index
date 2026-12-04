const run=()=>{
// Exact angular-momentum and resonance bookkeeping, plus numerical resolvent
// polynomial sanity checks, for source-independent auxiliary transport.
let exact=0,numerical=0;function ok(x){if(!x)throw Error("exact "+exact);exact++}
function near(x,y,e=2e-12){if(Math.abs(x-y)>e*Math.max(1,Math.abs(x)))throw Error("numerical "+[x,y]);numerical++}
// k=2j. On v_l=x^(k-l)y^l, J_z=m=(k-2l)/2, J_+ v_l=l v_(l-1), J_- v_l=(k-l)v_(l+1).
for(let k=1n;k<=96n;k++)for(let l=0n;l<=k;l++){
 const M=k-2n*l;
 const xy4=2n*((k-l)*(l+1n)+l*(k-l+1n));
 ok(xy4===k*(k+2n)-M*M);ok(xy4>=2n*k);
}
function gcd(a,b){return b?gcd(b,a%b):a}
for(let k=1;k<=96;k++){
 const z=new Set();let tally=0;
 for(let u=k%2?1:2;u<=k;u+=2)for(let n=0;2*n<=u;n++){
  const a=2*n,d=gcd(a,u);z.add((a/d)+":"+(u/d));tally++;
 }
 ok(z.size<=tally&&tally<=(k+1)**2);
 for(let u=k%2?1:2;u<=k;u+=2)for(let i=0;i<20;i++){
  const theta=(i+.5)*(Math.PI/(4*(1+k/2)))/20;
  const ratio=Math.sin(u*theta/2)/((u/2)*Math.sin(theta));
  if(ratio<2/Math.PI-1e-13)throw Error("angular sine");
  numerical++;
 }
}
for(const gamma of [.001,.01,.1,1,5])for(const mu of [0,.03,5]){const a=gamma+mu,b=12+mu,r=(Math.sqrt(b)-Math.sqrt(a))/(Math.sqrt(b)+Math.sqrt(a)),M=Math.sqrt(a*b);
 for(let j=0;j<=40;j++){const theta=Math.PI*j/40,y=Math.cos(theta),x=(a+b)/2-(b-a)*y/2;
  near(1/x,(1-r*r)/(M*(1-2*r*y+r*r)),1e-10);
  for(const d of [1,2,5,15,35,75]){let S=1;for(let k=1;k<d;k++)S+=2*r**k*Math.cos(k*theta);
   if(Math.abs(1/x-S/M)>(2/M)*r**d/(1-r)+1e-9)throw Error("Chebyshev tail");
   numerical++;
  }
 }
}
return {exact,numerical};
};
console.log(run());
