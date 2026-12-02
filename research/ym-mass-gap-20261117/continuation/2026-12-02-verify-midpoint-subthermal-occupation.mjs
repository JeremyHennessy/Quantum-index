import assert from 'node:assert/strict';
let seed=589,k=0;
const ok=x=>{assert.ok(x);k++};
const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2**32-.5};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mul=(a,b)=>[a[0]*b[0]-dot(a.slice(1),b.slice(1)),...cross(a.slice(1),b.slice(1)).map((x,j)=>x+a[0]*b[j+1]+b[0]*a[j+1])];
const inv=q=>[q[0],...q.slice(1).map(x=>-x)];
const Q=()=>{const q=Array.from({length:4},rand),r=Math.hypot(...q);return q.map(x=>x/r)};
const I=[1,0,0,0];
for(let i=0;i<2000;i++){
 const u=Array.from({length:4},Q),w=Array.from({length:4},Q);
 const p=x=>[x[0],x[1],inv(x[2]),inv(x[3])].reduce(mul,I);
 const local=u.reduce((s,q,j)=>s+1-mul(inv(w[j]),q)[0],0);
 ok(1-p(w)[0]<=5*(1-p(u)[0]+local)+1e-12);
}
for(const beta of [1,3,10,25])for(const theta of [.08,.2,.4]){
 // Finite two-point positive root for the normalized full convolution.
 const t=Math.sqrt(Math.tanh(beta)),p=[(1+t)/2,(1-t)/2];
 const c=[p[0]**2+p[1]**2,2*p[0]*p[1]],delta=theta*.07;
 const sup=Math.max(...p),moment=p[0]+p[1]*Math.exp(2*beta*delta/theta);
 for(const v of [0,1]){
  const sum=p[0]*p[v]+p[1]*p[1-v]*Math.exp(2*beta*delta);
  ok(sum<=c[v]**(1-theta)*(sup*moment)**theta+1e-12);
 }
}
for(let m=1;m<=10;m++)for(let mask=0;mask<2**m;mask++){
 let count=0;for(let j=0;j<m;j++)if(mask&(1<<j))count++;
 for(let j=1;j<=m;j++){
  let c=0;for(let u=0;u<=count;u++)if(u===j)c=1;
  ok(Number(count>=j)>=c);
 }
}
console.log(k+' midpoint price, half-bridge and projection checks passed');
