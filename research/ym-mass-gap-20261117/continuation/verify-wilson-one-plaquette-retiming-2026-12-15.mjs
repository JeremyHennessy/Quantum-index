// node verify-wilson-one-plaquette-retiming-2026-12-15.mjs
const check=(ok,s)=>{if(!ok)throw Error(s);};
const near=(a,b,t,s)=>check(Math.abs(a-b)<t*Math.max(1,Math.abs(a),Math.abs(b)),[s,a,b]);
function sc(n,x){let s=1,v=1;for(let j=1;j<=120;j++){v*=x*x/(4*j*(n+j));s+=v;if(v<1e-17*s)break;}return s;}
const iRatio=(n,x)=>x*sc(n+1,x)/(2*(n+1)*sc(n,x));
function I(n,x){let p=1;for(let i=1;i<=n;i++)p*=x/(2*i);return p*sc(n,x);}
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mul=(a,b)=>mat(a.length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0));
const sub=(a,b)=>mat(a.length,(i,j)=>a[i][j]-b[i][j]);
const M=(i,j,x)=>I(Math.abs(i-j),x)-I(i+j+2,x);
const quadrature=(i,j,x)=>{let v=0;for(let s=0;s<256;s++){const t=Math.PI*(s+.5)/256;v+=Math.exp(x*Math.cos(t))*Math.sin((i+1)*t)*Math.sin((j+1)*t);}return v/128;};
const bRat=(n,b)=>iRatio(n+1,b)**4;
const D=(n,b)=>4*(n/b+iRatio(n+1,b)-iRatio(1,b));
let nativeEntries=0,commutators=0,asymptotics=0,zeroControls=0;
for(const b of [.7,2,5])for(const x of [-1.4,-.25,.25,1.4]){
 const m=16,bs=[1];for(let n=0;n<m-1;n++)bs.push(bs[n]*bRat(n,b));
 const W=mat(m,(i,j)=>Math.abs(i-j)===1?.5:0);
 const A=mat(m,(i,j)=>quadrature(i,j,x/2));
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   near(A[i][j],M(i,j,x/2),1e-13,"Haar integration");nativeEntries++;
 }
 const T=mul(A,mul(mat(m,(i,j)=>i===j?bs[i]:0),A));
 const beta=mul(A,mul(mat(m,(i,j)=>i===j?bs[i]*D(i,b):0),A));
 const wT=mul(W,T),Tw=mul(T,W), kap=mat(m,(i,j)=>(wT[i][j]+Tw[i][j])/2);
 for(const [P,u,v] of [[kap,1,0],[beta,0,1]]){
   const full=sub(mul(T,P),mul(P,T));const Ai=mat(m,(i,j)=>M(i,j,-x/2));
   const reduced=mul(Ai,mul(full,Ai));
   const middle=mat(m,(i,j)=>bs[i]*bs[j]*M(i,j,x));
   const first=sub(mul(middle,W),mul(W,middle));
   for(let i=0;i<5;i++)for(let j=0;j<5;j++){
      near(reduced[i][j],u*first[i][j]/2+v*middle[i][j]*(D(j,b)-D(i,b)),2e-12,"congruence");commutators++;
   }
 }
 for(const n of [640,2560,10240]){
   const K=(M(n,n,x)/bRat(n,b)+bRat(n+1,b)*M(n,n+2,x)-M(n-1,n+1,x)/bRat(n-1,b)-bRat(n,b)*M(n+1,n+1,x))/4;
   const E=M(n,n+1,x)*(4/b+4*(iRatio(n+2,b)-iRatio(n+1,b)));
   near(K/n**4,((2/b)**4)*(I(0,x)-I(2,x))/4,0.02,"magnetic asymptotic");
   near(E,4*I(1,x)/b,4e-4,"electric asymptotic");asymptotics+=2;
 }
 check(M(2,3,0)===0,"zero magnetic coupling gives diagonal electric mark");zeroControls++;
}
console.log(JSON.stringify({nativeEntries,commutators,asymptotics,zeroControls}));
