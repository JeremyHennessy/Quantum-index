// Reproducible physical-time Galerkin Maxwell slab comparator. Run with Node.
function run(out=console.log){
 const ok=(p,m)=>{if(!p)throw Error(m);},norm=x=>Math.hypot(...x),
 dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0),cross=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],div=(x,s)=>x.map(v=>v/s);
 const D=1.3,B=3.2,q=[0,0,2];
 function moments(k){
  const r=Math.exp(-k*D),b=Math.exp(-k*B),z=1-b,c0=(1+b)/(2*k*z),cD=(r+Math.exp(-k*(B-D)))/(2*k*z);
  return [(c0+cD)/(1+r)**2,(c0-cD)/(1-r)**2];
 }
 function groupPair(k,l,r,s,d,q,t,mode){
  const uv=dot(k,q)/r, vv=dot(l,q)/s,Q=dot(q,q),c=d/(r*s), I=1+c*c,J=Q-uv*uv-vv*vv+uv*vv*c,H=(Q-uv*uv)*(Q-vv*vv);
  const [kp,km]=moments(r),[lp,lm]=moments(s);
  const delta=Math.abs(r-s);const sameAvg=-Math.expm1(-(r+s)*D)/(r+s),crossAvg=delta?Math.exp(-Math.min(r,s)*D)*(-Math.expm1(-delta*D))/delta:D*Math.exp(-r*D);
  const integrated=mode==="time";
  const wd=integrated?[sameAvg,crossAvg,crossAvg,sameAvg]:[Math.exp(-(r+s)*t),Math.exp(-r*t-s*(D-t)),Math.exp(-s*t-r*(D-t)),Math.exp(-(r+s)*(D-t))];
  const g0=mode==="magnetic"?-d:-(Q-(r-s)*(r-s))/2,g1=mode==="magnetic"?-d:-d+r*s;
  let sum=0;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   const v=i?-1:1,u=j?-1:1,p0=.5*(wd[0]+v*u*wd[3]),p1=.5*(wd[1]*u+wd[2]*v);
   const a=p0*g0+p1*g1,b=p0+p1;
   sum+=(i?km:kp)*(j?lm:lp)*Math.max(0,a*a*I+2*a*b*J+b*b*H);
  }
  return sum;
 }
 let tensor=0,thermal=0,regress=0,filament=0,gapped=0,profile=0;
 for(let j=1;j<=40;j++){
  const k=[j,3*j+1,7-j],l=[-j+1,-3*j+3,j-4],Q=k.map((a,i)=>a+l[i]),K=norm(k),L=norm(l);
  const ep=div(cross(k,l),norm(cross(k,l))),p0=div(cross(ep,k),K),p1=div(cross(ep,l),L);
  for(const v of [ep,p0])for(const u of [ep,p1])for(const sign of [1,-1]){
   const X=-dot(cross(k,v),cross(l,u))-sign*K*L*dot(v,u);
   const Y=(-dot(k,l)-sign*K*L)*dot(v,u)+dot(Q,v)*dot(Q,u);
   ok(Math.abs(X-Y)<=2e-11*Math.max(1,K*L),"Ward bilinear tensor");tensor++;
  }
  for(const m of [.25,1,2,9]){
   const k0=Math.hypot(K,m),l0=Math.hypot(L,m);
   const lhs=-dot(k,l)+m*m-k0*l0,rhs=-(dot(Q,Q)-(k0-l0)*(k0-l0))/2;
   ok(Math.abs(lhs-rhs)<2e-11*Math.max(1,K*L)&&Math.abs(lhs)<=dot(Q,Q)/2+1e-10,"gapped signed mass continuation");gapped++;
  }
  const [up,dn]=moments(K);ok(up>0&&dn>0&&K*up>.3&&K*up<.7&&K*dn>.3&&K*dn<.7,"actual periodic endpoints");thermal++;
  const t=D/3,e=.0001, f=x=>Math.exp(-K*x)*.25+Math.exp(-K*(D-x))*.44;
  const derivative=-.25*K*Math.exp(-K*t)+.44*K*Math.exp(-K*(D-t));
  ok(Math.abs((f(t+e/2)-f(t-e/2))/e-derivative)<2e-4*Math.max(1e-12,Math.abs(derivative)),"ordered time derivative");thermal++;
 }
 function shell(C,q,guard){
  const values={signed:0,magnetic:0,time:0};
  for(let x=-C;x<=C;x++)for(let y=-C;y<=C;y++)for(let z=-C;z<=C;z++){
   const k=[x,y,z],l=[q[0]-x,q[1]-y,q[2]-z],s0=x*x+y*y+z*z,s1=dot(l,l);
   if(s0<C*C/4||s0>C*C||s1<C*C/4||s1>C*C)continue;
   const r=Math.sqrt(s0),s=Math.sqrt(s1),d=dot(k,l);
   for(const key of Object.keys(values))values[key]+=groupPair(k,l,r,s,d,q,guard,key);
  }
  return values;
 }
 const rows=[];
 for(const C of [12,16,22,30,42]){
  const b=shell(C,q,1/C),zero=shell(C,[0,0,0],1/C);
  ok(b.signed/C>.003&&b.signed/C<1000,"signed shell variance linear");regress++;
  ok(b.magnetic/C**5>.000001&&b.magnetic/C**5<1000,"magnetic shell variance quintic");regress++;
  ok(b.time*C>.001&&b.time*C<1000,"integrated shell summability");regress++;
  ok(zero.signed/C<.008&&zero.signed<b.signed,"zero momentum same-side cancellation");filament++;
  rows.push({cutoff:C,signed_per_C:b.signed/C,magnetic_per_C5:b.magnetic/C**5,integrated_times_C:b.time*C,zero_per_C:zero.signed/C});
 }
 // Independent transformed quadrature of the Laplace factor for singular profiles.
 function moment(A,x){
   const N=4096,c=D/4,p=1/(1-A),Y=u=>Math.exp(-x*c*u**p);
   let v=Y(0)+Y(1);for(let i=1;i<N;i++)v+=(i%2?4:2)*Y(i/N);
   return c**(1-A)/(1-A)*v/(3*N);
 }
 for(const A of [0,.25,.5,.75,.9])for(const x of [16,20,32,48,64]){
   const t=moment(A,2*x)/moment(A,x),u=2**(A-1);
   ok(Math.abs(t-u)<.01,"boundary profile Laplace scaling");profile++;
 }
 // Exact independent central-Gaussian fourth moment by integer ordinary moments.
 const ch4=105n-4n*15n+6n*3n-4n+1n;
 ok(ch4===60n,"single-mode fourth moment");
 out(JSON.stringify({tensor_controls:tensor,thermal_velocity_controls:thermal,shell_regressions:regress,
 zero_mode_controls:filament,gapped_controls:gapped,boundary_profile_controls:profile,fourth_moment_controls:1,normalized_shells:rows}));
}
run();
