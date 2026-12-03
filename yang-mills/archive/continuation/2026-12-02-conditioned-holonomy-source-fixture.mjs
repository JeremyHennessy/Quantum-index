/* Charged angular magnetic derivative and optimal temporal mismatch fixture. */
const assert=(v,m)=>{if(!v)throw Error(m);};let tests=0;
for(const T of [3,4,7,12,30])for(const theta of [.3,.6,1.1,2.8]){
 for(const k of [.02,.3,2,8]){
  let sum=0;for(let j=0;j<T;j++)sum+=k/(k+4*Math.sin((2*Math.PI*j+2*theta)/(2*T))**2);
  const w=Math.acosh(1+k/2),f=k*T*Math.sinh(T*w)/(2*Math.sinh(w)*(Math.cosh(T*w)-Math.cos(2*theta)));
  assert(Math.abs(sum-f)<2e-11,"anisotropy derivative");
  tests++;
 }
 for(const g of [-2,-.1,0,1.6,3]){
  const y=(Array.from({length:T},(_,j)=>j*g/T));
  let s=0,total=0;
  for(let j=0;j<T-1;j++){const d=y[j+1]-y[j];total+=d;s+=d*d/2;}
  const d=y[0]-y[T-1]+g;total+=d;s+=d*d/2;
  assert(Math.abs(total-g)<1e-12&&Math.abs(s-g*g/(2*T))<1e-12,"minimal mismatch bridge");
  tests++;
 }
}
console.log(tests+" charged observable and neutral shift checks passed");
