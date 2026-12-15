// Independent continued fractions and positive-frequency matrix fixture.
const ok=(a,x)=>{if(!a)throw Error(JSON.stringify(x))};
const norm=x=>Math.sqrt(x.reduce((a,v)=>a+v*v,0));
let count=0,tail=0,largest=0,fixtures=0,wrongMin=Infinity;
for(const b of [1,2,7,24,96,384,1536,6144]){
 const N=Math.ceil(3*b+1400),rat=Array(N+1).fill(0);
 for(let m=N-1;m>=1;m--)rat[m]=b/(2*(m+1)+b*rat[m+1]);
 for(let m=2;m<=1000;m++){
  const c=m*m-1, v=m-1+b*(rat[m]-rat[1]), d=Math.abs(v-c/(2*b))*b*b/(c*c);
  ok(d<3,[b,m,v,d]);largest=Math.max(largest,d);count++;if(m>=Math.sqrt(b))tail++;
 }
}
// For the positive orientation compare with the actual original-period norm.
// Common energies deliberately run from near vacuum to deeply thermal-suppressed.
for(const a of [.004,.019,.2,.9])for(const B of [.5,1,4])for(const s of [1,2,3,4]){
 const L=11,E=Array.from({length:L},(_,i)=>s*(i*i+i/29)),G=E.map(e=>Math.exp(-B*e)),Z=G.reduce((x,y)=>x+y);
 const e=(i,j)=>Math.sin((i+1)*(j+2)*s)+Math.cos(i+j/9);
 const tau=E.map(x=>Math.exp(-a*x)),wp=[],ref=[],lhs1=[],lhs2=[],wrong=[];
 for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
  const p=Math.sqrt(G[i]/Z),q=Math.exp(-a*(E[j]-E[i])),v=e(j,i),w=e(i,j);
  const native=(q*v+w)/2; wp.push(p*native);wrong.push(p*(v+w/q)/2);
  lhs1.push(p*v);lhs2.push(p*w);ref.push((1+q)/2);
  ok(Math.abs(tau[j]/tau[i]-q)<1e-11||!tau[j],"clock orientation");
 }
 ok(norm(wp)<=(norm(lhs1)+norm(lhs2))/2+1e-13,[a,B,s,"original norm"]);
 ok(Math.min(...ref)>=.5&&Math.max(...ref)<=1,"de-anchoring");
 const bad=norm(wrong)/((norm(lhs1)+norm(lhs2))/2);wrongMin=Math.min(wrongMin,bad);fixtures++;
}
console.log(JSON.stringify({count,tail,largest,fixtures,wrongMin}));
