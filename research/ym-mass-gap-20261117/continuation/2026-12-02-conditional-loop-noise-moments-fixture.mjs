// Check conditional attenuation and second moments with a discrete conjugation design.
const I=[1,0,0,0], inv=q=>[q[0],-q[1],-q[2],-q[3]];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const unit=q=>q.map(v=>v/Math.hypot(...q));
const noise=angle=>{const r=[];for(let i=1;i<=3;i++)for(const s of [-1,1]){
  const v=[Math.cos(angle),0,0,0];v[i]=s*Math.sin(angle);r.push(v);}return r;};
const W=[I,...noise(.2),...noise(.7)], clip=W.map((q,i)=>i>6?I:q);
let checks=0,max=0;
for(const dist of [W,clip])for(let n=2;n<=4;n++)for(let seed=1;seed<=6;seed++){
 const Q=Array.from({length:n},(_,j)=>unit([1,Math.sin(seed+j),Math.cos(2*seed-j),Math.sin(2*j-seed)]));
 const signs=Q.map((_,j)=>(j+seed)%3===0?-1:1);
 const pred=Q.map((q,j)=>signs[j]<0?inv(q):q).reduce(mul,I)[0];
 const r=dist.reduce((s,q)=>s+q[0],0)/dist.length;
 const ra=dist.reduce((s,q)=>s+(4*q[0]*q[0]-1)/3,0)/dist.length;
 let one=0,two=0,count=0;
 function test(j,p){
  if(j===n){one+=p[0];two+=p[0]*p[0];count++;return;}
  for(const w of dist){const x=mul(w,Q[j]);test(j+1,mul(p,signs[j]<0?inv(x):x));}
 }
 test(0,I);
 const err=Math.max(Math.abs(one/count-r**n*pred),
                    Math.abs(two/count-(1+ra**n*(4*pred*pred-1))/4));
 if(err>4e-13)throw Error("moment mismatch: "+err);
 max=Math.max(max,err);checks+=2;
}
console.log(checks+" conditional loop moment checks; max residual "+max+".");
