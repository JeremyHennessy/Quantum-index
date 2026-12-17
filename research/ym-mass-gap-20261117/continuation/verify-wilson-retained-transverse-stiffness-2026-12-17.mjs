// Compare direct quaternion star geometry with Fourier symbols (angle in radians).
const check=(a,b,msg,eps=1e-7)=>{if(Math.abs(a-b)>eps*Math.max(1,Math.abs(b)))throw Error(msg+": "+a+" != "+b)};
const list=(L,parity)=>Array.from({length:L**2},(_,i)=>[Math.floor(i/L),i%L]).filter(([x,y])=>(x+y)%2===parity);
const near=([x,y])=>[[x+1,y],[x-1,y],[x,y+1],[x,y-1]];
const sum=a=>a.reduce((s,x)=>s+x,0);
let fourier=0,stars=0,source=0;
for(const L of [6,8,12,16,24])for(let i=0;i<L;i++)for(let j=0;j<L;j++){
 const k=2*Math.PI*i/L,l=2*Math.PI*j/L,c=Math.cos(k),d=Math.cos(l),q=(c+d)/2;
 for(const phase of [0,0.731]){
  const t=([x,y])=>Math.cos(k*x+l*y+phase);
  const odds=list(L,1),evens=list(L,0),B=x=>sum(near(x).map(t));
  const known=4-(c+d)**2;
  for(const z of odds){check(4*t(z)-sum(near(z).map(B))/4,known*t(z),"exact projected Hessian",1e-11);fourier++;}
  if((2*i)%L===0&&(2*j)%L===0||((2*i)%L===L/2&&(2*j)%L===L/2))continue; // exclude standing-wave alias
  const tiny=1e-3;
  let D=0,S=0;
  for(const a of evens){
   const ph=near(a).map(t),co=sum(ph.map(z=>Math.cos(tiny*z))),si=sum(ph.map(z=>Math.sin(tiny*z))),h=Math.hypot(co,si);
   const hh=4-h;
   D+=hh/tiny**2;
   const ds=ph.map(z=>1-(Math.cos(tiny*z)*co+Math.sin(tiny*z)*si)/h);
   S+=(ds[0]+ds[1]-ds[2]-ds[3])/tiny**2;
   stars++;
  }
  check(D/evens.length,known/4,"direct star radial term",3e-6);
  check(S/evens.length,q*(d-c),"direct signed source",3e-6);source++;
 }
}
console.log(JSON.stringify({fourier,stars,source}));
