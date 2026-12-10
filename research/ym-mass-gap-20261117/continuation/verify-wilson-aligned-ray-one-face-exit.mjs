// Node >=18. Exact one-face selection and independent 3-state Schur-scale controls.
function req(b,m){if(!b)throw Error(m);}
let exits=0,other=0;const deltas=new Map();
for(let mask=0;mask<16;mask++){
 const a=Array.from({length:4},(_,i)=>(mask>>i)&1).reduce((x,y)=>x+y,0);
 for(let out=0;out<16;out++)if((out&mask)===out){
   const js=Array.from({length:4},(_,i)=>(mask>>i)&1?((out>>i)&1?2:0):1);
   const b=js.filter(x=>x===2).length,raw=js.reduce((x,j)=>x+j*(j+2),0)-3*a;
   req(raw===12-6*a+8*b,"face Casimir formula");
   if(raw===0)req(a===2&&b===0,"only the in-cluster zero-cost toggle");
   else {deltas.set(raw,1+(deltas.get(raw)??0));other++;}
   exits++;
 }
}
let scales=0;
for(const beta of [4,8,12,25,70,160,450,1000]){
 for(const [c,g,D] of [[.25,.5,3],[1,2,.7],[-.35,-.7,5],[2,.1,0]]){
  // Use quantities relative to k. The off-band detuning is 2/beta;
  // the closer state is at beta^-3 but requires a second edge.
  const s=beta**-8,d0=-2/beta,n0=beta**-3,a=s*D-s*s*beta*D;
  let e=a,x=0,y=0;
  for(let it=0;it<20;it++){
    x=-s*c/(d0-e-(s*g)**2/(n0-e));
    y=-s*g*x/(n0-e);
    e=a+s*c*x;
  }
  const norm=1+x*x+y*y;
  const localizedExternal=Math.hypot(x,y)/Math.sqrt(norm);
  req(localizedExternal<4*Math.abs(c)*s*beta,"one-face external order");
  req(Math.abs(y)<4*Math.abs(c*g)*s*s*beta**4,"two-face near order");
  const residual=-D/norm-(x*x*d0+y*y*n0)/(s*s*beta*norm);
  req(Math.abs(residual-(-D+c*c/2))<80/(beta**4),"residual signed coefficient");
  scales++;
 }
}
console.log(JSON.stringify({faceChannels:exits,nonresonant:other,detunings:[...deltas.keys()].sort((a,b)=>a-b),scaleChecks:scales}));
