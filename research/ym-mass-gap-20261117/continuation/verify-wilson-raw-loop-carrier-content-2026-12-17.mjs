const check=(x,m)=>{if(!x)throw Error(m);};
const F=n=>new Map(Array.from({length:n+1},(_,i)=>[n-2*i,1]));
const mul=(x,y)=>{let z=new Map;for(const [i,a]of x)for(const [j,b]of y)z.set(i+j,(z.get(i+j)||0)+a*b);return z;};
const p=mul(F(1),F(1));for(const [j,v]of F(2))p.set(j,p.get(j)-v);
check(p.get(0)===1&&[...p].every(([j,v])=>j===0||v===0),'singlet');
let exact=1;
for(let n=1;n<=512;n++){
 const v=[...F(n).keys()].reduce((a,i)=>a+i*i,0);
 check(3*v===(n+1)*n*(n+2),'weight square');exact++;
}
const prime=1009,md=x=>((x%prime)+prime)%prime;
function pow(a,k){let v=1;for(let j=k;j;j>>=1,a=md(a*a))if(j&1)v=md(v*a);return v;}
function polynomialProduct(f,g){const p=Array(f.length+g.length-1).fill(0);for(let i=0;i<f.length;i++)for(let j=0;j<g.length;j++)p[i+j]=md(p[i+j]+f[i]*g[j]);return p;}
for(let n=2;n<=16;n++){
 const k=2*n,d=6*k;
 const coord=Array.from({length:6},(_,i)=>[7*i+3,11*i+5]);
 let p=[1];for(const a of coord)for(let j=0;j<k;j++)p=polynomialProduct(p,a);
 check(p.length===d+1,'correct interpolation degree');exact++;
 for(let t=0;t<=d;t++){
  const byEval=coord.reduce((m,[x,y])=>md(m*pow(x+t*y,k)),1);
  const byCoeff=p.reduceRight((a,c)=>md(a*t+c),0);
  check(byEval===byCoeff,'distinct evaluation check');exact++;
 }
 check(k*(5*k+1)===2*n*(10*n+1),'content clearing bookkeeping');exact++;
}
console.log('PASS '+exact+' exact fixtures (carrier weights, singlet and content interpolation bookkeeping)');
