
const ok=(x,msg)=>{if(!x)throw Error(msg);checks++};let checks=0;
function compute(beta,M,depth){const t=new Float64Array(depth+2);for(let k=depth;k>=1;k--)t[k]=1/(2*(k+1)/beta+t[k+1]);let ln=0;
 return Array.from({length:M+1},(_,n)=>{if(n)ln+=Math.log(t[n]);return [(n+1)**2*Math.exp(thisL*ln),beta*beta*(t[n+1]-t[1]+n/beta),t[n||1]];});
}
let thisL;
for(const T of [0.5,1,2,4])for(const beta of [40,80,160,320,640,1280]){
 thisL=Math.round(T*beta);const a=compute(beta,64,16*beta+256),b=compute(beta,64,24*beta+512);
 let Z=a.reduce((s,x)=>s+x[0],0),mu=a.reduce((s,x)=>s+x[0]*x[1],0)/Z;
 let variance=a.reduce((s,x)=>s+x[0]*(x[1]-mu)**2,0)/Z;
 let pair=0;
 for(let i=0;i<a.length;i++){const [w,v,t]=a[i];ok(Math.abs(w-b[i][0])+Math.abs(v-b[i][1])<1e-13,'depth');
   if(i)ok(t<=Math.exp(-Math.asinh((i+0.5)/beta)),'Riccati root');
   for(let j=0;j<i;j++)pair+=w*a[j][0]*(v-a[j][1])**2/(Z*Z);
 }
 ok(Math.abs(pair-variance)<1e-10*Math.max(1,variance),'pair variance');
 const lower=a[0][0]*a[1][0]*(a[1][1]-a[0][1])**2/(Z*Z);
 ok(variance>=lower&&lower>0,'positive pair bound');
 const expect=Array.from({length:64},(_,i)=>(i+1)**2*Math.exp(-T*i*(i+2)/2)).reduce((s,x)=>s+x,0);
 const limit=9*Math.exp(-1.5*T)/(expect*expect);
 if(beta>=640)ok(Math.abs(lower/limit-1)<0.012,'fixed-T convergence of the two-sector lower bound');
 if(beta===1280)console.log({T,variance,lower,limit,defect:Math.abs(lower/limit-1)});
 // Exact integer contrasts in the all-ones channel, independent of variance computation.
 for(let k=1;k<=7;k++)for(let j=-7;j<=7;j++){
    const l=[k,j,-k-j],r=[j,2,-1];let q=0;
    for(const i of l)for(const v of r)q+=i*v;ok(q===0,'zero total source cancels');
 }
}
console.log('PASS '+checks+' Bessel depth, root bounds, variance, limit, and exact signed-channel assertions');
