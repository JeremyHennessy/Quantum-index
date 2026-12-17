import assert from 'node:assert/strict';
let checks=0;
function eq(a,b){assert.equal(a,b);checks++;}
function ok(x){assert.ok(x);checks++;}
const num=r=>r===0?0n:BigInt((2*r+1)**3-(2*r-1)**3);
for(let r=1;r<=120;r++){
 let weighted=0n,zeroTotal=0n;
 for(let p=1;p<=r;p++){
  zeroTotal+=num(p)*BigInt(p*p);
  for(let q=1;q<=r-p;q++)weighted+=num(p)*num(q)*BigInt(p*q);
 }
 // Independent count: each shell has 24 r²+2 lattice sites,
 // so the rest cumulative sum is a finite sum of fourth and second powers.
 let cnt=0n;
 for(let p=1;p<=r;p++){
  eq(num(p),24n*BigInt(p*p)+2n);
  cnt+=24n*BigInt(p)**4n+2n*BigInt(p*p);
 }
 eq(zeroTotal,cnt);
 if(r>=8){let n=BigInt(r);
  ok(weighted*1000000n>=n**8n);ok(weighted<=1000n*n**8n);
  ok(zeroTotal>=n**5n);ok(zeroTotal<=100n*n**5n);
 }
}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),u=[];
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)if(i||j||k)u.push([BigInt(i),BigInt(j),BigInt(k)]);
for(const p of u)for(const q of u){
 const d=dot(p,p)*dot(q,q),n=d+dot(p,q)**2n;
 ok(d<=n&&n<=2n*d);
}
// Exact positive Gram versus signed spatial entries.
for(let i=1;i<=200;i++){const v=[BigInt(i),-BigInt(i+1),BigInt(i+2)];const V=dot(v,v);for(const a of v)for(const b of v)ok(a*b<=V&&a*b>=-V);}
console.log(checks+' checks');