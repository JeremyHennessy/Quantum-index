const need=(q,m)=>{if(!q)throw Error(m)};
function calc(h,a,g,f,alpha) {
 const c=Math.PI*Math.sqrt(g), eps=j=>2*Math.asinh(Math.sqrt(g)*Math.sin(Math.PI*j/(2*h))), N=Math.round(alpha*h*Math.log(h));
 const b1=Math.exp(-N*eps(1)), w1=2*h*Math.sin(Math.PI*Math.round(a*h)/h)**2*Math.tanh(eps(1)/2);
 const i=Math.round(a*h), t=Math.round(f*h), ts=[t,2*t], G=[0,0], modes=[];
 for(let j=1;j<h;j++){
  const e=eps(j),w=2*h*Math.sin(Math.PI*j*i/h)**2*Math.tanh(e/2),b=Math.exp(-N*e);
  for(let z=0;z<2;z++)G[z]+=w*Math.exp(-ts[z]*e);
  if(b/b1>1e-25)modes.push([e,w,b]);
 }
 let Z=0,S=[0,0];
 for(let l=0;l<96;l++){
  const th=(l+.5)*Math.PI/96, co=Math.cos(th),si=Math.sin(th), haar=(1-co)/2;
  let logW=0,tr1=[0,0],tr2=[0,0],D=[[0,0,0],[0,0,0]];
  for(const [e,w,b] of modes){
   const den=1-2*b*co+b*b,re=(b*co-b*b)/den, im=b*si/den;
   logW+=Math.log1p(-2*b*(1-co)/den);
   for(let z=0;z<2;z++){
    const p=Math.exp(ts[z]*e),n=1/p,k=(p+n)*w;
    tr1[z]+=k*(b/b1)*(1+2*co);
    tr2[z]+=k*(b/b1)**2*(1/(1-b)+2*(2*co*co-1-b*co)/den);
    D[z][0]+=k*(b/b1)/(1-b);D[z][1]+=k*re/b1;D[z][2]+=w*(n-p)*im/b1;
   }
  }
  const W=Math.exp(logW);Z+=haar*W;
  for(let z=0;z<2;z++){
   const [p,r,u]=D[z];
   S[z]+=haar*(G[z]*(W*tr2[z]+Math.expm1(logW)/b1*tr1[z])+W*(p*p+2*(r*r+u*u))/2);
  }
 }
 const C=ts.map((t,z)=>4*w1*G[z]*Math.cosh(t*eps(1))+w1*w1*(1+3*Math.cosh(2*t*eps(1))));
 return [(S[0]-S[1])/Z,C[0]-C[1],b1*b1*h];
}
let n=0;
for(const a of [.27,.5,.72])for(const g of [2,4,8])for(const m of [.7,1,1.5]){
 const alpha=m/(2*Math.PI*Math.sqrt(g)),[actual,pred,power]=calc(16384,a,g,.018,alpha);
 need(actual>0&&pred>0&&Math.abs(actual/pred-1)<.19,"second thermal weight coefficient");n++;
 need(Math.abs(Math.log(power)/Math.log(16384)-(1-m))<.002,"inverse fifth scale");n++;
}
console.log(n+" diagnostics passed.");