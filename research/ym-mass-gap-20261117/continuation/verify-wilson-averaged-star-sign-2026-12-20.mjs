const n=65;
let assertCount=0;
function ok(a){if(!a)throw Error("failed "+assertCount);assertCount++}
const C=Array.from({length:n+3},(_,i)=>Array.from({length:i+1},()=>0n));
for(let i=0;i<C.length;i++){C[i][0]=C[i][i]=1n;for(let j=1;j<i;j++)C[i][j]=C[i-1][j-1]+C[i-1][j];}
const mm=i=>i%2?0n:C[i][i/2],half=Array.from({length:n+1},(_,i)=>mm(i)),tilt=half.map((m,i)=>2n*m-mm(i+1));
const shift=half.map((_,i)=>8n**BigInt(i));
function mix(x,y){return x.map((_,i)=>y.slice(0,i+1).reduce((s,v,j)=>s+C[i][j]*x[i-j]*v,0n))}
const A=mix(mix(mix(mix(shift,half),half),tilt),tilt);
const B=mix(mix(mix(mix(shift,half),half),half),half);
ok(A[0]===4n);ok(A[1]===24n);ok(B[0]===1n);ok(B[1]===8n);
let low=0n,den=4n*16n**BigInt(n);
for(let i=0;i<n-1;i++){
  low=16n*low+16n*A[i]; // N_i / (4*16^(i+2)).
  ok(A[i]>=0n);
}
ok(B[n-1]*16n>=B[n]);
const hi=low+4n*(16n*B[n-1]-B[n]);
ok(10000n*low>1077n*den);
ok(10000n*hi<1079n*den);
ok(48n*low>5n*den);
ok(den>8n*hi);
const approx=(a,b)=>Number(a*1000000000n/b)/1e9;
for(const w of [8,12,16,24]){
 const k=Array.from({length:w},(_,i)=>2*Math.PI*(i+.5)/w),a=k.map(x=>2*(1-Math.cos(x)));
 let b=0,o=0,d=0;
 for(let i=0;i<w;i++)for(let j=0;j<w;j++)for(let l=0;l<w;l++)for(let m=0;m<w;m++){
  const inv=1/(a[i]+a[j]+a[l]+a[m]);
  d+=(a[i]+a[j])*inv;
  b+=a[j]*a[l]*inv/4;
  o-=Math.cos(k[j])*(a[i]+a[j])*inv;
 }
 d/=w**4;b/=w**4;o/=w**4;
 ok(Math.abs(d-.5)<1e-12);ok(Math.abs(d+o+4*b-1)<1e-11);
 ok(b/2-1/24>0&&o/2-1/24<0);
 for(const p of [d,b,o])ok(Math.abs((p/2-1/24)+1.5*(p-1/6)**2-1.5*p*p)<1e-12);
}
console.log(JSON.stringify({assertCount,n,low:approx(low,den),upper:approx(hi,den),numeratorLower:low.toString(),numeratorUpper:hi.toString(),denominator:den.toString()}));
