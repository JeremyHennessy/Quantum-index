let checks=0,signed=0,tail=0;
function close(x,y,tol=2e-8){if(Math.abs(x-y)>tol*Math.max(1,Math.abs(x),Math.abs(y)))throw Error(JSON.stringify({x,y}));}
for(let N=7;N<=79;N++){
 const a=0.13,h=2*Math.PI/(N*a),x=[1,2,3].map(k=>4/a**2*Math.sin(Math.PI*k/N)**2);
 const d=x.map((z,i)=>1/x.reduce((v,t,j)=>i===j?v:v*(z-t),1));
 close(d.reduce((a,b)=>a+b,0),0);
 close(d.reduce((a,b,i)=>a+b*x[i],0),0);
 close(d.reduce((a,b,i)=>a+b*x[i]**2,0),1);
 for(const aw of [0.005,0.02,0.1,0.25,0.6,1,2,6,15]){
  const w=aw/a,r=Math.exp(-aw),O=2/a*Math.sinh(aw/2),C=Math.cosh(aw/2);
  const res=x.map((z,i)=>2*O*C*(1-r**N)/(O**2+z));
  const direct=[];
  for(let k=1;k<=3;k++){
   let s=0;for(let j=1;j<N;j++)s+=a*Math.cos(2*Math.PI*k*j/N)*(r**j+r**(N-j));
   direct.push(s);
   close(s+a*(1+r**N),res[k-1]);checks++;
  }
  const combo=direct.reduce((s,z,i)=>s+d[i]*z/2,0),kernel=O*C/x.reduce((p,z)=>p*(O**2+z),1);
  close(combo,(1-r**N)*kernel);
  close(direct.reduce((s,z,i)=>s+d[i]*(z+17)/2,0),combo);
  if(w>=h&&aw<=1&&!(kernel*w**5>=1/120))throw Error("band");
  if(!(kernel*C*C*w**5<=200))throw Error("tail");
  signed++;tail++;
 }
}
let rational=0;
const R=(a,b=1n)=>[a,b],mul=([a,b],[c,d])=>[a*c,b*d],sum=([a,b],[c,d])=>[a*d+b*c,b*d],eq=([a,b],[c,d])=>a*d===b*c;
for(let a=1n;a<=15n;a++)for(let b=a+1n;b<=18n;b++)for(let c=b+1n;c<=21n;c++)for(let y=1n;y<=12n;y++){
 const xs=[a,b,c];
 const s=xs.reduce((acc,z,i)=>sum(acc,R(1n,(y+z)*xs.reduce((p,t,j)=>p*(i===j?1n:z-t),1n))),R(0n));
 if(!eq(s,R(1n,(y+a)*(y+b)*(y+c))))throw Error("fraction");
 rational++;
}
console.log(JSON.stringify({checks,signed,tail,rational}));
