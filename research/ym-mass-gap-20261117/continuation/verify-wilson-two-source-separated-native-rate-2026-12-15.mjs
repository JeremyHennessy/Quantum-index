// Independent continued fractions and two-insertion finite-spectrum controls.
const aok=(a,x)=>{if(!a)throw Error(JSON.stringify(x));};
const near=(x,y,e=1e-11)=>Math.abs(x-y)<=e*Math.max(1,Math.abs(x),Math.abs(y));
let labels=0,largest=0,matrix=0,mean=0,slopes=0;
for(const b of [1,2,7,24,96,384,1536,4096]){
 const N=Math.ceil(3*b+1400),rat=Array(N+1).fill(0);
 for(let m=N-1;m>=1;m--)rat[m]=b/(2*(m+1)+b*rat[m+1]);
 for(let m=2;m<=1000;m++){
  const c=m*m-1, v=m-1+b*(rat[m]-rat[1]), d=Math.abs(v-c*(1+1/b)/(2*b))*(b/c)**3;
  aok(d<3,[b,m,v,d]);largest=Math.max(largest,d);labels++;
 }
}
for(const B of [.7,1.2,2.8])for(const g of [1,2,3]){
 let prev;
 for(const N of [12,24,48,96]){
  const a=B/N, l=N/3-1, s=(l+1)*a, n=7;
  const E=Array.from({length:n},(_,i)=>g*(i*i/3+i/19));
  const t=E.map(e=>Math.exp(-a*e)), p=E.map(e=>Math.exp(-B*e)), Z=p.reduce((a,b)=>a+b);
  const H=(i,j)=>Math.cos(i+j+.3), F=(i,j)=>Math.sin(i+j+.7);
  const R=(i,j)=>(i-j)*Math.cos(i+j+.2),S=(i,j)=>(i-j)*Math.sin(i+j+.17);
  const Q=(i,j)=>Math.sin(i+j+.24),U=(i,j)=>Math.cos(i+j+.25);
  const proxy=(i,j,h,r,q)=>h(i,j)+a*(t[i]-t[j])/(t[i]+t[j])*r(i,j)+a*a*q(i,j);
  let native=0,mix=0,target=0,rawMean=0,proxMean=0;
  const sx=(i,j,v)=>p[i]*Math.exp(-v*(E[j]-E[i]));
  for(let i=0;i<n;i++){
   const dpi=proxy(i,i,H,R,Q), wi=t[i]*dpi;
   rawMean+=t[i]**(N-1)*wi/Z;proxMean+=p[i]*dpi/Z;
   for(let j=0;j<n;j++){
    const p1=proxy(i,j,H,R,Q),p2=proxy(i,j,F,S,U),m=(t[i]+t[j])/2;
    native+=t[i]**(N-2-l)*t[j]**l*m*m*p1*p2/Z;
    mix+=(sx(i,j,s-a)+2*sx(i,j,s)+sx(i,j,s+a))*p1*p2/(4*Z);
    target+=sx(i,j,s)*H(i,j)*F(i,j)/Z;
   }
  }
  aok(near(native,mix)&&near(rawMean,proxMean),[B,g,N,native,mix,rawMean,proxMean]);
  const err=Math.abs(native-target);
  if(prev!==undefined){aok(err<prev*.42,[B,g,N,err,prev]);slopes++;}
  prev=err;matrix++;mean++;
 }
}
console.log(JSON.stringify({labels,largest,matrix,mean,slopes}));
