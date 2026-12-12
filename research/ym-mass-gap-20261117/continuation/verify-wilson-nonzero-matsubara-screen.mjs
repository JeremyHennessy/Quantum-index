// Finite-measure Lehmann sign and explicit coarse-cone convolution tests.
const ok=(x,m)=>{if(!x)throw Error(m)};
let sign=0,examples=0,bands=0;
for(const B of [.3,1,2,5])for(const n of [-4,-2,-1,1,2,4])for(const w of [-2,-.6,.2,1,1.5]){
 const v=2*Math.PI*n/B,den=w*w+v*v,p=Math.exp(-B*Math.max(w,0)),q=Math.exp(-B*Math.max(-w,0)),W=q-p;
 const direct=[W*w/den,W*v/den];
 const sg=Math.sign(v),lap=[W*Math.abs(v)/den,-W*sg*w/den],ret=[-sg*lap[1],sg*lap[0]];
 ok(direct.every((x,j)=>Math.abs(x-ret[j])<1e-13),"KMS Laplace orientation");sign++;
}
for(const a of [.1,1,3,20,100])for(const t of [.01,.1,1,4])for(const nu of [a/3,a/2,.9*a,a,1.1*a,2*a,4*a]){
 const v=nu===a?t*Math.exp(-a*t):(Math.exp(-nu*t)-Math.exp(-a*t))/(a-nu);
 const full=v+Math.exp(-nu*t)/nu;
 ok(full<=(t+1/nu)*Math.exp(-Math.min(a,nu)*t)+1e-12,"resonant convolution");examples++;
 if(nu<=a/2)ok(full<=2*Math.exp(-nu*t)/nu+1e-12,"low Matsubara");
 if(nu>=2*a)ok(full<=3*Math.exp(-a*t)/nu+1e-12,"high Matsubara");
 bands++;
}
console.log(JSON.stringify({lehmannOrientations:sign,convolutions:examples,bandChecks:bands}));
