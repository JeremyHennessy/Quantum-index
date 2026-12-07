const ck=(x,w)=>{if(!x)throw Error(w)};let count=0;
const R=17-12*Math.sqrt(2),theta=.25;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),Mv=(A,v)=>A.map(a=>dot(a,v));
const pairs=[[0,1],[0,2],[1,2]],w=(a,b)=>pairs.map(([i,j])=>a[i]*b[j]-a[j]*b[i]);
const wedge=A=>pairs.map(([i,j])=>pairs.map(([k,l])=>A[i][k]*A[j][l]-A[i][l]*A[j][k]));
const E=(A,v)=>Math.sqrt(dot(Mv(A,v),Mv(A,v)));
function logproduct(As,a,b) {
 let x=b.slice(),tot=0;
 for(let j=As.length-1;j>=0;j--){x=Mv(As[j],x);ck(x[0]>0,"positive propagated amplitude");tot+=Math.log(x[0]);x=x.map(v=>v/x[0]);}
 ck(dot(a,x)>0,"positive endpoint amplitude");
 return tot+Math.log(dot(a,x));
}
for(const d of [0,1e-5,1e-4,.0005,.001,.002,.004])for(let pattern=0;pattern<16;pattern++){
 for(const n of [4,8,16,32,128,512]){
  const As=Array.from({length:n},(_,j)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,k)=>(i===k?R**i:0)+d*Math.sin((i*7+k*17+j*11+pattern*3)*.52))));
  const Ws=As.map(wedge),a=[1,-.3,.1],b=[1,-.55,-.07],p=[.42,.33,-.09],q=[.66,.12,.08],a2=w(a,p),b2=w(b,q);
  const z=logproduct(As,a,b),num=logproduct(Ws,a2,b2),leading=Math.log(a2[0]*b2[0])+As.reduce((s,m,i)=>s+Math.log(Ws[i][0][0])-2*Math.log(m[0][0]),0);
  ck(Math.abs(num-2*z-leading)<30000*(d+n*d*d+theta**n),"logged relative error at any time");count++;
  if(n<=4){
    const apply=v=>As.reduceRight((x,m)=>Mv(m,x),v);
    const raw=dot(p,apply(q))*dot(a,apply(b))-dot(p,apply(b))*dot(a,apply(q));
    ck(Math.abs(raw/Math.exp(num)-1)<1e-8,"direct centering check");count++;
  }
 }
}
// Exact Schur/eigenvalue arithmetic for the unremovable second-order drift of a fixed block.
for(let k=1n;k<=80n;k++){
 const q=5n*k+1n;const b=3n*k+1n;
 // M=[q,1; 1,b]; unperturbed fixed-reference scale q. Characteristic polynomial at q and q+1.
 const P=x=>(x-q)*(x-b)-1n;
 ck(P(q)<0n&&P(q+1n)>0n,"strict repeated second-order scalar shift");
 ck(b<q&&q-b>=2n,"reference gap");
 count+=2;
}
console.log({tests:count,R});
