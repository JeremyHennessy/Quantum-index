const must=(v,m)=>{if(!v)throw Error(m);};
function row(a,g,T,x){
 const c=Math.PI*Math.sqrt(g);let V=[0,0,0],wind=[];
 for(let j=1;j<Math.ceil(38/(x*c));j++){
  const E=c*j,b=Math.exp(-T*E),s=Math.sin(Math.PI*j*a),k=Math.PI*j*Math.cos(Math.PI*j*a);
  const w=[E*s*s,E*k*s,E*k*k];
  for(let l=0;l<3;l++)V[l]+=w[l]*Math.exp(-x*E);
  if(b>1e-42)wind.push([E,b,w]);
 }
 let Z=0,err=0,trace=0;
 for(let q=0;q<128;q++){
  const th=(q+.5)*Math.PI/128,co=Math.cos(th),si=Math.sin(th);
  const d=[[0,0,0],[0,0,0],[0,0,0]];
  let W=(1-co)/2,tr=0;
  for(const [E,b,w] of wind){
   const den=1-2*b*co+b*b,r=(b*co-b*b)/den,u=b*si/den,p=Math.exp(x*E),n=1/p;
   W*=(1-b)**2/den;tr+=2*w[0]*(b/(1-b)+2*r);
   const M=[(p+n)*b/(1-b),(p+n)*r,(n-p)*u];
   for(let z=0;z<3;z++)for(let k=0;k<3;k++)d[z][k]+=w[z]*M[k];
  }
  Z+=W;trace+=W*tr;
  const dot=(s,t)=>s[0]*t[0]+2*(s[1]*t[1]+s[2]*t[2]),trc=s=>s[0]+2*s[1];
  err+=W*(V[2]*trc(d[0])+2*V[1]*trc(d[1])+V[0]*trc(d[2])+dot(d[1],d[1])+dot(d[0],d[2]));
 }
 return {v:err/Z,d:trace/Z,c};
}
let checks=0;
for(const a of [.22,.37,.5,.72])for(const g of [2,4,8])for(const T of [.4,.9,1.5]){
 const x=.005,u=row(a,g,T,x),v=row(a,g,T,2*x);
 const goal=(45/16)*Math.PI**2/u.c**3*u.d;
 must(u.d>0&&u.v-v.v>0,"positive coefficient");checks++;
 must(Math.abs((u.v-v.v)*x**4/goal-1)<.025,"derivative long-lag coefficient");checks++;
 const c=u.c,h=8192,i=Math.round(h*a);
 const w=i=>2/h*Math.sin(Math.PI*i/h)**2*Math.tanh(Math.asinh(Math.sqrt(g)*Math.sin(Math.PI/(2*h))));
 const l=h**3*(w(i+1)-w(i)), exact=c*Math.PI*Math.sin(2*Math.PI*a);
 must(Math.abs(l-exact)<.035,"lowest vacuum singlet response");checks++;
}
console.log(checks+" diagnostics passed.");
