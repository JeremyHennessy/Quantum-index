import {strict as assert} from 'node:assert';
let checks=0;
const ck=x=>{assert.ok(x);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);const d=gcd(a,b);return [a/d,b/d];};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const lte=(a,b)=>a[0]*b[1]<=b[0]*a[1];
const heatTail=Q(65n*64n**2n-63n**3n,63n**3n);
const qMiss=mul(Q(2,3),add(mul(Q(4),heatTail),Q(1,4)));
ck(lte(qMiss,Q(1,2))&&!eq(qMiss,Q(1,2)));
let seed=164n;
const rnd=n=>{seed=seed*48271n%2147483647n;return Number(seed%BigInt(n));};
const seq=(n,d)=>Array.from({length:d**n},(_,k)=>Array.from({length:n},(_,i)=>Math.floor(k/d**i)%d));
const expect=[7n,5n,2n], E=[0,1,2], cm=[[0n,0n,0n],[0n,0n,11n],[0n,11n,0n]];
for(let n=1;n<=6;n++)for(let q=0;q<32;q++){
 let Z=0n,F=0n,Da=0n,qIso=0n;
 const sectors=Array.from({length:1+rnd(9)},()=>({free:Array.from({length:n},(_,i)=>i).filter(()=>rnd(4)===0).slice(0,4),rest:[BigInt(1+rnd(8)),BigInt(1+rnd(8))]}));
 for(const {free,rest} of sectors){
  const ss=seq(free.length,3), wt=x=>x.reduce((a,i)=>a*expect[i],1n), sr=rest[0]+rest[1];
  const Zs=ss.reduce((a,x)=>a+sr*wt(x),0n);Z+=Zs;qIso+=BigInt(free.length)*Zs;
  for(const a of ss)for(const b of ss){
   let ab=0n;for(let j=0;j<free.length;j++)if(a.every((x,i)=>i===j||x===b[i]))ab+=cm[a[j]][b[j]];
   if(!ab)continue;
   const diff=a.map((x,i)=>i).filter(i=>a[i]!==b[i]);ck(diff.length===1);
   if(E[a[diff[0]]] >= E[b[diff[0]]])continue;
   F+=sr*wt(a)*ab*ab;Da+=sr*(wt(a)-wt(b))*ab*ab;
  }
 }
 const localZ=expect.reduce((a,b)=>a+b,0n), p=Q(qIso,Z*BigInt(n));
 ck(eq(Q(F,Z*BigInt(n)),mul(p,Q(5n*121n,localZ))));
 ck(eq(Q(Da,Z*BigInt(n)),mul(p,Q(3n*121n,localZ))));
 ck(lte(p,Q(1)));
}
const d=Q(106489,2356200), dissipative=mul(Q(25,32),mul(d,d));
ck(eq(dissipative,Q(11339907121n,7106148403200n)));
for(const c of [Q(0),Q(1,192),Q(1,96),Q(1,48),Q(1,2)]){
 const exponent=add(mul(Q(96),c),Q(-1));ck(lte(c,Q(1,96))===lte(exponent,Q(0)));ck(eq(c,Q(1,96))===eq(exponent,Q(0)));
}
console.log(JSON.stringify({checks,joinFreeProbabilityLower:'>1/2 for B>=4 and |g|<=1/32',dissipativeCoefficient:dissipative.join('/')}));
