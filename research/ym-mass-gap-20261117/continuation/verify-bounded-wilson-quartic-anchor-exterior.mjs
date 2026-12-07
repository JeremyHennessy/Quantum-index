let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
const A=(v,t,k)=>t**k/(1+t*v)**(1.5+k);
const a=v=>-A(v,1,1)/A(v,2,1);
function direct(c,u,v,s,t){const base=(1+s*u)*(1+t*v),r=s*t*c*c/base;return base**(-1.5)*Math.expm1(-1.5*Math.log1p(-r))}
function H(v,w,k){return A(v,1,k)+w*A(v,2,k)}
function exact(c,u,v,au,av){return direct(c,u,v,1,1)+au*direct(c,u,v,2,1)+av*direct(c,u,v,1,2)+au*av*direct(c,u,v,2,2)}
function series(c,u,v,au,av){let k=1,z=0,p=1;for(;k<=12;k++){p*=((.5+k)/k)*c*c;z+=p*H(u,au,k)*H(v,av,k)}return z}
for(let j=1;j<=64;j++){
 const u=.27+j/100,v=.3+j/85,au=a(u),av=a(v);
 ok(Math.abs(H(u,au,1))<3e-16,"rank-two anchor");
 ok(H(u,au,2)<0&&H(v,av,2)<0,"nonzero quartic projection");
 for(const c of [.008,.015,.03,.06,.13]){
  const lead=(15/8)*c**4*H(u,au,2)*H(v,av,2),s=series(c,u,v,au,av);
  ok(Math.abs(exact(c,u,v,au,av)/s-1)<5e-8,"direct determinant vs factorized coefficient");
  ok(Math.abs(s/lead-1)<16*c*c,"quartic relative scale");
 }
 for(const e of [1e-3,1e-4,1e-5]){
  ok(Math.abs((H(u,a(u+e),1)/e)/(2.5*H(u,au,2))-1)<.009,"variance-anchor derivative");
 }
 const c=1e-5,b=.01;
 ok(series(c,u,v,au,av)>0&&series(b,u,v,au,av)/series(c,u,v,au,av)>1e11,"opposed scale after tuning");
}
console.log({checks});
