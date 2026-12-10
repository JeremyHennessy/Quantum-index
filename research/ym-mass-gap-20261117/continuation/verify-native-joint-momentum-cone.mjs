import assert from "node:assert/strict";
const simpson=(f,lo,hi,n)=>{let s=f(lo)+f(hi),h=(hi-lo)/n;for(let j=1;j<n;j++)s+=(j%2?4:2)*f(lo+j*h);return h*s/3;};
const cos=[1n,0n,-1n,0n];
const abs=x=>x<0n?-x:x;
function fold(){
 let n=0;
 for(let M=5;M<=35;M++) for(let l=1;l<M;l++)for(let x=0;x<4;x++){
   const pow=(v,p)=>BigInt(v)**BigInt(p)*8n**BigInt(M-p);
   let mass=9n*pow(8,0),original=9n*pow(8,0)*cos[x],reduced=original,delta=0n;
   for(let k=1;k<=7;k++){
     const q=BigInt(k*k+1),phase=cos[(x*k)%4],a=pow(k,l-1),
       b=pow(k,M-l-1),f=pow(k,M-2);
     mass+=q*(pow(8,0)+f);original+=q*phase*(a+b);
     reduced+=q*phase*(a+f);delta+=q*phase*(b-f);
   }
   assert(original-reduced===delta);
   assert(abs(delta)*BigInt(M-l)<=BigInt(l-1)*mass);
   n++;
 }
 return n;
}
function alias(){
 let pairs=0,max=0;const ft=k=>Math.sqrt(2*Math.PI)*Math.exp(-k*k/2);
 for(const a of [1.1,.9,.5,.31,.19,.12])for(let j=-16;j<=16;j++){
   const p=(j/16)*Math.PI/a;let lhs=0,rhs=0;
   for(let i=-Math.ceil(12/a);i<=Math.ceil(12/a);i++){const x=a*i;lhs+=a*Math.exp(-x*x/2)*Math.cos(p*x);}
   for(let k=-8;k<=8;k++)rhs+=ft(2*Math.PI*k/a-p);
   max=Math.max(max,Math.abs(lhs-rhs));assert(Math.abs(lhs-rhs)<1e-12);pairs++;
 }
 return {aliasPairs:pairs,aliasMaxError:max};
}
function cone(){
 let n=0;
 for(let scale=2;scale<1000;scale++){
   const pad=(s,d)=>s>=0?1:s<=-d?0:1+s/d, s=-1/(scale**2);
   assert(s<0&&pad(s,1/scale)>0&&pad(s,1/scale)<1);
   assert(pad(0,1/scale)===1);n++;
 }
 return n;
}
// Factor incoming invariant pair volume before the Boltzmann integral.
// Dimensions cancel in the comparison; compare factor pi times the rest
// outgoing phase factor with the separately integrated invariant formula.
function scaled(B,m,q,s,N=120){
 const omega=Math.sqrt(q*q+s);
 return simpson(x=>simpson(z=>{
   const y=z*z,M=2*m+y/B,P=Math.sqrt(m/B)*x,E=Math.hypot(M,P);
   const outgoing=simpson(t=>{
     const T=M*M+2*(E*omega-P*q*t)+s;
     return Math.sqrt(Math.max(0,1-4*m*m/T));
   },-1,1,8)/2;
   const factor=Math.sqrt(m*y*(M+2*m)/(M*M));
   return x*x*(2*z)*(M/E)*Math.exp(-y-m*x*x/(E+M))*factor*outgoing;
 },0,7,N),0,18,N);
}
function thermal(){
 let cases=0,max=0;
 for(const m of [.65,1.1,2.0])for(const q of [.2*m,.5*m,.9*m])for(const s of [0,1e-5*m*m,.04*m*m]){
   const w=Math.hypot(q,Math.sqrt(s));
   const pred=Math.PI*Math.sqrt(1-4*m*m/(4*m*m+4*m*w+s));
   const got=scaled(4096,m,q,s), lower=scaled(256,m,q,s);
   const e=Math.abs(got/pred-1);max=Math.max(max,e);cases+=2;
   assert(e<.003&&e<Math.abs(lower/pred-1));
 }
 return {thermalPages:cases,thermalMaxHighPeriodError:max};
}
export function run(){return {foldChecks:fold(),...alias(),coneChecks:cone(),...thermal()};}
if(typeof process!=="undefined" && process.argv[1]?.endsWith("verify-native-joint-momentum-cone.mjs")) console.log(JSON.stringify(run()));
