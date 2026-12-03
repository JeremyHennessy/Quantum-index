import assert from 'node:assert/strict';
const lfact=n=>{let s=0;while(n>1)s+=Math.log(n--);return s;};
const lI=(m,b)=>{let t=1,s=1;for(let k=1;k<4096;k++){t*=b*b/(4*k*(m+k));s+=t;if(t<s*1e-16)break;}return m*Math.log(b/2)-lfact(m)+Math.log(s);};
const quad=(n,b)=>{let s=0;for(let j=0;j<4096;j++){const t=Math.PI*(j+.5)/4096;s+=Math.exp(b*(Math.cos(t)-1))*Math.sin((n+1)*t)*Math.sin(t);}return s/(n+1);};
let c=0;
for(const b of [1,2,3.5,7,11,19])for(let n=0;n<=12;n++){
 const f=Math.exp(lI(n+1,b)-lI(1,b));
 assert.ok(Math.abs(f-quad(n,b)/quad(0,b))<2e-11);c++;
 assert.ok(lI(n+1,b)-lI(1,b)>= (n+1)*Math.log(b/2)-lfact(n+1)-b-1e-11);c++;
}
for(const b of [1,2,4,8,16,32]){
 const eps=.01/b;let last=Infinity;
 for(const n of [65536,131072,262144,524288]){
  const x=-eps*n*(n+2)/2+(lI(1,b)-lI(n+1,b));
  assert.ok(x<last);c++;last=x;
 }
 assert.ok(last<-100);c++;
}
console.log(c+" Haar character, Bessel floor, and high-degree envelope checks passed");
