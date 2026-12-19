let checks=0;
function check(a,label){++checks;if(!a)throw Error(label);}
const cs=[3,-6,1,3,-1],js=[1,2,3,4,6];
const W=(n,d)=>cs.reduce((r,c,i)=>r+c*Math.max(0,n*js[i]-d),0);
const wrap=(x,N)=>(x+N)%N;
const mult=(ell,N,d)=>Number(ell===d)+Number(ell===N-d);
for(let n=2;n<=100;n++)for(let N=7*n;N<=13*n;N++){
  const pos=W(n,2*n)+W(n,N-2*n);
  const neg=N===8*n?4*W(n,4*n):W(n,4*n)+W(n,N-4*n);
  check(pos>=2*n,"uniform positive direction");
  check(neg<=-2*n,"uniform negative direction");
  if(N===7*n)check(pos===-neg && pos===2*n,"balanced period");
}
const N=14,n=2, amps=[-2,-1,0,1,2],shifts=[4,8];
let Z=0n, mean=0n, rf=0n;
const mats=shifts.map(()=>amps.map(()=>js.map(()=>0n)));
const beta=shifts.map(()=>0n);
for(let w=0;w<2**N;w++){
  const x=Array.from({length:N},(_,i)=>w>>i&1?1:-1);
  let p=1n; const f=[],g=[];
  for(let i=0;i<N;i++){
    let a=x[wrap(i-1,N)],b=x[i],c=x[wrap(i+1,N)];
    p*=BigInt((b===1?2:1)*(b===c?2:1));
    f.push(BigInt(b*c+2*b));
    g.push(BigInt(b*(b===1?1:2)*(a===-b?2:1)*(-b===c?2:1)));
  }
  Z+=p; mean+=p*f[0];rf+=p*g[0];
  for(let z=0;z<shifts.length;z++){
    let d=shifts[z];
    beta[z]+=p*g[0]*BigInt(x[0])*g[d]*BigInt(x[d]);
    let a=0n,b=0n;
    for(let i=0;i<6*n;i++){
      a+=f[i]; b+=g[i]*BigInt(x[wrap(i+d,N)]+x[wrap(i-d,N)]);
      const slot=js.indexOf((i+1)/n);
      if(slot>=0)for(let k=0;k<amps.length;k++)
        mats[z][k][slot]+=p*(a+BigInt(amps[k])*b)**2n;
    }
  }
}
check(rf===0n,"score has zero mean");
const sum=row=>cs.reduce((r,c,j)=>r+BigInt(c)*(row[j]*Z-(BigInt(n*js[j])*mean)**2n),0n);
const base=sum(mats[0][2]);check(base>0n,"nondegenerate original ring");
for(let z=0;z<shifts.length;z++){
  const d=shifts[z], coefficient=2n*Z*beta[z]*
    BigInt(W(n,d)*mult(d,N,d)**2+W(n,N-d)*mult(N-d,N,d)**2);
  check(beta[z]>0n,"nondegenerate reciprocal norm");
  for(let k=0;k<amps.length;k++)check(sum(mats[z][k])===base+BigInt(amps[k])**2n*coefficient,"direct quadratic replay");
}
const result={assertions:checks,originalNumerator:String(base),denominator:String(Z*Z),
  positiveNumerator:String(sum(mats[0][3])-base),
  negativeNumerator:String(sum(mats[1][3])-base)};
if(typeof console!=="undefined")console.log(JSON.stringify(result));
