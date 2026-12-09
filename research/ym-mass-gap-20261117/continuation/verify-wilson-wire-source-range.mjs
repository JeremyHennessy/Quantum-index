const ck=(x,m)=>{if(!x)throw Error(m);};
const star=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[
 a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const Q=(...xs)=>xs.map(BigInt);
const U=[Q(6,8,0,0),Q(5,5,-5,5),Q(0,0,0,10)], V=[Q(8,0,6,0),Q(0,10,0,0),Q(5,-5,5,5)];
const basis=Array.from({length:4},(_,k)=>Q(...Array.from({length:4},(_,i)=>+(i===k))));
const product=(tuple,word)=>word.reduce((acc,j)=>mul(acc,j>0?tuple[j-1]:star(tuple[-j-1])),Q(1,0,0,0));
const neg=q=>q.map(x=>-x);
const char=(a,b)=>4n*a[0]*b[0];
let wordChecks=0,actionTraceChecks=0;
for(let r=0;r<100;r++){
 const word=Array.from({length:1+(r%9)},(_,i)=>((r*31+i*i+17*i)%3+1)*((r>>>(i%6))&1?-1:1));
 const A=product(U,word),B=product(V,word);
 ck(basis.reduce((acc,e,i)=>acc+mul(mul(A,e),star(B))[i],0n)===char(A,B),"direct real SO4 trace");actionTraceChecks++;
 for(let mask=0;mask<8;mask++){
  const flip=tuple=>tuple.map((q,i)=>mask>>i&1?neg(q):q);
  ck(char(product(flip(U),word),product(flip(V),word))===char(A,B),"common center flip");
  ck(char(product(flip(V),word),product(flip(U),word))===char(A,B),"orientation reversal/swap");
  wordChecks+=2;
 }
}
let incidenceChecks=0;
for(const lens of [[3,3,3,4],[3,4,5,6],[4,4,4,8]]){
 const vol=lens.reduce((p,x)=>p*x,1);
 const dims=lens.map((_,i)=>lens.slice(0,i).reduce((p,x)=>p*x,1));
 const sh=(u,i)=>Math.floor(u/dims[i])%lens[i]===lens[i]-1?u-(lens[i]-1)*dims[i]:u+dims[i];
 const e=(u,i)=>4*u+i, faces=[];
 for(let u=0;u<vol;u++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
  faces.push({u,j,p:[e(u,i),e(sh(u,i),j),e(sh(u,j),i),e(u,j)]});
 for(let t=0;t<lens[3];t++)for(let u=t*dims[3];u<(t+1)*dims[3];u++)for(let j=0;j<3;j++){
   const du=e(u,j),dv=e(sh(u,3),j);
   const affected=faces.filter(({p})=>p.includes(du)!==p.includes(dv));
   ck(affected.filter(f=>f.j!==3).length===8,"two spatial boundaries");
   ck(affected.filter(f=>f.j===3).length===2,"only two exterior time plaquettes");
   ck(!affected.some(f=>f.j===3&&Math.floor(f.u/dims[3])===t),"marked slab cancellation");
   incidenceChecks++;
 }
}
let weightChecks=0;
for(let a=1n;a<=10n;a++)for(let b=1n;b<=10n;b++)for(let x=-2n;x<=2n;x++)for(let y=-2n;y<=2n;y++){
 const s=a+b,mu=a*x+b*y;
 const leftover=a*(s*x-mu)**2n+b*(s*y-mu)**2n;
 ck(leftover===a*b*s*(x-y)**2n,"exact original weighted pair residual");
 // verify the mean is the optimum on a coarse rational grid without relying on the residual formula.
 for(let k=-6n;k<=6n;k++)ck(a*(s*x-k*s)**2n+b*(s*y-k*s)**2n>=leftover,"independent constant competitor");
 weightChecks++;
}
console.log(JSON.stringify({wordChecks,actionTraceChecks,incidenceChecks,weightChecks}));
