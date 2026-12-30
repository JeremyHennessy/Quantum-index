let checks=0,maxError=0;function assert(v){if(!v)throw Error("fail "+checks);checks++}
for(let k=3;k<=9;k++)for(let seed=1;seed<=20;seed++){
 let m=2+seed%6,N=0,w=Array.from({length:m},()=>[]);
 for(let b=0;b<m;b++)for(let i=0;i<k;i++)for(let j=0;j<k;j++){let v=(1+(i+seed*b)%5)*(1+(j+3*b+seed)%7)*(1+b);w[b].push(v);N+=v}
 let p=Array.from({length:k*k},(_,i)=>{let n=w.reduce((a,r)=>a+r[i],0);return w.map(r=>r[i]/n)}),kl=0,risk=0,newW=Array.from({length:m},()=>Array(k*k).fill(0)),tvSq=0,norm=0;
 for(let b=0;b<m;b++)for(let i=0;i<k;i++)for(let j=0;j<k;j++){
  let a=i*k+j;norm+=w[b][a]/N*(-Math.log(p[a][b]))**2;
  for(let di of [-1,1])for(let dj of [-1,1]){
   let o=((i+di+k)%k)*k+(j+dj+k)%k;newW[b][o]+=w[b][a];
   kl+=w[b][a]/(4*N)*Math.log(p[a][b]/p[o][b]);
   tvSq+=w[b][a]/(4*N)*(.5*p[a].reduce((s,x,i)=>s+Math.abs(x-p[o][i]),0))**2;
  }
 }
 for(let b=0;b<m;b++)for(let a=0;a<k*k;a++)risk+=(newW[b][a]/4-w[b][a])/N*(-Math.log(p[a][b]));
 maxError=Math.max(maxError,Math.abs(kl-risk));assert(Math.abs(kl-risk)<1e-12);assert(kl>=0&&tvSq<=.5*kl+1e-12);assert(Math.sqrt(norm)<=Math.log(m)+Math.SQRT2);
 // Exact Fisher weights by positive conditional label probabilities, compare conditional regression variance.
 for(let a=0;a<k*k;a++){
  let wb=p[a].map((x,i)=>x*(i-seed%4)),mean=wb.reduce((s,x)=>s+x,0),der=p[a].map((x,i)=>wb[i]-x*mean),I=der.reduce((s,x,i)=>s+x*x/p[a][i],0),V=p[a].reduce((s,x,i)=>s+x*(i-seed%4-mean)**2,0);
  assert(Math.abs(I-V)<1e-10);
 }
}
console.log(JSON.stringify({checks,maxError,scope:"140 correlated categorical posterior log-score identity, Pinsker/log-loss, Fisher regression floating replay; identities analytic"}));
