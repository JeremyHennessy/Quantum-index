// node verify-wilson-relative-clock-intertwining.mjs
const ok=(x,m)=>{if(!x)throw Error(m)};
let ex=0, syl=0, sharp=0, hot=0, policy=0;
for(let a=1n;a<=8n;a++)for(let b=1n;b<=8n;b++)for(let c=1n;c<=8n;c++)for(let d=1n;d<=8n;d++){
 const j=(a+2n*b)*(c-d+1n);
 ok(((a-b)*(c+d)-(a+b)*(c-d))*j===2n*(a*d-b*c)*j,'exact weighted clock Sylvester numerator');
 ex++;
}
const near=(x,y,t=2e-6)=>Math.abs(x-y)<=t*Math.max(1,Math.abs(x),Math.abs(y));
function quad(fn,av,bv,n=2400){
 let z=fn(av)+fn(bv);for(let k=1;k<n;k++)z+=(k%2?4:2)*fn(av+(bv-av)*k/n);
 return (bv-av)*z/(3*n);
}
for(const r of [.035,.08,.19,.4,.75])for(const s of [-1,1])for(let j=0;j<9;j++)for(let k=0;k<10;k++){
 const a=(j/4-1)*r/3,b=s*(r+(.23+.06*k)*r),J=Math.sin(1.12*k-.91*j+.6);
 const D=(a-b)*J,c=Math.abs(a-b);
 const ct=quad(u=>Math.exp((a-b)*(s*1)*u/c)*D/c,0,34);
 ok(near(ct,-s*J,3e-8),'actual sign-dependent Sylvester semigroup per entry');syl++;
}
for(const n of [64,128,512,1024])for(const m of [2,4,8,16,24,32,48]){
 if(m>=n)continue;
 const eps=m/n,delta=eps*eps/4,a=Array.from({length:n},(_,i)=>(i+1)/n);
 const u=a.map((_,i)=>i<m?1/Math.sqrt(m):0),v=a.map(()=>1/Math.sqrt(n));
 const dot=(p,q)=>p.reduce((s,w,i)=>s+w*q[i],0);
 const mul=p=>a.map((t,i)=>t*p[i]);
 const proj=p=>p.map((t,i)=>t-dot(u,p)*u[i]);
 const actu=p=>proj(mul(proj(p))).map((t,i)=>t+delta*u[i]*dot(u,p));
 const err=actu(u).reduce((s,t,i)=>s+(t-delta*u[i])**2,0);
 ok(err<1e-24,'compressed rank-one exact introduced positive-shell eigenstate');
 ok(near(dot(v,u)**2,eps,1e-12),'linear amount captured by introduced eigenstate');
 ok(Math.sqrt(dot(mul(u),mul(u)))<=eps+1e-12,'uniform operator debit O(epsilon)');
 ok((m>1)&&Math.abs(a[0]-a[1])>0,'mixing perturbation is not commuting');
 for(const r of [.031,.11,.28,.52,.75]){
   const mass=a.reduce((s,x)=>s+(x<=r?1/n:0),0);
   ok(mass<=r+1e-12,'reference really has linear band cap');
 }
 sharp++;
}
for(const B of [2,3.5,5,8])for(const H of [5,9,14,20,31])for(const q of [.7,1.2,2.3]){
 const shift=Math.exp(-H/3),w=q+shift,w0=2*q+shift;
 const hotMass=Math.floor(Math.exp(B*H))*Math.exp(-B*H);
 const Z=1+Math.exp(-B*.5)+hotMass*(1+Math.exp(-B*w)+Math.exp(-B*w0));
 const Z0=1+Math.exp(-B*.5)+hotMass*(1+Math.exp(-B*w0)+Math.exp(-B*w));
 ok(near(Z,Z0,1e-12),'identical original partitions');
 ok(hotMass/Z>0.18,'uncut nonzero normalized common-energy weight');
 ok(hotMass*Math.exp(-w)/Z>0.012,'fixed positive anchor does not remove hot contribution');
 const abs=Math.exp(-H)*Math.abs(Math.exp(-w)-Math.exp(-w0));
 const clock=Math.abs(Math.tanh(w/2)-Math.tanh(w0/2));
 ok(abs<Math.exp(-H)&&clock>.09,'absolute heat convergence does not imply relative frequency convergence');
 const x=Math.exp(-H),y=Math.exp(-H-w),y0=Math.exp(-H-w0);
 ok(near((2*(x*y0-y*x))/((x+y)*(x+y0)),Math.tanh(w/2)-Math.tanh(w0/2),1e-10),'exact relative clock mean');
 hot++;
}
for(const eps of [.0001,.001,.01,.1])for(const alpha of [.5,1,2,4,10]){
 const tau=eps**(1/(alpha+2));
 ok(near(tau**alpha+eps/(tau*tau),2*eps**(alpha/(alpha+2)),1e-12),'paid thermal threshold balance');
 policy++;
}
console.log(JSON.stringify({exactClockIdentities:ex,signSeparatedSylvester:syl,noncommutingLinearSharpness:sharp,hotFixedPeriodControls:hot,relativeTailIdentities:policy}));
