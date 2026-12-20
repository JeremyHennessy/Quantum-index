// Analytic periodic ground-state and finite signed-row checks; not Wilson spectrum sampling.
export function verify(){
 let checks=0,seed=817124;
 const ck=(r)=>{if(!r)throw Error("check "+checks);checks++};
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const rel=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b));
 let last=0;
 for(const k of [.2,.5,1,2,5,16,32,64]){
 const a=1/(2*k),K=k,N=4096, mu=x=>Math.exp(2*k*(Math.cos(x)-1));
 for(let phase=0;phase<18;phase++){
  let Z=0,A=0,B=0,C=0,Q=0,score=0,E=0,F=0;
  for(let j=0;j<N;j++){
    const x=2*Math.PI*j/N,u1=-k*Math.sin(x),u2=-k*Math.cos(x),u3=k*Math.sin(x),u4=k*Math.cos(x);
    const w=Math.cos((phase%7+1)*x+phase),wi=Math.sin((phase%4+1)*x-phase),wp=-(phase%7+1)*Math.sin((phase%7+1)*x+phase),wip=(phase%4+1)*Math.cos((phase%4+1)*x-phase);
    const m=mu(x),W=w*w+wi*wi,D=wp*wp+wip*wip;
    Z+=m;A+=m*W*u1*u1;B+=m*D;C+=m*W;Q+=m*((wp+u1*w)**2+(wip+u1*wi)**2);
    score+=m*u1*u1;E+=m*a*a*u2*u2;F+=m*(a*a/2)*(u4+2*u2*u2+2*u1*u3);
    ck(u2+K>=-1e-12);
  }
  ck(A<=K*C+B+1e-8*Math.max(1,A));
  ck(a*Q<=a*(2*K*C+4*B)+1e-8*Math.max(1,a*Q));
  ck(score<=K*Z/2+1e-8);
  ck(rel(E/Z,F/Z));
  last=E/Z;
 }
 }
 for(let n=3;n<62;n++)for(let j=1;j<n;j++){
   const theta=2*Math.PI*j/n,wx=Array.from({length:n},()=>0);
   for(let k=1;k<n;k++){let l=Math.min(k,n-k);if(wx[l]===0)wx[l]=rng()*2-1;wx[k]=wx[l]}
   wx[0]=-wx.slice(1).reduce((s,x)=>s+x,0);
   let re=0,im=0,delta=0,cost=0;
   for(let k=0;k<n;k++){const L=Math.min(k,n-k);re+=wx[k]*Math.cos(theta*k);im+=wx[k]*Math.sin(theta*k);delta+=(Math.cos(theta*k)-1)*wx[k];cost+=L*L*Math.abs(wx[k]);}
   ck(Math.abs(im)<1e-10);ck(rel(re,delta));ck(Math.abs(re)<=theta*theta*cost/2+1e-10);
 }
 return {checks,last};
}
if(typeof process!=="undefined"&&process.argv[1]&&import.meta.url.endsWith(process.argv[1])) console.log(JSON.stringify(verify()));
