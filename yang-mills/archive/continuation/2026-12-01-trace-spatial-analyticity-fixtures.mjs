// Scalar boundary-value sign and beta-integral diagnostics.
const t0=.7,D=.4,scale=D*D*(t0+D)/2;
for(const x of [1e-2,1e-3,1e-4,1e-6]){
 const w=Math.sqrt(x),jump=2*Math.sin((t0+D)*w)*Math.sin(D*w/2)**2/(w*w);
 if(!(jump>0&&Math.abs(jump/w-scale)<.002))throw Error("jump");
}
let sum=0;const N=4096;
for(let j=0;j<=N;j++){const u=j/N;sum+=(j===0||j===N?1:j%2?4:2)*2*u*u*(1-u*u)/(3*N);}
if(Math.abs(sum-4/15)>1e-12)throw Error("critical beta integral");
console.log(JSON.stringify({jumpSlope:scale,integral:sum}));