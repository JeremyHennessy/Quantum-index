let checks=0;
const ck=x=>{if(!x)throw Error('check '+checks);checks++};
const q=(a,b,w)=>a===b-1?Math.sqrt(b/(2*w)):a===b+1?Math.sqrt((b+1)/(2*w)):0;
const d=(a,b,w)=>a===b-1?Math.sqrt(b*w/2):a===b+1?-Math.sqrt((b+1)*w/2):0;
for(let j=4;j<=18;j++)for(let i=1;i<=15;i++){
 const M=j,w=i/20;
 if(2*w>=M/2)continue;
 const W=M*M-w*w;
 const F=(a,b,c,e)=>W*q(a,c,w)*q(b,e,M);
 const D=(a,b,c,e)=>q(a,c,w)*d(b,e,M)-d(a,c,w)*q(b,e,M);
 const difference=(a,b,c,e)=>(a-c)*w+(b-e)*M;
 const Z=(a,b,c,e)=>{const m=F(a,b,c,e);return m===0?0:m/difference(a,b,c,e);};
 let value=0,direct=0;
 for(let a=0;a<7;a++)for(let b=0;b<7;b++){
  if(F(a,b,0,0)!==0)ck(Math.abs(difference(a,b,0,0)*D(a,b,0,0)+F(a,b,0,0))<1e-10);
  value+=F(2,0,a,b)*Z(a,b,0,0)-Z(2,0,a,b)*F(a,b,0,0);
  direct+=D(2,0,a,b)*F(a,b,0,0)-F(2,0,a,b)*D(a,b,0,0);
 }
 ck(Math.abs(value-W*q(2,1,w)*q(1,0,w))<1e-10);
 ck(Math.abs(value-direct)<1e-10);
}
const L=128,R=new Array(9).fill(0), sh=[.24,.30,.38,.46,.54,.68,.82,1,1.20],M=5;
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
 const w=2*Math.sqrt(Math.sin(Math.PI*x/L)**2+Math.sin(Math.PI*y/L)**2+Math.sin(Math.PI*z/L)**2);
 if(!w)continue;
 for(let i=0;i<sh.length;i++)if(2*w>=sh[i]&&2*w<=2*sh[i])R[i]+=2*w*w*(M*M-w*w)**2;
}
const rs=R.map((s,i)=>(9/32)*s/(L**3*sh[i]**5));
const continuum=(9/32)*M**4/(Math.PI**2)*(1-1/32)/5;
for(const x of rs)ck(Math.abs(x/continuum-1)<.2);
ck(Math.max(...rs)/Math.min(...rs)<1.4);
console.log(JSON.stringify({checks,ratios:rs}));
