// Run: node verify-wilson-closed-seam-connected-floor.mjs
const checks={resolvent:0,cycleMode:0,relativeResponse:0,balancedIdentities:0};
const ok=(x,y,tol=2e-12)=>{if(Math.abs(x-y)>tol) throw Error(x+" != "+y);};
const q=2-Math.sqrt(3);
for(let m=3;m<=128;m++){
 const G=(i,j)=>{
   const d=((j-i)%m+m)%m;
   return (q**d+q**(m-d))/(Math.sqrt(12)*(1-q**m));
 };
 let sum=0;
 for(let d=0;d<m;d++){
   const g=G(0,d), dd=Math.min(d,m-d);
   const ft=Array.from({length:m},(_,k)=>Math.cos(2*Math.PI*k*d/m)/(4-2*Math.cos(2*Math.PI*k/m)))
       .reduce((a,b)=>a+b,0)/m;
   ok(g,ft); checks.resolvent++;
   ok(4*g-G(0,d-1)-G(0,d+1),Number(d===0)); checks.resolvent++;
   if(!(g>0 && g<=0.5*2**(-dd))) throw Error("positive walk cap");
   sum+=g+1/(2*m);
   if(dd>=m/4){
      const h=g+1/(2*m);
      const sinhOver = Array.from({length:8},(_,k)=>{
        let f=1;for(let i=2;i<=2*k+1;i++) f*=i;
        return h**(2*k)/f;
      }).reduce((a,b)=>a+b,0);
      if(!(Math.log(sinhOver)>0 && m*m*Math.log(sinhOver)>0.04))throw Error("cycle floor");
      checks.relativeResponse++;
   }
   const Gd=G(0,d)-G(0,d+1)-G(1,d)+G(1,d+1);
   const M=(i,j)=>G(i,j)+1/(2*m);
   ok(Gd,M(0,d)-M(0,d+1)-M(1,d)+M(1,d+1)); checks.balancedIdentities++;
 }
 ok(sum,1); checks.cycleMode++;
}
console.log(JSON.stringify(checks));
