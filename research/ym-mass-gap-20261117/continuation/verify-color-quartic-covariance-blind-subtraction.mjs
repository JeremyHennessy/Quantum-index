// Exact Wick checks in the color-invariant quartic normal-ordering audit.
let checks=0, seed=1734;
const r=()=>{seed=(1664525*seed+1013904223)>>>0; return BigInt(seed%9)-4n};
const ck=(x,y)=>{checks++;if(x!==y)throw Error(x+' != '+y)};
for(let n=2;n<=6;n++) for(let trial=0;trial<75;trial++){
 const all=Array.from({length:n},(_,i)=>i);
 const mat=()=>{const a=all.map(()=>all.map(r));return all.map(i=>all.map(j=>a[i][j]+a[j][i]));};
 const C=mat(),D=mat(),d=2n+BigInt(trial%4);
 const raw=all.flatMap(a=>all.flatMap(b=>all.flatMap(c=>all.map(e=>[a,b,c,e,r()]))));
 const T=new Map(),key=(...x)=>x.join(',');
 for(const [a,b,c,e,v] of raw)for(const x of [[a,b,c,e],[b,a,c,e],[a,b,e,c],[b,a,e,c],[c,e,a,b],[e,c,a,b],[c,e,b,a],[e,c,b,a]])T.set(key(...x),(T.get(key(...x))||0n)+v);
 let wick=0n, deriv=0n, expect=0n, pol=0n, norm=0n, energy=0n;
 const t=(...x)=>T.get(key(...x));
 for(const [a,b,c,e] of raw){
  const s=t(a,b,c,e), q=d*d*s+d*(t(a,c,b,e)+t(a,e,b,c));
  wick+=s*(d*d*C[a][b]*C[c][e]+d*C[a][c]*C[b][e]+d*C[a][e]*C[b][c]);
  deriv+=s*(d*d*(D[a][b]*C[c][e]+C[a][b]*D[c][e])+d*(D[a][c]*C[b][e]+C[a][c]*D[b][e]+D[a][e]*C[b][c]+C[a][e]*D[b][c]));
  expect+=q*C[a][b]*C[c][e]; pol+=2n*q*D[a][b]*C[c][e];
  norm+=s*s;energy+=s*q;
  ck(3n*q,d*(d-1n)*3n*s+3n*d*(s+t(a,c,b,e)+t(a,e,b,c)));
 }
 ck(wick,expect);ck(deriv,pol);
 ck(energy>=d*(d-1n)*norm,true);
}
console.log(checks+' exact coefficient, Wick pairing, derivative and coercivity checks passed');
