// Check exact finite coherent stars and a separate two-spin compact integral.
const check=(x,m)=>{if(!x)throw Error(m)};
let stars=0,odds=0,marks=0;
for(let a=0;a<61;a++)for(let b=0;b<61;b++)for(let c=0;c<7;c++){
 const x=[1,Math.cos(a/10),Math.cos(b/10),Math.cos(c/2)],y=[0,Math.sin(a/10),Math.sin(b/10),Math.sin(c/2)];
 const X=x.reduce((p,q)=>p+q),Y=y.reduce((p,q)=>p+q),r=Math.hypot(X,Y);let pair=0;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pair+=(x[i]-x[j])**2+(y[i]-y[j])**2;
 check(Math.abs((4-r)*(4+r)-pair)<3e-14,"star Dirichlet identity");
 check(4-r>=pair/8-1e-13&&4-r<=pair/4+1e-13,"bounds");stars++;
}
for(let i=1;i<=1024;i++){
 const t=i/1024*Math.PI/2,c=Math.cos(t/2),r=4*c,s=Math.hypot(3+Math.cos(t),Math.sin(t));
 const mixed=4+r-2*s,h=8*c*(1-c)/(1+c+Math.sqrt(1+3*c*c));
 check(Math.abs(mixed-h)<3e-15&&mixed>=Math.SQRT2*(1-c)-1e-13,"relative mixed odds");odds++;
 if(t<=Math.PI/3){
  const strength=2+2*Math.cos(t);
  const u=[Math.cos(t),Math.cos(t),1,1];
  check(Math.abs((1-u[0])+(1-u[1])-(1-u[2])-(1-u[3])-2*(1-Math.cos(t)))<2e-15&&strength>=3,"exact signed mark");marks++;
 }
}
const N=360,nodes=Array.from({length:N},(_,i)=>Math.PI*(i+.5)/N),cs=nodes.map(Math.cos),ws=nodes.map(t=>2*Math.sin(t)**2/N);
function logz(s){
 let v=0;for(let i=0;i<N;i++)v+=ws[i]*Math.exp(s*(cs[i]-1));return Math.log(v)+s;
}
function smallRing(beta,r){
 const m=beta*(2+2*r);let v=0;
 for(let i=0;i<N;i++)v+=ws[i]*Math.exp(beta*r*cs[i]+logz(beta*Math.sqrt(4+r*r+4*r*cs[i]))-m);
 return m+Math.log(v);
}
const result=[];
for(const beta of [4,8,16,32,64,128]){
 const h=1e-4,m=(smallRing(beta,4+h)-smallRing(beta,4-h))/(4*beta*h);
 const t=Math.PI/3,c=Math.cos(t/2),r=4*c,s=2*Math.sqrt(1+3*c*c);
 const fd=(smallRing(beta,4)+smallRing(beta,r)-2*smallRing(beta,s))/(2*beta);
 check(m>0&&m<1&&fd>0,"finite compact integral signs");result.push({beta,m,relativeMixed:fd/(4+r-2*s)});
}
console.log(JSON.stringify({stars,odds,marks,result}));
