// Exact Clebsch selection and integer thermal-pair algebra; numerical Wilson convergence corroboration.
const assert=(x,m)=>{if(!x)throw Error(JSON.stringify(m))};
let characters=0,pairedAlgebra=0,completeWindow=0,arithmeticChecks=0,finiteWilson=0;
function char(j){const r=new Map;for(let k=-j;k<=j;k+=2)r.set(k,1);return r}
function fuseSeq(j) {return j===0?[2]:j===1?[1,3]:[j-2,j,j+2]}
for(let j=0;j<=300;j++){
 const prod=new Map(), rhs=new Map();
 for(const [p,v] of char(j))for(const [q,w] of char(2))prod.set(p+q,(prod.get(p+q)||0)+v*w);
 for(const i of fuseSeq(j))for(const [p,v] of char(i))rhs.set(p,(rhs.get(p)||0)+v);
 assert(prod.size===rhs.size&&[...prod].every(([p,v])=>rhs.get(p)===v),{j});characters+=prod.size;
}
const E=(j,k,A,B)=>B*j*(j+2)+A*k*(k+2); // exactly twice the energy times B
for(const [A,B] of [[11,10],[17,13],[53,37],[1393,985],[4,3]]){
 for(let p=2;p<=150;p++)for(let q=2;q<=150;q++){
  const a=E(p-2,q,A,B),b=E(p,q-2,A,B),center=B*p*p+A*q*q,d=B*p-A*q;
  assert(a===center-2*d&&b===center+2*d&&b-a===4*d,{A,B,p,q,a,b,center,d});
  pairedAlgebra++;
 }
 const found=new Set(),predicted=new Set(),cap=30;
 for(let j=0;j<=cap;j++)for(let k=0;k<=cap;k++)
 for(const i of fuseSeq(j))for(const l of fuseSeq(k)){
  if(i>cap||l>cap)continue;
  const diff=E(i,l,A,B)-E(j,k,A,B);
  if(diff>0&&diff<=B){
   assert((i-j)*(l-k)===-4,{A,B,j,k,i,l,diff});
   found.add([Math.max(j,i),Math.max(k,l)].join(","));completeWindow++;
  }
 }
 for(let p=2;p<=cap;p++)for(let q=2;q<=cap;q++){
  const diff=Math.abs(4*(B*p-A*q));
  if(diff>0&&diff<=B)predicted.add([p,q].join(","));
 }
 assert(found.size===predicted.size&&[...found].every(s=>predicted.has(s)),{A,B,found:found.size,predicted:predicted.size});completeWindow++;
}
for(let q=2;q<=50000;q++){
 const p=Math.round(Math.SQRT2*q),norm=p*p-2*q*q;
 assert(norm!==0&&Number.isSafeInteger(norm),{q,p,norm});arithmeticChecks++;
}
for(const b of [1,2,3,10,25,50,100,1000]){
 const q=10n**BigInt(b),tail=q*q*q;
 for(const T of [3n,4n,20n,100n]){
  // r in (1,2), p<2q so T E_* <= 3T q^2. log(10)>2, log(4q)<=q^2.
  assert(2n*tail-(1n+3n*T)*q*q===q*q*(2n*q-1n-3n*T),{b,T:Number(T)});
  arithmeticChecks++;
 }
}
let pP=3n,qP=2n;
for(let j=0;j<100;j++){
 const pN=pP+2n*qP,qN=pP+qP;
 assert(pP*pP-2n*qP*qP===(j%2===0?1n:-1n)&&qN>qP&&qN<3n*qP,{j,segment:"Pell"});
 assert(pN+qN>pP+qP,{j,segment:"decreasing gap"});arithmeticChecks+=2;
 pP=pN;qP=qN;
}
function energies(h,m,jmax){
 const beta=h*h, qs=[];let q=0;
 for(let i=beta+jmax+96;i>=1;i--){q=beta/(2*(i+1)+beta*q);if(i<=jmax)qs[i]=q}
 let ell=0;const e=[0];
 for(let j=1;j<=jmax;j++){ell+=Math.log(qs[j]);e.push(-m*h*ell)}
 return e;
}
const real=[];
for(const h of [16,32,64,128,256]) {
 const m1=h,m2=2*Math.round(Math.SQRT2*h/2), ea=energies(h,m1,24), eb=energies(h,m2,24);
 let maxerr=0;
 for(let p=2;p<=22;p++)for(let q=2;q<=22;q++){
  const gap=ea[p]+eb[q-2]-ea[p-2]-eb[q], fit=2*(p-Math.SQRT2*q);
  const err=Math.abs(gap-fit);maxerr=Math.max(maxerr,err);
  assert(err<=2*q/h+3*(p**3+q**3)/h**2,{h,p,q,gap,fit});finiteWilson++;
 }
 real.push({h,m2,maxerr});
}
const summary={characters,pairedAlgebra,completeWindow,arithmeticChecks,finiteWilson,common_coupling_refinement:real};
if(typeof console!=="undefined")console.log(JSON.stringify(summary));
