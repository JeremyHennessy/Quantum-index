// Numerical support only. The characteristic-zero proof supplies all removed cutoff limits.
const pi=Math.PI;
function roots(w){
  const a=w.map(r=>Float64Array.from(r)), d=a.length;
  const v=Array.from({length:d},(_,i)=>Float64Array.from({length:d},(_,j)=>+(i===j)));
  let off=1;
  for(let sweep=0;sweep<28&&off>1e-12;sweep++){
    off=0;
    for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
      const u=a[i][j];off=Math.max(off,Math.abs(u));
      if(Math.abs(u)<1e-14) continue;
      const delta=(a[j][j]-a[i][i])/(2*u), t=(delta<0?-1:1)/(Math.abs(delta)+Math.hypot(1,delta)),c=1/Math.hypot(1,t),s=c*t;
      a[i][i]-=t*u; a[j][j]+=t*u; a[j][i]=a[i][j]=0;
      for(let k=0;k<d;k++){
        if(k!==i&&k!==j){
          const ai=a[k][i],aj=a[k][j]; a[k][i]=a[i][k]=c*ai-s*aj;a[k][j]=a[j][k]=s*ai+c*aj;
        }
        const x=v[k][i],y=v[k][j];v[k][i]=c*x-s*y;v[k][j]=s*x+c*y;
      }
    }
  }
  if(off>1e-11)throw Error("Jacobi nonconvergence "+off);
  return Array.from({length:d},(_,i)=>i).sort((i,j)=>a[j][j]-a[i][i]).slice(0,4).map(i=>({lam:a[i][i],v:v.map(r=>r[i])}));
}
function kinetic(t,g,d){
  const sum=new Float64Array(d+1);
  // t(cos θ−1) evaluated without subtractive cancellation. Exact formulas
  // use the full circle; the dropped scaled tail >13 is negligible here.
  const dx=1/240;
  for(let i=0;i<=3120;i++){
    const theta=i*dx/Math.sqrt(t),sin=Math.sin(theta/2),w=Math.exp(-2*t*sin*sin)*(i===0||i===3120?.5:1);
    for(let n=1;n<=d;n++)sum[n]+=w*Math.cos(n*theta);
  }
  return Float64Array.from(sum.slice(1),x=>Math.exp(g*Math.log(x/sum[1])/2));
}
function spatial(b,count){
  if(b>20){
    const out=new Float64Array(count), m=6000, d=Math.min(pi,13/Math.sqrt(b))/m;
    for(let i=0;i<=m;i++){
      const th=i*d, sine=Math.sin(th/2), w=Math.exp(-2*b*sine*sine)*(i===0||i===m?.5:1)*d/pi;
      for(let j=0;j<count;j++)out[j]+=w*Math.cos(j*th);
    }
    return out;
  }
  // Positive Taylor series for exp(−b) I_n(b); b small in these fixtures.
  return Float64Array.from({length:count},(_,n)=>{
    let t=Math.exp(-b);
    for(let a=1;a<=n;a++)t*=b/(2*a);
    let s=t;
    for(let k=1;k<=100;k++){
      t*=b*b/(4*k*(n+k));s+=t;
      if(t<1e-18*s||t===0)break;
    }
    return s;
  });
}
const tau=2, rho=1, limit=[1.5,3.5,5.5], expected=Math.sqrt(1.5)*rho/(1+rho)**2.5;
function run(N,g,factor){
  const b=Math.log(1+N),h=tau/N,t=g*b/(h*h),s=Math.sqrt(b/h),d=Math.ceil(factor*s);
  const k=kinetic(t,g,d),b0=spatial(b,2*d+1);
  const T=Array.from(k,(u,i)=>Float64Array.from(k,(v,j)=>u*v*(b0[Math.abs(i-j)]-b0[i+j+2])));
  const r=roots(T);
  // v diagonalizes K^(1/2) M K^(1/2), and u=M^(1/2)K^(1/2)v/sqrt(λ)
  // is the corresponding original T eigenvector. Both marks are multiplication.
  const bf=spatial(b+2*rho*s*s,2*d+1);
  let mark=0, residual=0;
  for(let i=0;i<d;i++)for(let j=0;j<d;j++){
    mark+=r[0].v[i]*k[i]*(bf[Math.abs(i-j)]-bf[i+j+2])*k[j]*r[1].v[j];
  }
  mark=Math.abs(mark/Math.sqrt(r[0].lam*r[1].lam));
  for(const z of r)for(let i=0;i<d;i++){
    const v=T[i].reduce((a,x,j)=>a+x*z.v[j],0);
    residual=Math.max(residual,Math.abs(v-z.lam*z.v[i]));
  }
  return {N,g,d,residual,levels:r.slice(0,3).map(x=>-Math.log(x.lam)/h),mark};
}
const seq=[18,36,72,144].map(N=>run(N,N,7));
if(seq.some(x=>x.residual>1e-10))throw Error("residual");
if(Math.max(...seq.at(-1).levels.map((x,i)=>Math.abs(x-limit[i])))>.09)throw Error("oscillator energies");
if(Math.abs(seq.at(-1).mark-expected)>.005)throw Error("transition");
const high=run(72,72,9),low=seq[2],other=run(72,4,7);
const error=(a,b)=>Math.max(Math.abs(a.mark-b.mark),...a.levels.map((v,i)=>Math.abs(v-b.levels[i])));
if(error(high,low)>3e-4||error(other,low)>.004)throw Error("cutoff/dilation");
console.log(JSON.stringify({limits:{levels:limit,mark:expected},approximate:seq,largerBasisDifference:error(high,low),fourEdgeComparison:error(other,low)},null,2));
