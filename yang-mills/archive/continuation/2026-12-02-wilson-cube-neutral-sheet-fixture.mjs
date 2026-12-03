function logsI(beta,J){
  return Array.from({length:J+3},(_,n)=>{
    let first=n*Math.log(beta/2);
    for(let i=1;i<=n;i++) first-=Math.log(i);
    let max=0,t=0,ls=[0];
    for(let k=1;k<4*beta+500;k++){
      t+=2*Math.log(beta/2)-Math.log(k)-Math.log(k+n);
      ls.push(t); max=Math.max(max,t);
      if(k>beta/2+20&&t<max-50)break;
    }
    return first+max+Math.log(ls.reduce((z,x)=>z+Math.exp(x-max),0));
  });
}
function cube(B,J=200){
  const L=B.map(b=>logsI(b,J)), weights=[], rates=[];
  for(let j=0;j<=J;j++){
    weights.push(2*Math.log(j+1)+L.reduce((a,l)=>a+l[j+1]-l[1],0));
    rates.push(L.map((l,k)=>(j/B[k])+Math.exp(l[j+2]-l[j+1])-Math.exp(l[2]-l[1])));
  }
  const w0=Math.max(...weights), w=weights.map(x=>Math.exp(x-w0)), sum=w.reduce((a,b)=>a+b);
  const cov=(a,b)=>{
    let c=0;for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)c+=w[i]*w[j]*(rates[j][a]-rates[i][a])*(rates[j][b]-rates[i][b]);return c/(sum*sum)
  };
  return {cov:cov(0,1),lastWeight:w.at(-1)/sum};
}
for(let b of [.2,2.5,10,30,100,250,400]){
 const x=cube(Array(6).fill(b));console.log(JSON.stringify({beta:b,...x,scaled:b*b*x.cov}));
}
for(let u of [.2,.1,.03,.01]){let b=[2,3,u,u,u,u],x=cube(b);console.log(JSON.stringify({side:u,cov:x.cov,scaled:x.cov/(u/4)**4}));}

const fail=(m)=>{throw new Error(m)};
const p=cube(Array(6).fill(400),240);
if (!(Math.abs(400**2*p.cov-1/24)<7e-5))fail("weak-coupling fixture");
const small=cube([2,3,.01,.01,.01,.01]);
if (!(Math.abs(small.cov/(.01/4)**4-.0712922)<3e-6))fail("small-side fixture");
