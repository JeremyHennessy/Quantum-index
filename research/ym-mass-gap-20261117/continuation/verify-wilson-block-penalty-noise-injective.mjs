function verify(){
  function ok(v,msg){if(!v)throw new Error(msg)}
  const bessel=(n,x)=>{
    let t=1;for(let k=1;k<=n;k++)t*=(x/2)/k;
    let sum=t;
    for(let m=1;m<2000;m++){
      t*=(x/2)**2/(m*(m+n));sum+=t;
      if(m>x&&t<=sum*2e-16)return sum;
    }
    throw new Error("series apart");
  };
  function quad(n,x){
    let b=0,a=0;const N=4096;
    for(let i=1;i<N;i++){
      const th=Math.PI*i/N,s=Math.sin(th),c=Math.cos(th);
      const w=(i%2?4:2)*Math.exp(-2*x*Math.sin(th/2)**2)*s;
      b+=w*s;a+=w*Math.sin((n+1)*th)/(n+1);
    }
    return a/b;
  }
  let one=0,product=0,maxDisagreement=0;
  for(const x of [0.06,0.2,0.5,1,2,4,8,12,20,32,50,75,100,160,220,400]){
    const k=Array.from({length:24},(_,j)=>bessel(j+1,x)/bessel(1,x));
    for(let j=0;j<k.length;j++){
      maxDisagreement=Math.max(maxDisagreement,Math.abs(quad(j,x)-k[j]));
      ok(k[j]>0&&k[j]<=1+2e-13,"strict positive Fourier multiplier");
      ok(1-k[j]<=j*(j+2)/(2*x)+2e-13,"single-link Casimir lower survival");
      one++;
    }
    for(let i=0;i<k.length;i++)for(let j=0;j<k.length;j++) {
      const a=i*(i+2),b=j*(j+2),l=k[i]*k[j];
      ok(1-l<=(a+b)/(2*x)+2e-13,"product linear lower survival");
      if(Math.max(a,b)<=x)ok(l>=Math.exp(-(a+b)/x)-2e-13,"product exponential survival");
      product++;
    }
  }
  ok(maxDisagreement<2e-11,"independent quadrature versus positive series");
  return {character_comparisons:one,product_checks:product,max_disagreement:maxDisagreement,
    labels_are_not_physical_energies:true,fixed_finite_regulator:true};
}
console.log(JSON.stringify(verify()));
