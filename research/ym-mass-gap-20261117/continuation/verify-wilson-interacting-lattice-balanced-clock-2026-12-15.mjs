// Node fixture: exact independent Bernoulli enumeration and noncommuting algebra.
const ass=(ok,x)=>{if(!ok)throw Error(JSON.stringify(x))};
const close=(a,b,t=1e-11)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
const prod=a=>a.reduce((v,x)=>v*x,1);
let enumerated=0,longProducts=0,matrixCases=0;
for(let n=1;n<=10;n++)for(let q=0;q<=12;q++){
 const p=Array.from({length:n},(_,i)=>((q+5*i+q*i)%15)/16), S0=prod(p.map(v=>1-v));
 const S1=p.reduce((a,x,i)=>a+x*prod(p.map((v,j)=>j===i?1:1-v)),0);
 let by=0;
 for(let mask=0;mask<(1<<n);mask++){
  let k=0,w=1;for(let i=0;i<n;i++){if(mask&(1<<i)){k++;w*=p[i];}else w*=1-p[i];}
  if(k>=2)by+=w;
 }
 ass(close(by,1-S0-S1),[n,q,by,S0,S1]);
 ass(by<=2.1*(1-S0)**2+1e-14,[n,q,"quadratic"]);
 enumerated++;
}
const ampl=[];
for(const n of [8,16,64,128,1024,4096]){
 const p=1/(50*n), D=-Math.expm1(n*Math.log1p(-p)), P1=n*p*Math.exp((n-1)*Math.log1p(-p)), P2=D-P1;
 ass(P2>=D*D*.4&&P2<=D*D*.55,[n,D,P1,P2]);
 ampl.push(P2/(n*p*p));longProducts++;
}
ass(ampl.at(-1)>1000,"coherent multiplicity control");
const m=4,M=f=>Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>f(i,j))),
 mul=(a,b)=>M((i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0)),
 add=(a,b)=>M((i,j)=>a[i][j]+b[i][j]), neg=a=>M((i,j)=>-a[i][j]),
 sub=(a,b)=>add(a,neg(b)), scale=(a,x)=>M((i,j)=>a[i][j]*x),
 I=M((i,j)=>+(i===j)), norm=a=>Math.hypot(...a.flat());
const ex=(V,s)=>{let a=I,u=I;for(let j=1;j<22;j++){u=scale(mul(u,V),s/j);a=add(a,u);}return a;};
for(const a of [.2,.08,.03,.007])for(const z of [.4,1.3,2.2]){
 const V=M((i,j)=>i===j?z*i/4:Math.sin(i+j+1)*z/3);
 const A=ex(V,a/2), Ai=ex(V,-a/2), K=M((i,j)=>i===j?Math.exp(-a*i):0), D=sub(I,K), T=mul(A,mul(K,A));
 const DA=mul(D,A), Y=sub(I,T), diff=sub(A,Ai);
 ass(norm(sub(DA,add(diff,mul(Ai,Y))))<1e-13,["first",a,z]);
 ass(norm(sub(mul(D,DA),add(mul(DA,Y),mul(D,mul(diff,T)))))<1e-13,["second",a,z]);
 const H=mul(A,mul(sub(D,mul(D,D)),A)), J=sub(scale(H,1/a),scale(add(mul(V,T),mul(T,V)),.5));
 const R=add(scale(mul(A,mul(neg(mul(D,D)),A)),1/a),add(scale(sub(sub(mul(A,A),I),scale(V,a)),1/a),scale(add(mul(V,Y),mul(Y,V)),.5)));
 ass(norm(sub(sub(J,scale(Y,1/a)),R))<1e-12,["source",a,z]);
 matrixCases++;
}
console.log(JSON.stringify({enumerated,longProducts,matrixCases,amplification:ampl}));
