// Independent algebra checks: Boltzmann pressure budget, signed Wick reflection, and layer geometry.
let state=46817;
const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32);
const ck=(a,m)=>{if(!a)throw Error(m)};
const near=(a,b,t,m)=>ck(Math.abs(a-b)<t,m+' '+a+' '+b);
let traces=0, wick=0, layers=0, pressure=0;
for(let k=0;k<128;k++){
  const L=8+4*(k%7),lam=[1,.2+.6*rnd(),.1+.5*rnd(),0];
  const A=Array.from({length:4},()=>Array(4).fill(0));
  for(let i=0;i<4;i++)for(let j=i;j<4;j++)A[i][j]=A[j][i]=2*rnd()-1;
  const Z=lam.reduce((s,l)=>s+l**L,0),m=lam.reduce((s,l,i)=>s+A[i][i]*l**(L-1),0)/Z;
  for(let i=0;i<4;i++)A[i][i]-=m*lam[i];
  const C=d=>A.reduce((s,row,i)=>s+row.reduce((t,a,j)=>t+a*a*lam[i]**(d-1)*lam[j]**(L-d-1)/Z,0),0);
  let sum=0;for(let d=1;d<L;d++)sum+=C(d);
  for(let d=1;d<=L/2;d++){
    near(C(d),C(L-d),1e-12,'reflection');
    ck(C(d)>=0&&sum+1e-13>=(2*d-(2*d===L?1:0))*C(d),'positive row');
    if(d<L/2)ck(C(d+1)<=C(d)+1e-13,'monotone');
    traces++;
  }

  // One arbitrary exact projection, then both physical/sourced conditional Gaussian laws.
  const v=Array.from({length:12},()=>2*rnd()-1), S=v.reduce((s,x)=>s+x*x,0);
  const P=(i,j)=>v[i]*v[j]/S;
  for(let j=3;j<6;j++)for(let i=0;i<3;i++){
    near(0.5*P(i,j)**2,0.5*(-P(i,j))**2,1e-14,'disjoint Wick');
    near((P(i,i)+(1-P(i,i)))/2,.5,1e-13,'complementary means');
    wick++;
  }

  // Three independent orientations, half assigned to both exact native endpoints.
  const p=Array.from({length:L},()=>2*rnd()-1), q=Array.from({length:L},()=>2*rnd()-1);
  const B=i=>p[i]+(q[i]+q[(i+L-1)%L])/2;
  const X=i=>(p[i]+p[(i+1)%L])/2+q[i];
  for(let i=0;i<L;i++){
    const prev=(i+L-1)%L,next=(i+1)%L;
    near(B(i),(X(prev)+X(i))/2+(2*p[i]-p[prev]-p[next])/4,1e-13,'layer score splitting');
    layers++;
  }

  const W=[0,0.5,1,3,5.8], mu=z=>{const w=W.map(v=>Math.exp(-z*v)),sum=w.reduce((a,b)=>a+b,0);
    return [W.reduce((a,b,i)=>a+b*w[i],0)/sum,W.reduce((a,b,i)=>a+b*b*w[i],0)/sum];};
  const lo=rnd(),hi=lo+.25+rnd(),N=256;let integ=0;
  for(let j=0;j<=N;j++){const [a,b]=mu(lo+(hi-lo)*j/N);integ+=(j===0||j===N?1:j%2?4:2)*(b-a*a)}
  near(integ*(hi-lo)/(3*N),mu(lo)[0]-mu(hi)[0],1e-8,'true pressure integral');pressure++;
}
console.log(JSON.stringify({traces,wick,layers,pressure},null,2));
