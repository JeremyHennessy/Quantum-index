let n=0; const ok=(b,s)=>{if(!b)throw Error(s);n++};
function S(u,t,g){let x=0;for(let k=1;k<=1600;k++)x+=k*Math.sin(Math.PI*k*u)**2*Math.exp(-t*Math.PI*Math.sqrt(g)*k);return Math.PI*Math.sqrt(g)*x}
function closed(u,t,g){const a=Math.exp(-t*Math.PI*Math.sqrt(g)),c=Math.cos(2*Math.PI*u),D=1-2*a*c+a*a;return Math.PI*Math.sqrt(g)/2*(a/(1-a)**2-(a*(1+a*a)*c-2*a*a)/D**2);}
for(const g of [2,3,6])for(const u of [.2,.375,.5,.625])for(const t of [.15,.5,1.25]){
 const exact=S(u,t,g),v0=2/Math.PI*Math.atan(Math.sqrt(g));
 ok(Math.abs(exact-closed(u,t,g))<2e-12,'series vs closed');
 let prev=Infinity;
 for(const h of [40,80,160,320]){
  const i=Math.round(h*u),m=Math.floor(h*t); let v=0,c=0;
  for(let k=1;k<h;k++){const s=Math.sin(Math.PI*k/(2*h)),l=2*Math.asinh(Math.sqrt(g)*s),f=2/h*Math.sqrt(g)*s/Math.sqrt(1+g*s*s)*Math.sin(Math.PI*i*k/h)**2;v+=f;c+=f*Math.exp(-m*l);}
  const d=Math.abs(h*h*c/exact-1);ok(d<prev+1e-10,'scale convergence');prev=d;
  const z=(c/(1+v))**2,cv=Math.expm1(-1.5*Math.log1p(-z))/(1+v)**3;
  const lim=1.5*exact**2/(1+v0)**5;
  if(h===320)ok(Math.abs(h**4*cv/lim-1)<.025,'source weight limit');
 }
 const w=1.5*(Math.PI*Math.sqrt(g)*Math.sin(Math.PI*u)**2)**2/(1+v0)**5;
 ok(w>0,'first atom');
 // Check independent discrete measure grouping of the squared series.
 let conv=0;
 for(let m=2;m<=80;m++){let b=0;for(let k=1;k<m;k++)b+=k*(m-k)*Math.sin(Math.PI*k*u)**2*Math.sin(Math.PI*(m-k)*u)**2;conv+=b*Math.exp(-t*Math.PI*Math.sqrt(g)*m);}
 ok(Math.abs(1.5*(Math.PI*Math.sqrt(g))**2*conv/(1+v0)**5-1.5*exact**2/(1+v0)**5)<2e-12,'atom convolution');
}
console.log(n+' numerical spectral consistency checks passed');
