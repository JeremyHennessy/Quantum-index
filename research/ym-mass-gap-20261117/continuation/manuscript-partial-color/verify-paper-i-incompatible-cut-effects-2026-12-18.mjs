// Small finite operator checks for noncommuting local effects. Node.
let count=0;const ck=(v,m)=>{if(!v)throw Error(m);count++};
function info(a,d,b){const v=Math.hypot(a-d,2*b),p=.5*Math.atan2(2*b,a-d),c=Math.cos(p),s=Math.sin(p);return {hi:(a+d+v)/2,lo:(a+d-v)/2,c,s}}
function rebuild(g,f){const h=f(g.hi),l=f(g.lo),{c,s}=g;return [h*c*c+l*s*s,h*s*s+l*c*c,(h-l)*s*c]}
const mine=(x)=>info(...x).lo;
for(let p=1;p<=42;p++)for(let j=1;j<=31;j++){
 const theta=p*Math.PI/87,c=Math.cos(theta),s=Math.sin(theta),q=j/32;
 const T=[q+(1-q)*c*c,(1-q)*s*s,(1-q)*s*c],g=info(...T);
 ck(g.lo>0&&g.hi<1+1e-12,"bounded average of noncommuting projections");
 const max=1;for(const t of [.003,.24,1.2,4.3]){
  const u=rebuild(g,x=>Math.exp(t*x)),v=T.map((x,i)=>x*Math.expm1(t)+(i<2?1:0));
  ck(mine(v.map((x,i)=>x-u[i]))>=-1e-11,"positive convex chord");
 }
 for(const alpha of [.0004,.04,.23,.47,.6,.99]){
  const Q=rebuild(g,x=>Number(x>=alpha));
  ck(mine(T.map((x,i)=>x/alpha-Q[i]))>=-1e-10,"threshold gate");
 }
}
for(let m=1;m<=14;m++)for(let k=1;k<=m;k++)for(let j=1;j<=11;j++){
 const u=(j+1)/15,r=(j+1)/50,p=r/u,w=1.3,q=k/m;
 // Sanity check: independent occupations saturate the positive-product
 // input before any coefficient allowance or Chernoff optimization.
 let moment=0;
 function choose(n,k){let x=1;for(let i=1;i<=k;i++)x*= (n+1-i)/i;return x}
 for(let k=0;k<=m;k++)moment+=choose(m,k)*p**k*(1-p)**(m-k)*Math.exp(w*k);
 ck(Math.abs(moment-(1+p*Math.expm1(w))**m)<1e-11*Math.max(1,moment),"cross-star generating function");
 if(q<=p)continue;
 const e=q<1 ? q*Math.log(q/p)+(1-q)*Math.log((1-q)/(1-p)) : Math.log(1/p);
 let tail=0;for(let r=k;r<=m;r++)tail+=choose(m,r)*p**r*(1-p)**(m-r);
 ck(tail<=Math.exp(-m*e)+1e-12,"binary entropy gate");
}
console.log(count);
