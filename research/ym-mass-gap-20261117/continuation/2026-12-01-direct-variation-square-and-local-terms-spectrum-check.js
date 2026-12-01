
function spectrum(beta,N=768,J=240){
const S=Array.from({length:J},(_,k)=>Float64Array.from({length:N},(_,i)=>Math.sqrt(2/N)*Math.sin((k+1)*Math.PI*(i+.5)/N)));
const c=Float64Array.from({length:N},(_,i)=>Math.cos(Math.PI*(i+.5)/N)),M=c.map(v=>Math.exp(-beta*(1-v)/2)),v=S[0].map((s,i)=>s*Math.exp(beta*(c[i]-1)));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),v0=dot(v,S[0]),l=S.map((s,j)=>(dot(v,s)/((j+1)*v0))**4);
const apply=f=>{const g=f.map((x,i)=>x*M[i]),h=new Float64Array(N);for(let j=0;j<J;j++){const w=l[j]*dot(S[j],g);for(let i=0;i<N;i++)h[i]+=w*S[j][i];}for(let i=0;i<N;i++)h[i]*=M[i];return h;};
const pow=(start,p)=>{let f=start;for(let it=0;it<45;it++){f=apply(f);if(p){const q=dot(f,p);for(let i=0;i<N;i++)f[i]-=q*p[i];}const n=Math.sqrt(dot(f,f));f=f.map(x=>x/n);}const F=apply(f),U=dot(F,f),err=Math.sqrt(dot(F.map((x,i)=>x-U*f[i]),F.map((x,i)=>x-U*f[i])));return [f,U,err];};
let [g,a,R]=pow(v,null),[f,b,S0]=pow(g.map((s,i)=>s*beta*(1-c[i])),g);
return {beta,ratio:b/a,C:beta*(Math.log(b/a)-2*Math.log(3-2*Math.sqrt(2))),residual:Math.max(R,S0)};
}
console.log([16,32,64,128,256,512].map(b=>spectrum(b)));
