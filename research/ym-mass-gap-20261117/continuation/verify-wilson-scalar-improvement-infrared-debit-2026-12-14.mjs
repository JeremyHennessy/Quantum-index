const assert=(x,m)=>{if(!x)throw Error(m)};
const P=1000003n, M=x=>(x%P+P)%P;
function inv(a){let n=P-2n,r=1n;for(a=M(a);n;n>>=1n,a=M(a*a))if(n&1n)r=M(r*a);return r;}
function B(n,k){let r=1n;for(let j=1n;j<=k;j++)r=r*(n-k+j)/j;return r;}
let coeff=1n, nCoe=0;const c=[];
for(let j=1n;j<=24n;j++){
 const d=M((j%2n?2n:-2n)*inv(j*j*B(2n*j,j)));
 assert(d===coeff,'coefficient recurrence');
 coeff=M(-coeff*j*j*inv((2n*j+2n)*(2n*j+1n))); nCoe++;
 if(j<=7n)c.push((j%2n?2:-2)/Number(j*j*B(2n*j,j)));
}
const poly=(z,m)=>c.slice(0,m).reduce((s,d,i)=>s+d*z**(i+1),0);
const clocks=(w,K,A,m)=>[poly(4*Math.sinh(A[0]*w/2)**2,m)/A[0]**2,...K.map((k,i)=>poly(-4*Math.sin(A[i+1]*k/2)**2,m)/A[i+1]**2)].reduce((x,y)=>x+y,0);
let stencil=0, leading=0, difference=0;
for(const [w,K] of [[1.2,[.2,.3,.4]],[Math.sqrt(1.61),[.8,.9,.4]],[1.3,[1.2,.5,0]],[1.1,[1.1,0,0]]]){
 const s=w*w-K.reduce((t,k)=>t+k*k,0);
 for(const a of [.12,.18,.24,.36])for(let m=1;m<=6;m++){
  const A=[a,a*.8,a*1.14,a*.9];
  assert(Math.abs(clocks(w,K,A,m)-s)<3*a**(2*m)+2e-15,'true clocks');
  stencil++;
  const a0=A[0], wp=A.map(x=>x/a0);
  const expected=-c[m]*(w**(2*m+2)+(-1)**(m+1)*K.reduce((r,k,i)=>r+wp[i+1]**(2*m)*k**(2*m+2),0));
  const error=clocks(w,K,A,m)-s;
  assert(Math.abs(error-expected*a**(2*m))<=2*a**(2*m+2)+2e-15,'leading defect');
  leading++;
  const z=4*Math.sinh(A[0]*w/2)**2;
  // independently obtain D_t^j from its centered binomial time translates
  for(let j=1;j<=Math.min(m,4);j++){
   let raw=0;for(let l=-j;l<=j;l++)raw+=(-1)**(j-l)*Number(B(BigInt(2*j),BigInt(j+l)))*Math.exp(l*A[0]*w);
   assert(Math.abs(raw-z**j)<6e-14,'independent translated stencil');difference++;
  }
 }
}
let shell=0;
for(const alpha of [.51,.75,1,1.7,2.4])for(const a of [.125,.25,.5])for(let m=1;m<=5;m++){
 const e=a**(2*m), eta=a**(4*m/(2.5-alpha)), s0=1;
 const exactAA=alpha*(1-eta**(alpha-.5))/(alpha-.5);
 const exactBB=alpha*e*e*(eta**(alpha-2.5)-1)/(2.5-alpha);
 assert(exactAA<=alpha/(alpha-.5)+1e-13 && exactBB<=alpha/(2.5-alpha)+1e-12,'weighted budget at diagonal threshold');
 shell++;
}
console.log(JSON.stringify({exactCoefficients:nCoe,stencil,leading,difference,shell}));
