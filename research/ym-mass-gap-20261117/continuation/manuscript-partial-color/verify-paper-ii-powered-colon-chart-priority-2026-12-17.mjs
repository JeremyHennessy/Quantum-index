
import assert from "node:assert/strict";
function C(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
let monomials=0, chars=0, witnesses=0;
for(let p=1;p<=45;p++)for(let k=0;k<=2*p+4;k++){
 let kept=0;
 for(let i=0;i<=k;i++)if(i<p&&k-i<p){assert(C(k,i)>0n);kept++;monomials++;}
 assert.equal(kept>0,k<2*p-1);
}
for(let r=0;r<=15;r++)for(let h=0;h<=22;h++)for(let l=0;l<=22;l++){
 const counts=new Map();
 for(let i=0;i<=r;i++)for(let j=0;j<=r;j++)for(let k=0;k<=h;k++){
   const s=2*r+h+l-2*(i+j+k);
   for(const w of [0,2]){const a=(s-w)/2;if(Number.isInteger(a)&&a>=0&&a<=l)counts.set(w,(counts.get(w)??0)+1);}
 }
 const v=(h+l)%2?0:Math.max(0,1+Math.floor((Math.min(2*r,h+l)-Math.abs(h-l))/2));
 assert.equal((counts.get(0)??0)-(counts.get(2)??0),v);chars++;
}
const e=[1n,0n],a=[0n,1n],b=[1n,1n]; const br=(x,y)=>x[0]*y[1]-x[1]*y[0];
for(let p=1n;p<=30n;p++)for(let u=1n;u<=12n;u++){
 const X=e,Y=e,c=e,d=e;
 assert([br(X,c),br(Y,c),br(X,d),br(Y,d)].every(x=>x===0n));
 const F=br(X,a)**p*br(Y,a)**p*br(d,a)**(2n*p-1n)*br(b,a)**(u-1n);
 assert.equal(F,1n);assert.equal(br(b,d)*F,-1n);witnesses++;
}
console.log(JSON.stringify({monomials,chars,witnesses}));
