// Exact weight multiplicities; independent finite derivative-geometry controls.
const need=(b,m)=>{if(!b)throw Error(m)};
const choose=(n,k)=>{if(n<k||k<0)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};
function singlet(d){
 const total=d.reduce((z,j)=>z+j,0);if(total%2)return 0n;
 const half=total/2;
 function weight(j){let z=0n;for(let mask=0;mask<64;mask++){
  let t=j,sgn=1n;for(let k=0;k<6;k++)if(mask>>k&1){t-=d[k]+1;sgn=-sgn;}
  z+=sgn*choose(t+5,5);
 }return z;}
 return weight(half)-weight(half-1);
}
let characters=0, margins=0, jets=0;
for(let q=0;q<=90;q++)for(let n=4*q+3;n<=5*q+4;n++){
 const s=q+1,m=n-q,p=n-4*q-3,delta=q-p,L=n+s;
 for(let r=1;r<=3;r++){need(n-(r-1)*s-q>q,"proper-support degree inequality");margins++;}
 need(p>=0&&m>q,"pair separateness");
 if(delta>=0){
  need(singlet([q,q,delta,L,L,L])===BigInt((q+1)**2*(delta+1)),"new target-multiplicity formula");characters++;
 }else need(delta===-1&&p>q,"zero at next grade");
}
const prime=65521,mod=x=>((x%prime)+prime)%prime;
function starting(n,q,t,h) {
 const a=Array(n+1).fill(0);
 for(let k=0;k<=n-q;k++){
  let x=1;for(let l=0;l<n-q-k;l++)x=mod(x*(-t));
  a[k+h]=mod(Number(choose(n-q,k)%BigInt(prime))*x);
 }
 return a;
}
function differentiate(a,u){
 const n=a.length-1,b=Array(n).fill(0);
 for(let k=0;k<=n;k++){
  if(k<n)b[k]=mod(b[k]+(n-k)*a[k]);
  if(k)b[k-1]=mod(b[k-1]+u*k*a[k]);
 }
 return b;
}
function rootShift(a,t,j){
 let p=1,z=0;for(let k=j;k<a.length;k++){
  z=mod(z+a[k]*Number(choose(k,j)%BigInt(prime))*p);p=mod(p*t);
 }return z;
}
let survived=0;
for(let q=0;q<=12;q++)for(let n=4*q+3;n<=5*q+4;n++){
 for(const [t,staticU] of [[7,[0,2,5]],[3,[-4,1,9]]])for(let h=0;h<=q;h++){
  for(const line of [t,...staticU]){
   let a=starting(n,q,line,h);
   for(const u of staticU)for(let l=0;l<=q;l++)a=differentiate(a,u);
   if(line!==t)need(a.every(x=>x===0),"static primary family not killed");
   else{
    need(a.some(x=>x!==0),"injective quotient on moving family");
    for(let j=0;j<n-4*q-3;j++)need(rootShift(a,t,j)===0,"original moving bracket power");
    survived++;
   }
   jets++;
  }
 }
}
console.log(JSON.stringify({exactOriginalSlotMultiplicities:characters,exactSupportMargins:margins,modularMovingAndStaticCases:jets,nonzeroMovingCases:survived}));
