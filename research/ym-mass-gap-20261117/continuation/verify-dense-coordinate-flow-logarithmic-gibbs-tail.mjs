// Exact arithmetic corroboration of higher derivative and spectral tail algebra. No Wilson simulation.
function verify(){
const assert=(x,m)=>{if(!x)throw Error(m)};
let seed=20261203;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n};
const abs=x=>x<0n?-x:x, z=[0n,0n,0n,0n], one=[1n,0n,0n,0n];
const add=(a,b)=>a.map((v,i)=>v+b[i]),scale=(a,c)=>a.map(v=>v*c),conj=a=>[a[0],-a[1],-a[2],-a[3]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const choose=(n,k)=>{let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n+1-i)/BigInt(i);return c};
const unit=(imag=false)=>{const base=imag?1:0,dim=4-base,i=base+rand(dim),j=base+(i-base+1+rand(dim-1))%dim,v=z.slice();v[i]=rand(2)?3n:-3n;v[j]=rand(2)?4n:-4n;return v};
let derivatives=0;const masks=new Set();
for(let t=0;t<256;t++){
 const max=10,mask=t%16;masks.add(mask);let P=[one,...Array.from({length:max},()=>z.slice())],sum=0n,ws=0n,m=0;
 for(let e=0;e<4;e++){const q=unit(),v=unit(true),w=BigInt(rand(7)-3);sum+=abs(w);ws+=w*w;if(w)m++;
 const qd=[q];for(let j=1;j<=max;j++)qd.push(scale(mul(v,qd[j-1]),w));
 if(mask&(1<<e))for(let j=0;j<=max;j++)qd[j]=conj(qd[j]);
 const Q=Array.from({length:max+1},()=>z.slice());
 for(let j=0;j<=max;j++)for(let k=0;k<=j;k++)Q[j]=add(Q[j],scale(mul(P[k],qd[j-k]),choose(j,k)));
 P=Q;
 }
 for(let j=1;j<=max;j++){assert(abs(P[j][0])<=sum**BigInt(j)*5n**BigInt(4+j),"plaquette derivative bound");
 if(j>=2)assert(abs(P[j][0])**2n<=BigInt(m)**BigInt(j)*ws**BigInt(j)*5n**BigInt(2*(4+j)),"square sum derivative bound");
 derivatives++;}
}
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x}return a};
const rat=(n,d=1n)=>{if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const plus=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),times=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
let jets=0;for(let t=0;t<128;t++){
 const p=1+rand(10),m=1+rand(5),weights=Array.from({length:m},()=>BigInt(1+rand(9))),mass=weights.reduce((a,b)=>a+b,0n),R=Array.from({length:p+1},()=>rat(0n));
 for(let i=0;i<m;i++){
 const Sj=Array.from({length:p+1},(_,j)=>j?BigInt(rand(7)-3):0n),Y=[1n];
 for(let j=1;j<=p;j++){let s=0n;for(let k=0;k<j;k++)s-=choose(j-1,k)*Sj[k+1]*Y[j-1-k];Y.push(s)}
 for(let j=0;j<=p;j++)R[j]=plus(R[j],rat(weights[i]*Y[j],mass));
 }
 const F=[rat(1n)];
 for(let j=1;j<=p;j++){let s=R[j];for(let k=1;k<j;k++)s=plus(s,neg(times(rat(choose(j,k)),times(F[k],F[j-k]))));F.push(times(s,rat(1n,2n)));}
 for(let j=0;j<=p;j++){let s=rat(0n);for(let k=0;k<=j;k++)s=plus(s,times(rat(choose(j,k)),times(F[k],F[j-k])));assert(eq(s,R[j]),"square-root jet identity");jets++;}
}
const matmul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0n)));
let spectral=0,plateau=0;for(let t=0;t<128;t++){
 const d=6,l=[10n,...Array.from({length:d-1},()=>BigInt(1+rand(9)))],D=Array.from({length:d},()=>Array(d).fill(0n));
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){D[i][j]=BigInt(rand(9)-4);D[j][i]=-D[i][j]}
 let P=D;
 for(let p=1;p<=8;p++){
 for(let L=2;L<=5;L++){
 const N=BigInt(2*L), H=l.reduce((s,v,j)=>s+v**N*P.reduce((w,r)=>w+r[j]**2n,0n),0n);
 for(let k=1;k<=10;k++){
 const hi=l.map(v=>v<=BigInt(k));let M=0n,Q=0n,U=0n;
 for(let j=0;j<d;j++)if(hi[j]){M+=l[j]**N;U+=l[j]**N*D.reduce((s,r)=>s+r[j]**2n,0n);for(let i=0;i<d;i++)if(hi[i]){if(l[i]!==l[j])Q+=(l[i]*l[j])**BigInt(L)*D[i][j]**2n;else plateau++}}
 assert(Q<=U,"balanced high weight");assert(U**BigInt(p)<=H*M**BigInt(p-1),"trace Holder/Jensen");spectral++;
 }
 }
 P=matmul(P,D);
 }
}
return {higherPlaquetteDerivativeChecks:derivatives,orientationPatterns:masks.size,conditionalSquareRootJetChecks:jets,highEnergySpectralChecks:spectral,equalEigenvaluePairsExcluded:plateau};
}
console.log(JSON.stringify(verify(),null,2));
