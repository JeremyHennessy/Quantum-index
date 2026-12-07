
let tested=0;const ok=(x,m)=>{if(!x)throw Error(m);tested++};
function spectrum(h,g,defects){
 const p=Array(h).fill(g);
 for(const [j,a] of defects)p[j]=g/a;
 const D=Array.from({length:h-1},(_,i)=>p[i]+p[i+1]);
 function count(x){let q=D[0]-x,n=0;for(let i=0;i<D.length;i++){
   if(i)q=D[i]-x-p[i]**2/q;
   if(Math.abs(q)<1e-20)q=-1e-20;
   n+=q<0;
 }return n}
 return D.map((_,j)=>{
  let l=0,u=4*Math.max(...p)+1;for(let k=0;k<48;k++){const m=(l+u)/2;if(count(m)>j)u=m;else l=m;}return (l+u)/2;
 });
}
const z0=(j,h,g)=>4*g*Math.sin(Math.PI*j/(2*h))**2;
const stat=(z,N,g)=>{
 const h=z.length+1,eps=z.map(y=>2*Math.asinh(Math.sqrt(y)/2)),b=eps.map(x=>Math.exp(-N*x)),d=eps.map(x=>-Math.expm1(-N*x));
 const a=N/h,X=Math.min(32,Math.PI/a),J=160;let Z=0;
 const accum=z.map(()=>0);
 for(let k=0;k<J;k++){
  const x=(k+.5)*X/J,S=4*Math.sin(a*x/2)**2, v=z.map((_,j)=>1+b[j]*S/d[j]**2);
  const w=Math.exp(Math.log(S)-v.reduce((s,x)=>s+Math.log(x),0));Z+=w;
  v.forEach((q,j)=>accum[j]+=w/q);
 }
 let W0=0,W1=0,W2=0;
 z.forEach((x,j)=>{
  const G=(2+4*accum[j]/Z)/d[j]**2,w=b[j]*Math.tanh(eps[j]/2)**2*G/((h-1)*256*eps[j]**5);
  W0+=w;W1+=w*x;W2+=w*x*x;
 });
 return [W2-W1*W1/W0,W2,W1/W0];
};
let details=[];
for(const h of [32,256,1024])for(const g of [2,5]){
 for(const defs of [[[0,4]],[[Math.floor(h/2),.25]],[[0,4],[Math.floor(h/2),.25],[h-1,2]]]){
  const z=spectrum(h,g,defs),r=defs.length;
  for(let j=1;j<h;j++){
   ok(z[j-1]>=.25*z0(j,h,g)-1e-11&&z[j-1]<=4*z0(j,h,g)+1e-11,"bounded ellipticity");
   if(j>r)ok(z[j-1]>=z0(j-r,h,g)-1e-11,"Sturm lower interlacing");
   if(j+r<h)ok(z[j-1]<=z0(j+r,h,g)+1e-11,"Sturm upper interlacing");
  }
  for(const N of [2,4]){
   const d=stat(z,N,g),u=stat(z.map((_,i)=>z0(i+1,h,g)),N,g);
   ok(Math.abs(d[0]-u[0])*N*N<.011,"bounded cost correction");
   if(h>=256)details.push([h,g,N,r,d[0],(d[0]-u[0])*N*N]);
  }
 }
}
console.log({checks:tested,maxScaledDifference:Math.max(...details.map(x=>Math.abs(x[5]))),examples:details.slice(-6)});
