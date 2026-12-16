const near=(a,b,e=1e-11)=>{if(Math.abs(a-b)>e)throw Error([a,b])};
const Q=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]+a[2]*b[0]+a[3]*b[1]-a[1]*b[3],
 a[0]*b[3]+a[3]*b[0]+a[1]*b[2]-a[2]*b[1]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]], id=[1,0,0,0];
let seed=41731;
const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*2-1;
const random=()=>{const x=Array.from({length:4},u),s=Math.hypot(...x);return x.map(y=>y/s)};
for(let k=0;k<768;k++){
 let P=id,W=id;const L=Array.from({length:4},random),U=Array.from({length:4},random);
 for(let j=0;j<4;j++){
  const h=Q(U[j],inv(L[j])), shifted=Q(Q(W,h),inv(W));near(shifted[0],h[0]);
  P=Q(P,shifted);W=Q(W,L[j]);
 }
 const A=Q(P,W), B=U.reduce(Q,id);A.forEach((x,i)=>near(x,B[i]));
}
// Cut-independent check: invert the full effective open-chain Hessian by Thomas elimination.
const rho=3-2*Math.sqrt(2), C=(i,j)=>rho**Math.abs(i-j)/Math.sqrt(2);
const n=65, K=Array.from({length:n},(_,j)=>j===0||j===n-1?1.25:1.5);
function column(j){
 const d=K.slice(), b=K.map((_,i)=>+(i===j));
 for(let i=1;i<n;i++){const w=-0.25/d[i-1];d[i]+=w*0.25;b[i]-=w*b[i-1]}
 for(let i=n-1;i>=0;i--)b[i]=(b[i]+(i+1<n?0.25*b[i+1]:0))/d[i];
 return b;
}
const mark=[[-0.125,0.125],[0.125,-0.125]]; // replaced independently below from four side means minus both half seams
mark[0][0]=mark[1][1]=1/8-1/4;mark[0][1]=mark[1][0]=-1/8;
let count=0;
for(let k=1;k<=12;k++){
 let s=0;const cols=[column(29+k),column(30+k)];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let l=0;l<2;l++)for(let m=0;m<2;m++){
  const a=cols[l][29+i], b=cols[m][29+j];near(a,C(29+i,29+k+l));s+=6*mark[i][j]*mark[l][m]*a*b;
 }
 near(s,3*(1+rho)**4/64*rho**(2*(k-1)));count++;
}
console.log({exact_quaternion_reconstructions:768,independent_open_chain_lags:count});
