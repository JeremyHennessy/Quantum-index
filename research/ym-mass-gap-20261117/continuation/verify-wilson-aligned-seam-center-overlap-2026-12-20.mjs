import assert from 'node:assert/strict';
let checks=0;
const check=(b)=>{assert.ok(b);checks++};
const val=(x,j)=>((x>>j)&1)?-1:1;
for(let n=1;n<=3;n++){
 const N=1<<(4*n), group=1<<n, P=[], W=[], A=[], SS=[];
 for(let x=0;x<N;x++){
  let s=x, p=1, w=1, a=true;
  for(let i=0;i<n;i++){
   const j=4*i,u=val(x,j),v=val(x,j+1),b=val(x,j+2),d=val(x,j+3);
   if(u!==v)s^=3<<j;
   if(u*b===1)p*=3;
   if(v*d===1)p*=5;
   if(b*d===u*v)w*=2;
   a=a&&(u*b===1);
  }
  P.push(p);W.push(w);A.push(a);SS.push(s);
 }
 let tot=0,bad=0,ovs=0,qgood=0,one=0,mean=[0,0,0];
 for(let x=0;x<N;x++){
  const s=SS[x];
  check(SS[s]===x&&W[s]===W[x]);
  let hit=0;
  for(let c=0;c<group;c++){
   let t=x;
   for(let i=0;i<n;i++)if(c&(1<<i)) t^=5<<(4*i);
   check(P[t]===P[x] && W[t]===W[x] && A[t]===A[x]);
   hit+= Number(A[SS[t]]);
  }
  check(hit===1);
  for(let i=0;i<n;i++) mean[i]+=P[x]*(val(s,4*i)*val(s,4*i+2)+val(s,4*i+1)*val(s,4*i+3));
  tot+=P[x]*W[x]; bad+=!A[x]?P[x]*W[x]:0;
  ovs+=Math.min(P[x],P[s])*W[x]; qgood+=A[x]?P[s]:0;one+=P[x];
 }
 check(group*qgood===one);
 check(group*ovs<=tot+group*bad);
 check(mean.slice(0,n).every(e=>e===0));
}
// Scalar part of ordered SU(2) products on signed quaternion units.
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const units=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>i%4===j?(i<4?1:-1):0));
const neg=q=>q.map(x=>-x);
for(const u of units)for(const v of units)for(const b of units)for(const d of units){
 const xp=mul(v,b)[0], yp=mul(u,d)[0];
 check(mul(v,neg(b))[0]===-xp && mul(neg(u),d)[0]===-yp);
 check(mul(neg(u),neg(b))[0]===mul(u,b)[0]);
}
console.log(checks+' exact center-switch assertions');
