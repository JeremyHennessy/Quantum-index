// Integer check: inverse covariance and signs of the gauge-invariant contrast.
const P=[[6n,-1n,-1n],[-1n,6n,0n],[-1n,0n,6n]],S=[[36n,6n,6n],[6n,35n,1n],[6n,1n,35n]];
const dot=(u,v)=>u.reduce((r,x,i)=>r+x*v[i],0n);
const ck=(b,m)=>{if(!b)throw Error(m)};
for(let i=0;i<3;i++)for(let j=0;j<3;j++)ck(dot(P[i],S[j])===(i===j?204n:0n),"integer inverse");
const p=[1n,-1n,0n],q=[-1n,0n,1n],d=p.map((x,i)=>x-q[i]);
for(let i=1;i<=2;i++)ck(dot(d,S[i])===-24n&&6n*dot(d,S[i])**2n*289n===24n*204n**2n,"thermal overlap");
let controls=0;
for(let i=-8n;i<=8n;i++)for(let j=-8n;j<=8n;j++)for(let k=-8n;k<=8n;k++){
 const x=[i,j,k];ck((dot(p,x)-dot(q,x))**2n===dot(d,x)**2n,"paired contrast");
 ck(dot(d,S[1])**2n+dot(x,S[1])**2n>=dot(d,S[1])**2n,"sum-of-squares addition");controls++;
}
console.log({controls,inverseEntries:9,positiveChannels:2});
