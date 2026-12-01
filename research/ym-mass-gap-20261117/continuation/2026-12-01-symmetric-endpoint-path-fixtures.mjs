// Synthetic positive-transfer fixtures for the symmetric endpoint path-length upper bound.
let cases=0,maxGap=0;
const dot=(x,y)=>x.reduce((a,v,i)=>a+v*y[i],0),mv=(K,x)=>K.map(row=>dot(row,x));
function norm(x){return Math.sqrt(dot(x,x));}
for(const beta of [.2,.9,2.5])for(const rho of [.02,.25,.7])for(let b=0;b<=7;b++){
 const S=[-.6,.2,.8],M=S.map(v=>Math.exp(beta*v/2)),n=S.length;
 const T=M.map((v,i)=>M.map((w,j)=>v*w*((i===j?1-rho:0)+rho/n)));
 const power=(x,p)=>{for(let i=0;i<p;i++)x=mv(T,x);return x;};
 function q(lambda){
   const v=M.map((e,i)=>e*Math.exp(-beta*lambda*S[i])),dv=v.map((e,i)=>-beta*S[i]*e);
   const F=power(v,b+1),dF=power(dv,b+1),z=norm(F),unit=F.map(x=>x/z),a=dot(unit,dF);
   const speed=norm(dF.map((v,j)=>v-a*unit[j]))/z;
   const N=2*b+2,Tv=power(v,N),Td=power(dv,N),O=dot(v,Tv);
   const cov=dot(dv,Td)/O-(dot(v,Td)/O)**2;
   if(Math.abs(cov-speed*speed)>1e-11)throw Error("speed/covariance");
   return {unit,speed};
 }
 const x=q(0).unit,y=q(1).unit,w=power(M,b),v=w.map(e=>e/norm(w));
 if(norm(y.map((t,j)=>t-v[j]))>1e-12)throw Error("deleted endpoint");
 const angle=Math.acos(Math.min(1,dot(x,y)));
 let arc=0;const J=1024;
 for(let i=0;i<=J;i++)arc+=(i===0||i===J?1:i%2?4:2)*q(i/J).speed/(3*J);
 if(angle>arc+1e-7)throw Error("path bound");
 maxGap=Math.max(maxGap,arc-angle);cases++;
}
console.log(JSON.stringify({cases,maxGap}));