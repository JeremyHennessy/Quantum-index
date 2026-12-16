const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), norm=a=>Math.hypot(...a);
const proj=(a,S)=>a.map((v,i)=>v-dot(a,S)*S[i]/dot(S,S));
const L=t=>t===0?0:1/Math.tanh(t)-1/t;
let checks=0;
for(let j=1;j<=64;j++){
 const t=j/16, N=8192; let z=0,w=0;
 for(let i=0;i<N;i++){const x=-1+(2*i+1)/N,e=Math.exp(t*x);z+=e;w+=x*e;}
 if(Math.abs(w/z-L(t))>8e-8 || L(t)>Math.min(1,t/3))throw Error("sphere");
 checks+=2;
}
for(const beta of [128,1024,8192,65536,1048576]){
 const a=1/Math.sqrt(beta),c=Math.sqrt(1-2/beta);
 const S=[2*c,2*a,0,0],K=[4+2*c,2*a,0,0],u=K.map(x=>x/norm(K));
 const p=proj(u,S),d=proj([Math.cos(a)-1,Math.sin(a),0,0],S),r=2*a,t=beta*r*norm(d)/2;
 const M=r*L(t)*dot(p,d)/norm(d);
 if(Math.abs(beta*M+4*L(1)/3)>2/beta)throw Error("coherent drift");
 checks++;
}
// Independent retained total-covariance fixture with common hidden means.
for(let j=1;j<65;j++){
 const q=j/65, m=h=>[0.2+0.4*h,0.1-0.3*h];
 let fx=0,fy=0,fxy=0;
 for(const h of [0,1])for(const x of [-1,1])for(const y of [-1,1]){
  const [a,b]=m(h),w=(h?q:1-q)*(1+x*a)*(1+y*b)/4;fx+=w*x;fy+=w*y;fxy+=w*x*y;
 }
 if(Math.abs(fxy-fx*fy-q*(1-q)*0.4*(-0.3))>1e-14)throw Error("retained covariance");
 checks++;
}
console.log(checks+" formula and coherent-control checks");
