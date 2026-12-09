// Same-origin period high/low endpoint cut algebra and finite checks. Run with node.
"use strict";
const ok=(a,b)=>{if(!a)throw Error(b)};
let clocks=0,coefs=0,trace=0,charges=0,cutConservation=0,counter=0;
for(let N=12;N<=140;N+=2)for(let h=2;4*h<N;h++)for(let g=1;2*g<=h;g++){
 const body=h-2*g,short=2*g-1,long=N/2-2*h+1+2*g,twolong=N-2*h+1+2*g;
 ok(short>=1 && long>=1 && twolong>=1,"positive physical blank arcs");
 ok(2*body+short+twolong===N && 4*body+2*short+2*long===N,"exact original period for right pairs");
 ok(2*body+2*g+(N-2*h+2*g)===N && 4*body+4*g+2*(N/2-2*h+2*g)===N,"exact original period for left pairs");
 ok(4*(N/2-h)-4*(N/2-h+.5)===-2,"half-step heat exponent movement");
 clocks+=4;
}
const tr=A=>A.reduce((s,r,i)=>s+r[i],0);
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const trans=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const fro=A=>A.flat().reduce((z,x)=>z+x*x,0);
const norm4=A=>fro(mul(trans(A),A));
const power=(lambda,t)=>lambda.map((x,i)=>lambda.map((_,j)=>j===i?x**t:0));
const near=(x,y)=>Math.abs(x-y)<=1e-10*Math.max(Math.abs(x),Math.abs(y),1e-20);
const scale=(A,s)=>A.map(r=>r.map(x=>s*x));
const sub=(X,Y)=>X.map((r,i)=>r.map((v,j)=>v-Y[i][j]));
function run(e,M,N,h,g,lo,hi,t){
 const n=e.length,A=e.map(x=>Math.exp(-x)),Z=A.reduce((s,a)=>s+a**N,0);
 const P=mul(mul(power(A,g),M),power(A,g)), R=mul(mul(power(A,g),M),power(A,g-.5));
 const theta=2/N,pp=1/(.5-theta/4);
 const L2=mul(power(A,N/2-h),P),L4=mul(power(A,N/4-h),P);
 const R2=mul(power(A,N/2-h+.5),R),R4=mul(power(A,N/4-h+.5),R);
 const l2=fro(L2)/Z,l4=norm4(L4)/Z,r2=fro(R2)/Z,r4=norm4(R4)/Z;
 const pairs=(a,b)=>mul(mul(power(A,a),M),mul(power(A,b),M));
 const lP=pairs(N/2-2*h+2*g,2*g),rP=pairs(N/2-2*h+1+2*g,2*g-1);
 ok(near(l2,tr(pairs(N-2*h+2*g,2*g))/Z)&&near(r2,tr(pairs(N-2*h+1+2*g,2*g-1))/Z),"exact physical two-source clocks");
 ok(near(l4,tr(mul(lP,lP))/Z)&&near(r4,tr(mul(rP,rP))/Z),"exact physical four-source clocks");trace+=4;
 const mask=X=>X.map((r,i)=>r.map((x,j)=>e[j]-e[i]>lo&&e[j]-e[i]<=hi?x:0));
 const left=mask(mul(power(A,N/pp-h),P)),right=mask(mul(power(A,N/pp-h+.5),R));
 const S=scale(mask(L2),1/Math.sqrt(Z));
 const SL=scale(mul(power(A,.5),left),1/Math.sqrt(Z)),SR=scale(mul(right,power(A,.5)),1/Math.sqrt(Z));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){ok(near(S[i][j],SL[i][j])&&near(S[i][j],SR[i][j]),"cut allocation identical to original exact hard mask");coefs+=2;}
 const vec=k=>e.map((_,i)=>((19*i+7*k)%11-5));
 const q=v=>{const vv=v.reduce((s,x)=>s+x*x,0);return v.map(x=>v.map(y=>x*y/vv));};
 const lq=q(vec(t)),rq=q(vec(t+1));
 const lrate=lq.reduce((s,r,i)=>s+r[i]*A[i],0)/Z**(1/N);
 const rrate=rq.reduce((s,r,i)=>s+r[i]*A[i],0)/Z**(1/N);
 const factor=8**theta;
 const lb=factor*lrate*l2**(1-theta)*l4**(theta/2);
 const rb=factor*rrate*r2**(1-theta)*r4**(theta/2);
 const lD=fro(mul(lq,S)),rD=fro(mul(S,rq));
 ok(lD<=lb+1e-12*Math.max(l2,1e-18)&&rD<=rb+1e-12*Math.max(r2,1e-18),"bandwise geometric half-step bound on both sides");charges+=2;
 const retained=sub(sub(S,mul(lq,S)),mul(sub(S,mul(lq,S)),rq));
 ok(fro(S)-fro(retained)<=lD+rD+1e-12*Math.max(l2,1e-18),"proper union bound at noncommuting projections");cutConservation++;
}
for(let n=2;n<=7;n++)for(let z=1;z<=27;z++){
 const e=Array.from({length:n},(_,i)=>((17*i+19*z)%12)/16);
 const M=e.map((_,i)=>e.map((_,j)=>((11*(i+j)+23*i*j+5*z)%17-8)/4));
 for(const [N,h,g] of [[14,3,1],[22,5,2],[26,4,2],[46,7,3],[66,8,3]])for(const [l,u] of [[0,1/N],[0,.375],[.25,.875]])run(e,M,N,h,g,l,u,z);
}
for (const N of [16,32,64,96,128]){
 const a=.995,Z=1+a**N, thermal=a**N/Z, halfRateSq=a/Z**(1/N);
 ok(near(thermal,halfRateSq**N),"rank-one commuting thermal probability versus half-step Schatten charge");
 const skew=.5,Z2=1+skew**N,ratio=(skew/Z2**(1/N))/Math.sqrt(skew**N/Z2);
 ok(ratio>2**(N/2-2),"rare but source-excitable high state is not half-step cheap");counter+=2;
}
console.log(JSON.stringify({clocks,coefs,trace,charges,cutConservation,counter}));
