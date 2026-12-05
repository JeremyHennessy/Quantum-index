import assert from 'node:assert/strict';
// For Y~chi-square(3), E Y^k = product of first k odd factors starting at 3.
const mom=[1n];for(let i=1n;i<=8n;i++)mom.push(mom.at(-1)*(2n*i+1n));
const W=[15n,-10n,1n];
let moments=0;
for(let i=0;i<2;i++){assert(W.reduce((s,w,j)=>s+w*mom[i+j],0n)===0n);moments++;}
assert(W.reduce((x,a,i)=>x+W.reduce((y,b,j)=>y+a*b*mom[i+j],0n),0n)===120n);moments++;
// Each monomial degree <=3 is orthogonal to the fourth radial chaos:
const normal=[1n,0n,1n,0n,3n,0n,15n,0n,105n];
const terms=[[0,0,0,15n],[2,0,0,-10n],[0,2,0,-10n],[0,0,2,-10n],
 [4,0,0,1n],[0,4,0,1n],[0,0,4,1n],[2,2,0,2n],[2,0,2,2n],[0,2,2,2n]];
for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3-a-b;c++){
 assert(terms.reduce((s,[i,j,k,t])=>s+t*normal[i+a]*normal[j+b]*normal[k+c],0n)===0n);moments++;
}
// Six-variable exact product baths with exterior mixtures and signed weights.
// Validate total variance identity and additive contact variance.
let checks=0;
for(let n=1;n<=6;n++)for(let seed=0;seed<25;seed++){
 const entries=[], cond=[];
 for(let e=0;e<2;e++){
  const rows=[];
  for(let i=0;i<2**n;i++){
   let y=BigInt(e*(seed-9)), w=BigInt(e+1);
   for(let t=0;t<n;t++){
    const z=(i>>t)&1, a=BigInt((3*t+seed)%7-3), B=BigInt(1+z+e*(t+1));
    y+=a*B**4n; w*=BigInt(1+(z+e+t+seed)%4);
   }
   rows.push([w,y]);entries.push([w,y]);
  }
  const Z=rows.reduce((s,[w])=>s+w,0n), m=rows.reduce((s,[w,y])=>s+w*y,0n), m2=rows.reduce((s,[w,y])=>s+w*y*y,0n);
  let aVar=0n, D=1n;
  for(let t=0;t<n;t++){const l=BigInt(1+(e+t+seed)%4), r=BigInt(1+(1+e+t+seed)%4);D*=(l+r)**2n;}
  for(let t=0;t<n;t++){
   const l=BigInt(1+(e+t+seed)%4), r=BigInt(1+(1+e+t+seed)%4), a=BigInt((3*t+seed)%7-3), x=BigInt(1+e*(t+1));
   aVar+=D/(l+r)**2n*l*r*(a*((x+1n)**4n-x**4n))**2n;
  }
  assert(aVar*BigInt(e+1)**2n===Z*m2-m*m);
  cond.push([Z,m,m2]);checks++;
 }
 const [[z0,m0,q0],[z1,m1,q1]]=cond, Z=z0+z1;
 const total=Z*(q0+q1)-(m0+m1)**2n;
 const conditional=Z*((z0*q0-m0*m0)*z1+(z1*q1-m1*m1)*z0);
 const retained=(z1*m0-z0*m1)**2n;
 assert(total*z0*z1===conditional+retained);checks++;
}
console.log({gaussianMoments:moments, productContactChecks:checks});
