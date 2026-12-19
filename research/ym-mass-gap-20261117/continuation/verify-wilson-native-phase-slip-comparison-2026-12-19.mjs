// Integer checks for the cyclic phase-jump identity and the separate strip norm comparison.
let checks=0;
const check=(q,msg)=>{++checks;if(!q)throw Error(msg)};
const C=[3,-6,1,3,-1],M=[1,2,3,4,6];
const W=(n,l)=>{const N=7*n;l=((l%N)+N)%N;
 return C.reduce((a,c,j)=>a+c*(Math.max(0,M[j]*n-l)+Math.max(0,M[j]*n-(N-l))),0)};
const mod=(x,p)=>(x%p+p)%p;
function power(x,j,p){let a=1;while(j){if(j%2)a=a*x%p;x=x*x%p;j=Math.floor(j/2)}return a}
const prime=p=>{if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true};
for(let n=2;n<=40;n++){
 const N=7*n;
 let p=N+1;while(!prime(p))p+=N;
 let g=2, z=0;
 for(;;g++){
   z=power(g,(p-1)/N,p);if(power(z,N,p)===1&&Array.from({length:N-1},(_,i)=>i+1).every(j=>power(z,j,p)!==1))break;
 }
 const roots=Array.from({length:N},(_,m)=>power(z,m,p));
 const slotSpectrum=roots.map(i=>{
   let a=0,b=0, f=1,v=1,s=0;
   for(let k=1;k<=6*n;k++){
    a=mod(a+f,p);b=mod(b+v,p);f=f*i%p;v=v*power(i,p-2,p)%p;
    const j=M.indexOf(k/n);if(j>=0)s=mod(s+C[j]*a*b,p);
   }return s;
 });
 const w=Array(N).fill(0);
 for(let j=0;j<M.length;j++){
  const l=M[j]*n;
  for(let a=0;a<l;a++)for(let b=0;b<l;b++)w[(b-a+N)%N]+=C[j];
 }
 for(let l=0;l<N;l++){
  const d=Math.min(l,N-l);
  const piece=d<=n?0:d<=2*n?2*(d-n):d<=3*n?10*n-4*d:-2*n;
  check(w[l]===W(n,l)&&w[l]===piece,"cyclic piecewise law");
  let s=0;for(let m=0;m<N;m++)s=mod(s+slotSpectrum[m]*roots[(m*l)%N],p);
  check(s===mod(N*piece,p),"inverse Fourier exact field certificate");
 }
}
for(let n=2;n<=18;n++){
 const N=7*n;let prob=Array(N).fill(0n);prob[0]=1n;
 for(let s=0;s<=n+1;s++){
  const val=prob.reduce((a,x,j)=>a+x*BigInt(W(n,j)),0n);
  if(s<=n)check(val===0n,"no reachable phase jump");
  else check(val===4n,"two first phase jumps counted");
  prob=prob.map((v,i)=>8n*v+prob[(i+N-1)%N]+prob[(i+1)%N]);
 }
}
const T=[[4n,1n],[1n,3n]],I=[[1n,0n],[0n,1n]];
const mul=(a,b)=>a.map((row,i)=>row.map((_,j)=>row.reduce((x,r,k)=>x+r*b[k][j],0n)));
const tr=a=>a[0][0]+a[1][1],trans=a=>a.map((row,i)=>row.map((_,j)=>a[j][i]));
const pow=(a,n)=>{let p=I;while(n--)p=mul(p,a);return p};
const norm=a=>tr(mul(trans(a),a));
const sub=(a,b)=>a.map((row,i)=>row.map((u,j)=>u-b[i][j]));
for(let d=0;d<9;d+=2)for(let e=0;e<9;e+=2)for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
 const A=[[3n,BigInt(u)],[BigInt(v),2n]], B=[[1n,BigInt(v)],[BigInt(u),5n]];
 const H=mul(mul(pow(T,d/2),A),pow(T,e/2)),J=mul(mul(pow(T,d/2),B),pow(T,e/2));
 const a=norm(H),b=norm(J),c=norm(sub(H,J)),w=a-b;
 check(a===tr(mul(mul(mul(trans(A),pow(T,d)),A),pow(T,e))),"two-gap thermal norm identity");
 check(w*w<=2n*c*(a+b),"exact strip comparison");
}
const result={checks};
if(result.checks!==14120)throw Error("verification count");
console.log(JSON.stringify(result));
