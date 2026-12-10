const ok=(p,msg)=>{if(!p)throw Error(msg);};
let cone=0,path=0;
for(const q of [.7,.9,1.1,1.4])for(const s of [-.05,0,.05])for(const v of [.1,.3,.6,.8])for(const d of [-1,-.5,0,.5,1]){
 const velocity=q/Math.sqrt(q*q+s);
 const absPhase=Math.sqrt(velocity**2+v**2-2*d*v*velocity);
 ok(absPhase+1e-12>=velocity-v,"strict annulus nonstationary derivative");
 cone++;
}
for(const n0 of [0,1,2,5,10,30,80])for(const j of [.01,.06,.15,.45])for(const time of [.01,.2,.5,1,3]){
 const x=32*j*time;
 let partial=0,p=1;
 for(let n=0;n<280;n++){if(n>=n0)partial+=p;p*=x/(n+1);}
 ok(partial<=Math.exp(-n0+Math.E*x)*(1+1e-12),"exponential tilt of causal path tail");
 path++;
}
const norm=x=>x<0||x>1?0:(4*x*(1-x))**10;
function integral(t,v,s,power=0){
 let re=0,im=0,N=28000;
 for(let i=0;i<N;i++){
  let x=(i+.5)/N,q=.75+.5*x,e=Math.sqrt(q*q+s),p=t*(e-v*q),c=.5/N*norm(x)*q/e;
  if(power===1){re+=c*(Math.cos(p)*(-.5/e**2)-Math.sin(p)*t/(2*e));im+=c*(Math.sin(p)*(-.5/e**2)+Math.cos(p)*t/(2*e));}
  else {re+=c*Math.cos(p);im+=c*Math.sin(p);}
 }
 return Math.hypot(re,im);
}
let observed=[];
for(const s of [-.025,0,.025]){
 const coarse=integral(350,.65,s),far=integral(1000,.65,s),first=integral(1000,.65,s,1),near=integral(1000,1,0);
 ok(coarse<1e-6&&far<1e-9&&first<1e-6&&near>.01,"strict inward cone versus exact front");
 observed.push({s,coarse,far,first,luminal:near});
}
console.log(JSON.stringify({cone,path,observed},null,2));
