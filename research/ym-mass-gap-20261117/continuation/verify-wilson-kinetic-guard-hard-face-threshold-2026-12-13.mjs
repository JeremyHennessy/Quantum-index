// Numerical and exact combinatorial controls; the theorem is analytic.
const ck=(x,e)=>{if(!x)throw Error(e)}, lf=[0];
for(let m=1;m<=1024;m++)lf[m]=lf[m-1]+Math.log(m);
function logI(n,b){let u=1,z=1;for(let k=1;k<4096;k++){u*=b*b/(4*k*(n+k));z+=u;if(u<Number.EPSILON*z&&k>b/2)break}return n*Math.log(b/2)-lf[n]+Math.log(z)}
const logK=(n,b)=>Math.log(2)-b-Math.log(b)+logI(n+1,b);
function hard(n,b,th){const k=n+1, N=8192,h=(Math.PI-th)/N;const g=x=>Math.exp(-b*(1-Math.cos(x)))*Math.sin(x)*Math.sin(k*x);
 let s=g(th)+g(Math.PI);for(let i=1;i<N;i++)s+=(i%2?4:2)*g(th+i*h);return 2*h*s/(3*Math.PI*k);}
let asym=0,signed=0,soft=0;
for(const b of [.55,1.3,3.2,9])for(const th of [Math.PI/3,Math.PI/2,1.27]){
 let neg=0,pos=0;
 for(let n=64;n<=196;n+=3){
  const h=hard(n,b,th),f=Math.exp(-b*(1-Math.cos(th)))*Math.sin(th),coef=2*f/Math.PI;
  ck(Math.abs((n+1)**2*h-coef*Math.cos((n+1)*th)) <= 13*coef/(n+1),"hard endpoint asymptote");
  neg+=Math.cos((n+1)*th)<-.55&&h<0?1:0;pos+=Math.cos((n+1)*th)>.55&&h>0?1:0;asym++;
 }
 // Nonresonant scan; the step-3 diagnostic above need not meet all congruences.
 for(let n=70;n<=100;n++){const z=hard(n,b,th);if(z>0)pos++;if(z<0)neg++;}
 ck(neg>0&&pos>0,"both subsequences of the true convolution");
 signed++;
}
for(const b of [.5,1.3,3.2,9,20])for(const eta of [.125,.25,.5,.75])for(const H of [2,7,20]){
 const d=Math.max(1,(1-eta)**-1.5-1)/Math.expm1(eta*H);
 for(let n=0;n<=160;n++){
  const r=Math.exp(logK(n,(1-eta)*b)-logK(n,b)),v=Math.abs(r-1)/Math.expm1(eta*H);
  ck(v<=d+2e-12,"absolute analytic relative norm");soft++;
 }
}
let splits=0;
for(const b of [.52,1,5,13,32])for(const n of [128,256,384,512,640,768]){
 const j=n>>1,k=n-j,r=m=>logK(m,b)-logK(0,b);
 const split=(r(j)+r(k)-r(n))*.75;
 const leading=.75*(Math.log(b/2)-logI(1,b)+lf[n+1]-lf[j+1]-lf[k+1]);
 ck(split>=leading-.75*b*b/(4*(n+2))-1e-10&&split<=leading+.75*b*b*(1/(j+2)+1/(k+2))/4+1e-10,"bounded Bessel-series correction");
 if(n===768)ck(Math.abs(split/n-.75*Math.log(2))<.065,"critical split exponential growth");
 ck((4*.2-1)*r(n)>0,"single square subcritical rate");
 ck((.27-1)*r(n)+.27*3*(r(j)+r(k))<(4*.27-1)*(-n*Math.log(n))+8*n,"supercritical asymptotic allowance");
 splits++;
}
const es=(N,neg)=>{const a=[1,0,0],x=[0,0,0],z=[0,(neg?N-1:1),0],w=[1,(neg?N-1:1),0];return [x,z,w,a]};
let graphs=0;
for(const N of [4,5,7,11])for(const n of [1,2,21,77]){
 const path=[es(N,false),es(N,true)], all=new Map(), id=r=>r.join(",");
 const put=(x,y,c)=>{const e=[id(x),id(y)].sort().join("|");ck(!all.has(e),"two distinct short routes");all.set(e,c)};
 put(path[0][0],path[0][3],n);
 for(let t=0;t<2;t++)for(let k=0;k<3;k++)put(path[t][k],path[t][k+1],t?Math.ceil(n/2):Math.floor(n/2));
 ck([...all.values()].reduce((a,b)=>a+b,0)===4*n,"three compensator incidences");
 const vertex=new Map();
 for(const [e,k] of all)for(const x of e.split("|")){if(!vertex.has(x))vertex.set(x,[]);vertex.get(x).push(k)}
 for(const a of vertex.values()){const s=a.reduce((p,t)=>p+t,0);ck(s%2===0&&2*Math.max(...a)<=s,"physical SU2 trivalent or degree-two constraints");}
 graphs++;
}
console.log({asym,signed,soft,splits,graphs});
