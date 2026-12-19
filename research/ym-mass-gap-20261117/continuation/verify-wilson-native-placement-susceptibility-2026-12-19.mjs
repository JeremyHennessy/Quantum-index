let checks=0;
const ck=v=>{checks++;if(!v)throw Error("check "+checks)};
for(let a=1n;a<=32n;a++)for(let b=a+1n;b<=36n;b++)for(let N=1n;N<=22n;N++){
 let sum=0n;
 for(let j=0n;j<N;j++)sum+=a**j*b**(N-j)+a**(N-j)*b**j;
 ck((b-a)*sum===(b**N-a**N)*(b+a));
}
for(let n=2;n<=10;n++){
 const r=[0,1,2], K=[[5n,1n,1n],[1n,4n,2n],[1n,2n,4n]];
 let Z=0n,D1=0n,D2=0n,C0=0n;
 const C=Array(n).fill(0n);
 for(let u=0;u<3**n;u++){
  let m=u;const x=Array(n);
  for(let i=0;i<n;i++){x[i]=m%3;m=Math.floor(m/3);}
  let w=1n,k=0n;
  for(let i=0;i<n;i++){w*=K[x[i]][x[(i+1)%n]];k+=BigInt(r[x[i]]);}
  w*=2n**k;
  Z+=w;D1+=k*w;D2+=k*k*w;C0+=BigInt(r[x[0]])*w;
  for(let j=0;j<n;j++)C[j]+=BigInt(r[x[0]]*r[x[j]])*w;
 }
 ck(D1===BigInt(n)*C0);
 ck(D2===BigInt(n)*C.reduce((a,b)=>a+b,0n));
 ck(Z*D2-D1*D1===BigInt(n)*(Z*C.reduce((a,b)=>a+b,0n)-BigInt(n)*C0*C0));
}
console.log(checks+" exact checks");
