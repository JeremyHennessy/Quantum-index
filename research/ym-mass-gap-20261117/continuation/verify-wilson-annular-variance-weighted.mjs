import assert from "node:assert/strict";
function I(n,k) {
 let a=1;for(let j=1;j<=n;j++)a*=k/(2*j);
 let s=a;for(let m=1;m<=44;m++){a*=k*k/(4*m*(m+n));s+=a;}return s;
}
const K=1.7, L=10;
const r=Array.from({length:L+1},(_,n)=>I(n+1,K)/I(1,K));
function chars(x){const a=[1,x];for(let j=2;j<=L;j++)a.push(x*a[j-1]-a[j-2]);return a}
function logD(a,b,N){let z=0;for(let n=L;n>=1;n--)z+=r[n]**N*a[n]*b[n];return Math.log1p(z)}
const gamma=.04;
let distributions=0, asym=0, rectangles=0;
const betaMeasure=(B,n=210)=>Array.from({length:n},(_,i)=>{
 const s=(i+.5)*Math.min(4*B,78)/n,t=s/B;return [s,chars(2-t),Math.sqrt(s*(4-t))*.5*Math.min(4*B,78)/n];
});
const two=chars(2);
for(const B of [16,64,256,1024])for(const F of [8,13,18]){
 const w=r[1]**F,J=Math.floor(gamma*B/w),W=J*w;
 const nodes=betaMeasure(B);
 for(const x of [-2,-1,0,1,2]) {
   const c=chars(x), constant=J*logD(two,c,F);
   let z=0,s=0,s2=0;
   for(const [v,a,h] of nodes){const m=h*Math.exp(-v/2+J*logD(a,c,F)-constant);z+=m;s+=m*v;s2+=m*v*v;}
   const variance=s2/z-(s/z)**2;
   assert.ok(variance>=2&&variance<=16);distributions++;
 }
 const axes=nodes.map(([v,a,h])=>h*Math.exp(-v/2+J*(logD(a,two,F)-logD(two,two,F))));
 const round=(a,b)=>J*(logD(a,b,F)-logD(a,two,F)-logD(two,b,F)+logD(two,two,F));
 for(const x of [.3,1.1,1.78,1.95])for(const y of [.25,.91,1.54,1.93]){
  const d=round(chars(x),chars(y))/(W*(2-x)*(2-y));
  assert.ok(d>.97&&d<1.03);rectangles++;
 }
 let z=0,m=0,cross=0,sq=0;
 for(let i=0;i<nodes.length;i++) for(let j=0;j<nodes.length;j++){
  const [u,x]=nodes[i],[v,y]=nodes[j],p=axes[i]*axes[j]*Math.exp(round(x,y));
  z+=p;m+=p*u;cross+=p*u*v;sq+=p*u*u;
 }
 const v=sq/z-(m/z)**2,cov=cross/z-(m/z)**2;
 const scaled=cov*B*B/(W*v*v);
 assert.ok(scaled>=.93&&scaled<=1.08);
 asym++;
}
console.log({distributions,rectangles,asym});
