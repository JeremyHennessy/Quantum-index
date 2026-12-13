// Exact identities, numerically cross-checked without dependencies.
const ck=(x,m)=>{if(!x)throw new Error(m)}, fact=n=>{let f=1;for(let k=2;k<=n;k++)f*=k;return f};
const choose=(n,k)=>fact(n)/(fact(k)*fact(n-k));
function irwin(n,x){if(x<=0)return 0;if(x>=n)return 1;let s=0;for(let k=0;k<=Math.floor(x);k++)s+=(-1)**k*choose(n,k)*(x-k)**n;return s/fact(n)}
function gaussianR(h,n,w){return irwin(n,((w+1.5)/h+n)/2)-irwin(n,((w-1.5)/h+n)/2)}
function sinc(x){return x===0?1:Math.sin(x)/x}
function kernel(n,t){return (t===0?1.5/Math.PI:Math.sin(1.5*t)/(Math.PI*t))*sinc(t/(2*n))**n}
function simpson(f,a,b,N=12000){let s=f(a)+f(b);const h=(b-a)/N;for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3}
let window=0, transforms=0,tails=0;
for(let n=1;n<=10;n++){
 for(let j=-120;j<=120;j++){
  const w=j/50, f=gaussianR(1/(2*n),n,w);
  ck(f>=-2e-10&&f<=1+2e-10,"compact positive test");
  if(Math.abs(w)<=1)ck(Math.abs(f-1)<2e-10,"majorant");
  if(Math.abs(w)>=2)ck(Math.abs(f)<2e-10,"support");
  window++;
 }
 for(const w of [0,.7,1,1.1,1.4,1.5,1.8,2,2.4]){
  const a=2*simpson(t=>Math.cos(w*t)*kernel(n,t),0,80*n);
  const tail=2/(Math.PI*n)*(2/80)**n;
  ck(Math.abs(a-gaussianR(1/(2*n),n,w))<=tail+8e-7,"Fourier integral");
  transforms++;
 }
 const T=4*n, tail=2*simpson(t=>Math.abs(kernel(n,t)),T,80*n);
 ck(tail<=2**(1-n)/(Math.PI*n)+3e-8,"weighted tail budget");tails++;
}
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const id=[[1,0],[0,1]], tr=M=>M[0][0]+M[1][1];
function pow(T,N){let A=id;while(N>0){if(N%2)A=mul(A,T);T=mul(T,T);N=Math.floor(N/2)}return A}
function getz(b,t,g){return g*(1+Math.exp(-b*t))}
function transfer(L,b,t,g,i){
 const z=getz(b,t,g),x=Math.exp(-b)*Math.sqrt(z),hr=Math.hypot(z-1,2*x),la=(1+z+hr)/2;
 const T=[[1/la,x/la],[x/la,z/la]], Pin=[[1,0],[0,Math.exp(-b)]], W=[[0,0],[0,1]];
 return {red:tr(mul(mul(mul(Pin,pow(T,i)),W),pow(T,L-i)))/tr(mul(Pin,pow(T,L))),perron:(1+(z-1)/hr)/2}
}
function direct(L,b,t,g,i){
 const z=getz(b,t,g);let all=0,sub=0,minExc=Infinity;
 for(let word=0;word<2**L;word++){
  const s=Array.from({length:L},(_,j)=>(word>>j)&1);
  const en=s[0]+s.reduce((v,x,k)=>v+(x!==s[(k+1)%L]),0);
  if(word)minExc=Math.min(minExc,en);
  const q=Math.exp(-b*en)*z**s.reduce((r,s)=>r+s,0);all+=q;sub+=q*s[i];
 }
 ck(minExc===1,"true new ground sector separated");return sub/all;
}
let enumeration=0, limits=0;
for(let L=3;L<=10;L++)for(const b of [.2,.8,1.9,3.4])for(const t of [.07,.5])for(const g of [2,3]){
 const i=Math.floor(L/2), a=transfer(L,b,t,g,i), d=direct(L,b,t,g,i);
 ck(Math.abs(a.red-d)<2e-13,"original tagged finite-volume trace");
 ck(Math.abs(a.red/(2*Math.cosh(b*t/2))-d*Math.exp(-b*t/2)/(1+Math.exp(-b*t)))<2e-13,"true midpoint weighting");
 enumeration++;
}
for(const m of [5,7,9,12,16,20])for(const c of [.5,1,3]){
 const t=Math.exp(-m),b=c*m,a=transfer(512,b,t,2,256),atom=a.red/(2*Math.cosh(b*t/2));
 ck(Math.abs(a.red-a.perron)<1e-12,"positive transfer limit");
 ck(atom>.48&&atom<=.5,"persistent genuinely positive line");limits++;
}
console.log({window,transforms,tails,enumeration,limits});
