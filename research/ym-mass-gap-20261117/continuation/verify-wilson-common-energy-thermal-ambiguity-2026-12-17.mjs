import assert from 'node:assert/strict';
const product=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const deriv=a=>a.slice(1).map((x,i)=>x*BigInt(i+1));
const homog=(a,p,q)=>a.reduce((v,x,i)=>v+x*p**BigInt(i)*q**BigInt(a.length-1-i),0n);
let checks=0;
for(let size=1;size<=18;size++){
 const roots=Array.from({length:size},(_,j)=>[BigInt(j+1),BigInt(2*j+5),1+j%3]);
 let c=[1n];for(const [p,q,r] of roots)for(let k=0;k<r;k++)c=product(c,[-p,q]);
 const pos=c.map(x=>x>0n?x:0n),neg=c.map(x=>x<0n?-x:0n);
 assert((pos[0]===0n)!==(neg[0]===0n));checks++;
 for(const [p,q,r] of roots){
  let a=pos,b=neg;for(let k=0;k<r;k++){assert.equal(homog(a,p,q),homog(b,p,q));checks++;a=deriv(a);b=deriv(b);}
 }
}
const T=(n,x)=>{if(n===0)return 1;let a=1,b=x;for(let i=1;i<n;i++){[a,b]=[b,2*x*b-a];}return b;};
const close=(a,b,e=1e-10)=>assert(Math.abs(a-b)<=e*Math.max(1,Math.abs(a),Math.abs(b)));
for(const b of [.25,.5,.7,.85,.95])for(let n=1;n<40;n++){
 const Q=x=>T(n,2*x/b-1)/T(n,2/b-1),lim=1/T(n,2/b-1);
 close(Q(1),1);checks++;
 for(let j=0;j<=120;j++){const x=b*j/120;assert(Math.abs(Q(x))<=lim*(1+1e-11));checks++;}
 assert(lim**2<=4*Math.exp(-2*n*Math.acosh(2/b-1))*(1+1e-10));checks++;
}
for(const g of [.001,.0001,.00001])for(const d of [.15,1,2.4])for(const c of [.015,1/24,.11]){
 const B=c*Math.log(1/g),w=g*d;
 const ratio=w**6*(B*w/2)/Math.sinh(B*w/2);
 assert(Math.abs(ratio/w**6-1)<1e-6);checks++;
}
console.log(JSON.stringify({checks}));
