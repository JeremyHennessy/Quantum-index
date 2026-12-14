const ok=(a,m)=>{if(!a)throw Error(m)};
const sig=1/3;
function l(x){return x>30?1-1/x:Math.cosh(x)/Math.sinh(x)-1/x}
const H=(p,r)=>p===0?Math.log(r):Math.pow(r,p)/p;
const hp=(p,r)=>Math.pow(r,p-1);
function local(S,h){
 const d=S.length,m=S.reduce((a,b)=>a+b,0)/d,lo=Math.max(.005,m-10),hi=m+10;
 const n=6500,step=(hi-lo)/n;let sum=0,v=0,hh=0,hv=0,gs=Array(d).fill(0),gh=Array(d).fill(0);
 for(let j=0;j<n;j++){
  const r=lo+(j+.5)*step,u=r-m, y=h(r);
  let w=Math.exp(-u*u/(2*sig))*(m/r)**4;
  for(let k=0;k<d;k++)w*=-Math.expm1(-S[k]*r);
  sum+=w;v+=w*u;hh+=w*y;hv+=w*y*u;
  for(let k=0;k<d;k++){const score=r/2+(r*S[k]>45?0:r/Math.expm1(r*S[k]));gs[k]+=w*score;gh[k]+=w*y*score}
 }
 return {m,mean:hh/sum,coherent:(hv/sum-hh*v/sum**2)/sig,scores:gh.map((v,k)=>v/sum-hh*gs[k]/sum**2)}
}
let count=0,worst=0;
for(const R of [20,26,32,48])for(const p of [-3,-1,0,.4,1,2,3,6,10]){
 const S=Array(6).fill(R),scale=R*R*(local(S,r=>H(p,r)).coherent/hp(p,R)-1),target=(p-2)*(p-9)/6;
 ok(Math.abs(scale-target)<.4,"large homogeneous expansion "+[R,p,scale,target]);count++;worst=Math.max(worst,Math.abs(scale-target))
}
let hetero=0;
for(const R of [32,48])for(const p of [-1,0,.25,.6,1,2,3,5]){
 const A=[.7,.8,.9,1.1,1.2,1.3],a=1,S=A.map(x=>x*R),estimate=local(S,r=>H(p,r)).scores.reduce((z,v,i)=>z+v/hp(p,S[i]),0);
 const want=A.reduce((z,x)=>z+(a/x)**(p-1),0)/6;
 ok(Math.abs(estimate-want)<.016,"heterogeneous leading row sum "+[p,estimate,want]);hetero++
}
let marks=0;
for(const R of [12,24,40]){
 const h=r=>l(R*r/2)**2, u=l(R*R/2),slope=4*u/(R**3);
 const gain=R*R*(local(Array(6).fill(R),h).coherent/slope-1);
 ok(Math.abs(gain-5)<.32,"actual bounded mark gain "+[R,gain]);marks++
}
function B(n,x){let v=0;for(let j=0;j<2048;j++){const t=2*Math.PI*j/2048;v+=Math.exp(x*Math.cos(t))*Math.cos(n*t)}return v/2048}
let compact=0;
for(const [a,z] of [[.2,.25],[.7,.6],[.93,1.4],[0,1.3],[1,2.1],[.41,3]]){
 const b=Math.sqrt(1-a*a);
 // Single plaquette after both exact angle-series averages: I0 expanded independently.
 const i0=x=>{let f=1,v=1;for(let j=1;j<=32;j++){v*=x*x/(4*j*j);f+=v}return f};
 const cl=u=>i0(z*a*Math.sqrt(1-u))*i0(z*b*Math.sqrt(u)), d=-(z*a/2)*B(1,z*a)+(z*z*b*b/4)*B(0,z*a);
 ok(Math.abs(cl(0)-B(0,z*a))<1e-12,"actual compact phase average");
 const tau=.0005;let A=0,W=0;for(let i=0;i<10000;i++){const x=(i+.5)*.003,w=Math.exp(-x);A+=w*cl(tau*x);W+=w}
 ok(Math.abs((A/W-cl(0))/tau-d)<.012,"compact first angular correction");compact++
}
console.log(JSON.stringify({coherent_cases:count,max_scaled_error:worst,unequal_cases:hetero,actual_bounded_mark_cases:marks,interacting_single_plaquette_phase_controls:compact}));
