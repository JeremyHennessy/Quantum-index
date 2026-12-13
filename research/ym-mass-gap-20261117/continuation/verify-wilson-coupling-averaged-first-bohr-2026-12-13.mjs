import assert from "node:assert/strict";
let br=0,curv=0,inequalities=0,checks=0,scales=0,popChecks=0;
for(const spec of [[0,2,2,5,11],[0,0,1,1,1,9],[0,3,7,11,22,22,24],[0,5,5,6,8,24,29,32]]) {
 const n=spec.length;
 const graph=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>spec[i]===spec[j]?0:((1+Math.min(i,j)+2*Math.max(i,j))%9)**2/25));
 const entries=spec.map((a,i)=>spec.reduce((s,b,j)=>a===b?s:s+2*graph[i][j]/(a-b),0));
 for(let k=1;k<=n;k++){
  const F=entries.slice(0,k).reduce((a,b)=>a+b,0);
  const cross=2*spec.slice(0,k).reduce((s,a,i)=>s+spec.slice(k).reduce((v,b,j)=>a===b?v:v+graph[i][j+k]/(b-a),0),0);
  assert.ok(Math.abs(F+cross)<1e-12);curv++;
 }
 for(const b of [.021,.12,.4,1.1,4]){
  const raw=spec.map(a=>Math.exp(-b*a)),Z=raw.reduce((a,b)=>a+b,0),p=raw.map(s=>s/Z);
  let exact=0,traced=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(spec[j]>spec[i]){
   const g=graph[i][j]/(spec[j]-spec[i]);
   const a=Math.sqrt(p[i]*p[j]), d=p.slice(i,j).reduce((x,y)=>x+y,0);
   assert.ok(a<=d+1e-15);exact+=a*g;traced+=d*g;br++;
  }
  assert.ok(exact<=traced+1e-14);inequalities++;
  const rank=p.reduce((s,t,i)=>s+(i+1)*t,0),Zhalf=spec.reduce((s,t)=>s+Math.exp(-b*t/2),0);
  assert.ok(rank<=(1+Zhalf**2/Z)/2+1e-12);checks++;
 }
}
// Three-state comparator: a fixed gapped vacuum and an exact affine avoided crossing.
const vacuum=0,hot=3,a=.5,left=.40,right=.60,b=1.2;
const quad=(f,u,v,steps=2048)=>{let s=0;for(let i=0;i<steps;i++)s+=f(u+(v-u)*(i+.5)/steps);return s*(v-u)/steps;};
let old=0;const avoided=[];
for(const delta of [1/100,1/1000,1/10000,1/100000,1/1000000]){
 function measure(theta){
  const x=theta+a,r=delta*Math.sqrt(1+(theta/delta)**2),z=Math.exp(-b*vacuum)+Math.exp(-b*(hot-r))+Math.exp(-b*(hot+r));
  return 4*x*x*(delta/r)**2*Math.exp(-b*hot)/z;
 }
 const iv=quad(y=>measure(delta*y),-.5,.5)*delta, peak=measure(0);
 assert.ok(iv/(3*delta)>.005 && peak>.02);
 if(old>0)assert.ok(Math.abs(iv/(3*delta)-old)<.001);
 old=iv/(3*delta);
 const bi=quad(v=>{const t=delta*Math.sinh(v),r=delta*Math.cosh(v);return (measure(t)/(2*r))*delta*Math.cosh(v);},Math.asinh((left-a)/delta),Math.asinh((right-a)/delta),32768);
 assert.ok(bi>.01 && bi<.07);
 avoided.push([delta,peak,iv/(3*delta),bi]);scales++;
}
// Exact binomial rank test with thermal probability rationals, an independent finite product control.
for(const L of [1,2,5,8,12,18,25,35,45]){
 const den=10n**BigInt(L),n=BigInt(L);
 let g=1n, offset=0n, expectationNumerator=0n,total=0n;
 for(let j=0;j<=L;j++){
  const mass=7n**BigInt(L-j)*3n**BigInt(j);
  expectationNumerator+=mass*g*(2n*offset+g+1n);
  total+=mass*g;
  offset+=g;
  if(j<L)g=g*(n-BigInt(j))/BigInt(j+1);
 }
 assert.equal(total,den);
 const K=den/(2n*7n**BigInt(L));
 assert.ok(2n*expectationNumerator>=den*K);popChecks++;
}
console.log(JSON.stringify({br,curv,inequalities,checks,scales,popChecks,avoided}));
