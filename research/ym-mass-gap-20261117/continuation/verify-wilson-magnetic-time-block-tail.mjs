// Structural checks, not a simulation of the physical transfer.
const check=(c,m)=>{if(!c)throw Error(m)};
let guards=0,tilings=0,dup=0,rp=0,part=0;
for(const ratio of [2,2.01,3.999999,4,4.01,5,8,11,18,64,129,512]){
 const M=2**Math.floor(Math.log2(ratio)),cell=ratio/M;
 check(M>=2&&Number.isInteger(Math.log2(M))&&1<=cell&&cell<2,"native period");guards++;
 for(const n of [2,4,8,16])for(const subdiv of [2,3,7,11]){
  const axes=Array.from({length:n},(_,i)=>4*i+(i%2?2:1));
  const heights=Array.from({length:n},(_,i)=>4*i+(i%2?3:1));
  const times=new Set;
  for(let it=0;it<M;it++)for(let j=1;j<subdiv;j++){
    const w=it*subdiv+(it%2?subdiv-j:j);
    check(!times.has(w)&&w%subdiv!==0,"no overlap at site boundary");times.add(w);
  }
  check(new Set(axes).size===n&&new Set(heights).size===n,"disjoint spatial cells");
  check(axes.every((x,i)=>4*i<x&&x+1<4*(i+1))&&heights.every((x,i)=>4*i<x&&x<4*(i+1)),"strict box interior");
  check(times.size===M*(subdiv-1),"all temporal interiors");tilings++;
 }
}
for(const n of [2,4,8,16,32,64,128])for(let origin=0;origin<n;origin++){
 let used=new Set([origin]),begin=origin;
 while(used.size<n){
  const mirror=[...used].map(i=>(2*begin-1-i+2*n)%n);
  check(mirror.every(i=>!used.has(i)),"dyadic intervals disjoint");
  begin=(begin-used.size+n)%n;
  used=new Set([...used,...mirror]);dup++;
 }
 check(used.size===n,"dyadic dissemination");
}
// An independent conditional-through-sites toy control.
for(const n of [4,8,12])for(const beta of [0,0.1,0.42,1.2])for(const lam of [0.1,0.4,1]){
 let Z=0,A=0,D=0,LR=0,LL=0,RR=0;
 for(let s=0;s<(1<<n);s++){
  const spin=i=>(s&(1<<((i+n)%n)))?1:-1;
  let w=0,bad=0;for(let i=0;i<n;i++)w+=spin(i)*spin(i+1);
  for(let i=1;i<n;i+=2)bad+=(1-spin(i))/2;
  const p=Math.exp(beta*w), left=Math.exp(lam*(1-spin(1))/2),right=Math.exp(lam*(1-spin(n-1))/2);
  Z+=p;A+=p*left;D+=p*Math.exp(lam*bad);
  const G=left*(1+0.1*(1-spin(0))),H=1+0.1*(1+spin(n-1));
  LR+=p*G*H;
  LL+=p*left*right*(1+0.1*(1-spin(0)))**2;
  RR+=p*(1+0.1*(1+spin(1)))*(1+0.1*(1+spin(n-1)));
 }
 check((LR/ Z)**2<=(LL/Z)*(RR/Z)+1e-10,"site-reflection Cauchy-Schwarz");rp++;
 if(n!==12){check(A/Z<=(D/Z)**(2/n)+1e-10,"chessboard root");part++;}
}
console.log(JSON.stringify({originalPeriodChoices:guards,strictInteriorTilings:tilings,dyadicDuplications:dup,siteReflectionTests:rp,normalizedDisseminations:part}));
