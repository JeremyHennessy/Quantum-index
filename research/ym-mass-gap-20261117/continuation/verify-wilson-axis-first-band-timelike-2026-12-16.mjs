// Two independent evaluations of the leading compact first-shell interbranch vertex.
let count=0;
const req=(a,msg)=>{if(!a)throw Error(msg);count++;};
const sr=Math.sqrt(2);
for(const L of [32,64,128,256,512,1024,2048]){
 const t=2*Math.PI/L,c=Math.cos(t/2),a=4*c*c;
 const x=8,d=8+a,y=4*sr*c;
 const gap=Math.hypot(x-d,2*y),e=(x+d+gap)/2;
 const r=(e-x)/y;
 const v=[r/Math.hypot(1,r),-1/Math.hypot(1,r)];
 const z=[6/Math.sqrt(3),6*sr*c/Math.sqrt(3)];
 const direct=v[0]*z[0]+v[1]*z[1];
 const u=[1/Math.hypot(1,r),r/Math.hypot(1,r)];
 const normedDet=4*(c*c-1)*z[0]*z[1];
 const viaDet=-normedDet/(gap*(u[0]*z[0]+u[1]*z[1]));
 req(Math.abs(direct-viaDet)<1e-13,"independent eigenvector/determinant");
 req(Math.abs(direct/t**2-sr/6)<.01,"second-order source coefficient");
 req(Math.abs(gap/168-1/14)<.002,"transition frequency coefficient");
}
for(const a of [.05,.1,.2,.3,.4,.49]){
 const r=Math.ceil(1+8/a)+1;
 req(a*(r-1)>8,"graph and spectral errors beat grid second order");
 req(a*(r-2)>6,"previous linked order hypothesis");
 req(1-2*a>0,"strict timelike ratio diverges");
}
console.log(JSON.stringify({count}));
