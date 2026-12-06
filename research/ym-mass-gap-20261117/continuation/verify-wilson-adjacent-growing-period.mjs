// Run: node verify-wilson-adjacent-growing-period.mjs
// Numerical checks are not the limiting proof. L denotes the Dirichlet length.
const pi=Math.PI, exp=Math.exp, sh=Math.sinh, si=Math.sin;
let checks=0;
function check(v,msg){if(!v)throw Error(msg); checks++;}
function close(x,y,a,msg){check(Math.abs(x-y)<=a,msg+': '+x+' vs '+y);}
function green(L,i,j,v){
 const g=2*Math.asinh(Math.abs(v)/2);
 if(!g)return i*(L-j)/L;
 const A=x=>-Math.expm1(-2*x);
 return exp(-(j-i)*g)*A(i*g)*A((L-j)*g)/(2*sh(g)*A(L*g));
}
function solve(L,i,j,v){
 const x=[0],y=[0]; let out;
 for(let k=1;k<L;k++){
  const z=2+v*v-x[k-1];x[k]=1/z;y[k]=((k===j?1:0)+y[k-1])/z;
 }
 let q=0;for(let k=L-1;k>=i;k--){q=y[k]+x[k]*q;out=q;}
 return out;
}
function response(L,T,a,b,theta,f){
 let re=0,im=0;
 for(let n=-224;n<=224;n++){
  const q=2*pi*n+theta, m=Math.abs(q/T);
  if(!m)continue;
  const p=L? L*(m/L)**2*green(L,Math.round(a*L),Math.round(b*L),m/L):
   m*exp(-m*(b-a))*(-Math.expm1(-2*m*a))*(-Math.expm1(-2*m*(1-b)))/(2*(-Math.expm1(-2*m)));
  re+=p*Math.cos(q*f);im+=p*Math.sin(q*f);
 }
 return (re*re+im*im)/(T*T);
}
function shift(L,T,a,theta){
 const cut=L?L-1:160;let d=0;
 for(let k=1;k<=cut;k++){
  const om=L?2*L*si(pi*k/(2*L)):pi*k;
  const u=T*om/2, ell=(si(theta/2)/sh(u))**2;
  d-=om*si(pi*k*a)**2*1/Math.tanh(u)*ell/(1+ell);
 }
 return d;
}
for(const L of [16,40,120]) for(const v of [0,.03,.1,.9,2.4])
 for(const [i,j] of [[2,L-2],[L/2-1,L/2],[2,2]])
  close(green(L,i,j,v),solve(L,i,j,v),3e-12,'independent tridiagonal solve');
for(const T of [.4,1,2.5])for(const th of [0,.3,1.7,pi]){
 for(const f of [0,.21,.5,.83]){
  const q=response(0,T,.25,.75,th,f);
  const e1=Math.abs(response(80,T,.25,.75,th,f)-q),e2=Math.abs(response(320,T,.25,.75,th,f)-q);
  check((e2<e1/7 || e2<1e-13) && e2<.00004,'scaled response convergence');
  if(f)check(q<response(0,T,.25,.75,th,0),'strict limiting lag drop');
 }
 for(const a of [.25,.75]){
  close(shift(320,T,a,th),shift(0,T,a,th),.001,'variance shift convergence');
  if(th>0)check(shift(0,T,a,th)<shift(0,T,a,th/2),'strict conditional mean trend');
 }
}
console.log(checks+' numerical checks passed.');
