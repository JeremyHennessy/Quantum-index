const ok=(b,msg)=>{if(!b) throw new Error(msg);};
const wt=[1n,-2n,1n];
let exact=0;
for(let a=1n;a<=18n;a++)for(let b=a+1n;b<=23n;b++){
 const h=b+2n;
 for(let k=1n;k<=16n;k++){
   const L=[a*k,(a-h)*k,(a-2n*h)*k],R=[b*k,(b-h)*k,(b-2n*h)*k];
   const dim=(d)=>wt.reduce((sum,w,j)=>sum+w*(R[j]**BigInt(d)-L[j]**BigInt(d)),0n);
   ok(dim(1)===0n&&dim(2)===0n,"zeroth and first moments");
   ok(dim(3)===6n*(b-a)*h*h*k**3n,"exact second moment after dividing by 3");
   exact++;
 }
}
const m=1,B=2,N=128;
const bump=(x)=> x>.25&&x<1.5? Math.min(1,4*(x-.25),2*(1.5-x)):0;
const quad=(f,a,b,n=N)=>{let p=0;for(let i=0;i<n;i++)p+=f(a+(i+.5)*(b-a)/n);return p*(b-a)/n;};
function slab(delta,f){return delta*quad(x=>bump(x)*(f(delta*x)-2*f(delta*(x-2))+f(delta*(x-4))),.25,1.5);}
const massMoment=quad(x=>bump(x),.25,1.5);
const cuspMoment=quad(x=>bump(x)*x,.25,1.5);
let quadratic=0,cusp=0;
for(let j=1;j<=18;j++){
 const d=2**(-j);
 ok(Math.abs(slab(d,s=>s*s)-8*d**3*massMoment)<1e-12,"quadratic exact sign");quadratic++;
 ok(Math.abs(slab(d,s=>Math.max(s,0))-d**2*cuspMoment)<1e-12,"unsuppressed thermal cusp");cusp++;
}
function phase(q,s,p1,p2){
 let w=Math.sqrt(q*q+s), E1=Math.hypot(m,...p1),E2=Math.hypot(m,...p2),E=E1+E2,
     P=p1.map((x,j)=>x+p2[j]+(j===2?q:0)),z=E+w, Q=Math.hypot(...P), S=z*z-Q*Q;
 if (S<4*m*m) return 0;
 let v=Math.sqrt(1-4*m*m/S);
 return v*quad(x=>{
   let e=(z+Q*v*x)/2,f=(z-Q*v*x)/2;
   return 1/((1-Math.exp(-B*e))*(1-Math.exp(-B*f)));
 },-1,1,24)/2;
}
let phaseChecks=0, samples=[];
for (const q of [.3,.55,.8])for (const u of [-1,0,2])for(const v of [-2,1,3]){
 let p1=[.2,1/3,u],p2=[-.7,.2,v],prev=null;
 for(const d of [2**-11,2**-12,2**-13]){
   const f=s=>phase(q,s,p1,p2),sig=slab(d,f)/d**3,eps=2e-4;
   const ref=4*massMoment*(f(eps)+f(-eps)-2*f(0))/eps**2;
   ok(Math.abs(sig-ref)<.045*Math.max(.03,Math.abs(ref)),"signed cancellation against actual outgoing-pair density");
   if(prev!==null)ok(Math.abs(sig-prev)<.045*Math.max(.03,Math.abs(ref)),"bounded cubic residual");
   prev=sig;phaseChecks++;
 }
 if(q===.55&&u===0&&v===1)samples.push({q,u,v,scaledResidual:prev});
}
console.log(JSON.stringify({exact,quadratic,cusp,phaseChecks,samples},null,2));
