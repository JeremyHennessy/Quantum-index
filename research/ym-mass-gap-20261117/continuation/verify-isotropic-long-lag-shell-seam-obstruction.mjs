
const must=(q,m)=>{if(!q) throw Error(m);};
function response(h,a,g,T,f,finite) {
 const c=Math.PI*Math.sqrt(g), N=Math.round(T*h), i=Math.round(a*h), times=finite?[0,Math.round(f*h)/h,Math.round(2*f*h)/h]:[0,f,2*f];
 let A=[0,0], modes=[];
 for(let j=1;j<(finite?h:Math.ceil(36/(c*f)));j++){
  const E=finite?2*h*Math.asinh(Math.sqrt(g)*Math.sin(Math.PI*j/(2*h))):c*j;
  const w=finite?2*h*Math.sin(Math.PI*j*i/h)**2*Math.tanh(E/(2*h)):c*j*Math.sin(Math.PI*j*a)**2;
  const b=Math.exp(-(finite?N/h:T)*E);
  for(let k=0;k<2;k++) A[k]+=w*Math.exp(-times[k+1]*E);
  if(b>1e-44)modes.push([E,w,b]);
 }
 let Z=0,D=0,B=[0,0];
 for(let k=0;k<128;k++){
  const th=(k+.5)*Math.PI/128, co=Math.cos(th), si=Math.sin(th);
  let m=(1-co)/2,tr=0, d=[[0,0,0],[0,0,0]];
  for(const [E,v,b] of modes){
    const den=1-2*b*co+b*b,re=(b*co-b*b)/den,im=b*si/den;
    m*=(1-b)**2/den;tr+=2*v*(b/(1-b)+2*re);
    for(let j=0;j<2;j++){
      const p=Math.exp(times[j+1]*E),n=1/p;
      d[j][0]+=v*(p+n)*b/(1-b);d[j][1]+=v*(p+n)*re;d[j][2]+=v*(n-p)*im;
    }
  }
  Z+=m;D+=m*tr;
  for(let j=0;j<2;j++){const [p,r,u]=d[j];B[j]+=m*(A[j]*(p+2*r)+(p*p+2*(r*r+u*u))/2);}
 }
 return {diff:(B[0]-B[1])/Z,D:D/Z,k:3/(8*c)};
}
let tests=0;
for(let a of [.27,.5,.71])for(let g of [2,4,8])for(let T of [.4,.9,1.5]){
 const f=.00625,R=response(1,a,g,T,f,false),S=response(1,a,g,T,f/2,false);
 must(R.D>0&&R.diff>0&&S.diff>0,"positive plateau-free correction");tests++;
 const err=(w,x)=>Math.abs(w.diff*x*x/(w.D*w.k)-1);
 must(err(S,f/2)<.015&&err(R,f)<.05,"small-lag coefficient");tests++;
 const v=1/32,L=response(1,a,g,T,v,false),F=response(768,a,g,T,v,true);
 must(Math.abs(F.diff/L.diff-1)<.05,"grid vs continuum fixed-f scaling");tests++;
}
for(let q of [1,1.1,1.5,2])for(let R of [4,6,8]){
 const K=Math.exp(-q)-Math.exp(-2*q)+Math.exp(-(R-1)*q)-Math.exp(-(R-2)*q);
 must(K>0&&Math.abs(K-(Math.exp(-q)-Math.exp(-2*q))*(-Math.expm1(-(R-3)*q)))<1e-13,"positive long-lag kernel");tests++;
}
console.log(tests+" diagnostics passed.");
