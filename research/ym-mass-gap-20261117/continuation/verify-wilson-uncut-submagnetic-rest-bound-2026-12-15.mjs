// Exact finite characteristic audit of the five-order cohomology and source signs.
// A fixture for algebra only, not a finite-dimensional truncation used in the proof.
const p=65521, h=5, n=4, k=[0,0,3,7];
const mod=x=>((x%p)+p)%p;
const inv=x=>{let a=mod(x),r=1;for(let e=p-2;e;e>>=1,a=mod(a*a))if(e&1)r=mod(r*a);return r;};
const Z=()=>new Array(n*n).fill(0), M=f=>Z().map((_,ij)=>f(ij/n|0,ij%n));
const F=()=>Array.from({length:h+1},Z), plus=(a,b)=>a.map((x,i)=>mod(x+b[i])), sc=(a,c)=>a.map(x=>mod(x*c));
const prod=(a,b)=>M((i,j)=>mod(k.reduce((r,_,u)=>r+a[i*n+u]*b[u*n+j],0)));
const cc=(a,b)=>plus(prod(a,b),sc(prod(b,a),-1));
const E=a=>M((i,j)=>k[i]===k[j]?a[i*n+j]:0), off=a=>plus(a,sc(E(a),-1));
const I=a=>M((i,j)=>k[i]===k[j]?0:mod(a[i*n+j]*inv(k[i]-k[j])));
const assert=(x,msg)=>{if(!x)throw Error(msg);};
const zero=a=>a.every(x=>x===0), eq=(a,b)=>zero(plus(a,sc(b,-1)));
const diag=M((i,j)=>i===j?k[i]:0);
const conj=(B,A,d)=>B.map((b,i)=>{
  let r=b.slice(), c=1;
  for(let l=1;l*d<=i;l++){c=mod(c*inv(l));let x=B[i-l*d];for(let j=0;j<l;j++)x=cc(A,x);r=plus(r,sc(x,c));} return r;
});
const commSeries=(C,B)=>C.map((_,i)=>C.slice(0,i+1).reduce((a,c,j)=>plus(a,cc(c,B[i-j])),Z()));
const shifted=W=>[Z(),...W.slice(0,h)];
let verified=0, wrongSign=0, droppedResonance=0;
for(let seed=1;seed<=31;seed++){
  const w=M((i,j)=>mod((seed+2)*(i+j+3)+i*j*(seed+5)+((i-j)**2+1)*(seed*seed+1)));
  let H=F(), W=F(); H[0]=diag;H[1]=sc(w,-1);W[0]=w;
  let A1;
  for(let d=1;d<=h;d++){const A=I(H[d]);if(d===1)A1=A;
    assert(eq(cc(diag,A),off(H[d])),'cohomology');
    assert(zero(plus(A,M((i,j)=>A[j*n+i]))),'anti-Hermitian');
    H=conj(H,A,d);W=conj(W,A,d);
  }
  const D=H.map((a,i)=>i===0?Z():a);
  assert(D.every(a=>zero(off(a))),'all retained degrees diagonal in K');
  const T=shifted(W).map((a,i)=>plus(a,D[i]));
  assert(zero(E(T[1])),'first-order cancellation');
  assert(eq(H[2],sc(E(cc(A1,off(w))),-inv(2))),'second-order sign');
  assert(eq(E(T[2]),sc(H[2],-1)),'native source retains negative D2');
  if(!zero(H[2]))wrongSign++;
  if(!zero(E(w)))droppedResonance++;
  const solve=C=>{let Y=F();for(let i=1;i<=h;i++){
    let r=C[i];for(let j=1;j<=i;j++)r=plus(r,sc(cc(D[j],Y[i-j]),-1));Y[i]=I(r);
  }return Y;};
  const Y=solve(T.map(off)), X=solve(Y);
  assert(commSeries(H,Y).every((c,i)=>eq(c,off(T[i]))),'first inverse');
  assert(commSeries(H,X).every((c,i)=>eq(c,Y[i])),'second inverse');
  assert(commSeries(H,F().map((a,i)=>i===0?diag:a)).every(zero),'dressed conserved quantity');
  verified++;
}
assert(wrongSign===31&&droppedResonance===31,'adversarial nonzero controls');
const powers=(b,e)=>[2,4*b,3*Math.min(0,1-b)].reduce((a,c)=>a+c,0);
for(let j=10;j<=20;j++){
 const b=j/10, reach=3*Math.min(0,1-b);
 const exponents=[powers(b),12+reach,14-2*b+reach,12+2*b+reach];
 assert(exponents.every(e=>e>=5-b),'shell exponent window');
}
console.log(JSON.stringify({matrix_cases:verified,nonzero_sign_controls:wrongSign,nonzero_resonance_controls:droppedResonance,exponent_cases:11}));
