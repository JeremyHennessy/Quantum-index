// Independent finite quadratures for the Lorentz-vacuum front lemma.
const ck=(b,m)=>{if(!b)throw Error(m)};
function integ(f,a,b,n){
 const h=(b-a)/n;let s=f(a)+f(b);
 for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);
 return s*h/3;
}
const A=(q,s)=>(1-(q-2)**2)**8*q**5*Math.exp(-Math.sqrt(q*q+s))/Math.sqrt(q*q+s);
const phase=(q,s)=>s/(Math.sqrt(q*q+s)+q);
function radial(t,y,s,plus=false){
 const w=q=>t*phase(q,s)+(plus?(2*t+y):-y)*q;
 return [integ(q=>A(q,s)*Math.cos(w(q)),1,3,2048),integ(q=>A(q,s)*Math.sin(w(q)),1,3,2048)];
}
let lips=0, angular=0, heavy=0, soft=0, log=0;
for(const s of [1e-12,1e-8,1e-4,.01,.1,1,3,10,1e4])for(const q of [1,1.25,2,2.75,3]){
 const e=Math.hypot(q,Math.sqrt(s));
 const v=s/(e*(e+q)), numeric=(phase(q-1e-5,s)-phase(q+1e-5,s))/2e-5;
 ck(Math.abs(v/numeric-1)<1e-7&&v/(s/(1+s))>.04&&v/(s/(1+s))<=1.01,"exact velocity deficit");lips++;
}
for(const t of [1,2,4])for(const y of [-.5,0,1,2])for(const s of [0,.05,2]){
 const r=t+y, p=radial(t,y,s,true), m=radial(t,y,s,false);
 const calc=[(p[1]-m[1])/(2*r),(m[0]-p[0])/(2*r)];
 const check=sign=>integ(q=>A(q,s)*q*(sign?Math.sin(t*Math.sqrt(q*q+s)):Math.cos(t*Math.sqrt(q*q+s)))*
   integ(z=>Math.cos(q*r*z)/2,-1,1,128),1,3,256);
 ck(Math.hypot(calc[0]-check(false),calc[1]-check(true))<1e-6,"angular transform");angular++;
}
for(const s of [.5,1,2])for(const y of [0,.5,3]){
 const v=t=>Math.hypot(...radial(t,y,s))/A(2,s);
 ck(v(2048) < v(32)/100,"fixed invariant mass leaves exterior front");heavy++;
}
let prev=null;
for(const t of [16,32,64,128]){
 const d=4;
 const f=y=>{const p=radial(t,y,1/t,true),m=radial(t,y,1/t,false);return (p[0]-m[0])**2+(p[1]-m[1])**2};
 const N=Math.sqrt(integ(f,-d,d,120));
 ck(N>.4,"atomic mass order 1/t stays in front");
 if(prev)ck(Math.abs(N/prev-1)<.025,"atomic front scaling");
 prev=N;soft++;
}
for(const j of [12,18,24,36,54]){
 const l=j*Math.log(2),t=2**j, eps=.125, u=l-Math.log(eps);
 // v=1/u is the variable making the soft log measure uniform.
 const v=integ(x=>{const s=x===0?0:Math.exp(-1/x);return A(2,s)*Math.cos(t*phase(2,s));},0,1/u,512)*l/A(2,0);
 ck(v>.79&&v<1.01,"coherent log-soft mass");
 const h=integ(x=>Math.exp(-3*x)/(l-x)**2,Math.log(eps),l/2,2048)*l*l;
 ck(h>0&&h<500,"log-soft complement order");log++;
}
console.log(JSON.stringify({lips,angular,heavy,soft,log}));
