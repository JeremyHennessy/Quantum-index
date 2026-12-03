// Exact algebra corroboration of candidate ordinary-site electric tail; not a Wilson simulation.
function verify(){
  const assert=(v,m)=>{if(!v)throw Error(m)};
  let seed=20261203;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n};
  const abs=x=>x<0n?-x:x,Z=[0n,0n,0n,0n],I=[1n,0n,0n,0n];
  const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,c)=>a.map(v=>v*c),bar=a=>[a[0],-a[1],-a[2],-a[3]];
  const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
  const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
  const unit=(imag=false)=>{const base=imag?1:0,d=4-base,i=base+rand(d),j=base+(i-base+1+rand(d-1))%d,v=Z.slice();v[i]=rand(2)?3n:-3n;v[j]=rand(2)?4n:-4n;return v};
  let faceChecks=0,jensenChecks=0,nonzero=0;const masks=new Set();
  for(let k=0;k<1024;k++){
    let base=I,C=[I,Z],den=1n,R=1n,rates=[],mask=k%16;masks.add(mask);
    for(let e=0;e<4;e++){
      const q=unit(),axis=unit(true),r=BigInt(1+rand(5));
      const rotation=[[5n*(r*r+1n),0n,0n,0n],scale(axis,r*r-1n)];
      let U=cmul(rotation,[q,Z]),b=q;
      if(mask&(1<<e)){U=[bar(U[0]),bar(U[1])];b=bar(b);}
      base=mul(base,b);C=cmul(C,U);den*=50n*r;R*=r;rates.push(r);
    }
    const realDiff=abs(C[0][0]*5n**4n-base[0]*den);
    assert(realDiff*2n*R<=(R-1n)**2n*den*5n**4n,"complex face Taylor bound");
    if(realDiff)nonzero++;
    faceChecks++;
    const total=rates.reduce((a,b)=>a*b**4n,1n);
    const rhs=rates.reduce((s,r)=>s+(r**4n-1n)**2n*(total/(r**4n)),0n);
    assert(4n*(R-1n)**2n*total<=rhs*R,"cosh Jensen bound");
    jensenChecks++;
  }
  let weightChecks=0,minimum={num:1,den:1,n:0,J:0};
  for(let n=1;n<=512;n++)for(let J=1;J<=n;J++){
    let count=0;for(let m=n;m>=-n;m-=2){if(2*m>=J)count++;else break;}
    assert(4*count>=n+1,"rank fraction lower bound");
    if(count*minimum.den<minimum.num*(n+1))minimum={num:count,den:n+1,n,J};
    weightChecks++;
  }
  const za=[0n,0n],plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],times=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cbar=a=>[a[0],-a[1]];
  const mm=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,i)=>plus(s,times(v,b[i][j])),za)));
  const adj=a=>a[0].map((_,j)=>a.map(r=>cbar(r[j])));
  const trace=a=>a.reduce((s,r,j)=>plus(s,r[j]),za);
  let schattenChecks=0;
  for(let k=0;k<128;k++){
    const n=3+rand(2),V=Array.from({length:n},()=>Array.from({length:n},()=>[BigInt(1+rand(4)),0n]));
    const A=mm(V,adj(V)),Q=A.map(r=>r.map(([a])=>{
      const x=BigInt(rand(Number(2n*a+1n)))-a;
      const y=BigInt(rand(Number(2n*a+1n)))-a;
      return x*x+y*y<=a*a?[x,y]:[a,0n];
    }));
    const F=mm(adj(Q),Q),G=mm(A,A);let B=F,C=G;
    for(let p=1;p<=8;p++){
      const x=trace(B),y=trace(C);
      assert(x[1]===0n&&y[1]===0n&&x[0]>=0n&&x[0]<=y[0],"even Schatten power inequality");
      B=mm(B,F);C=mm(C,G);schattenChecks++;
    }
  }
  let allocations=0;
  for(let L=2;L<=72;L++)for(let p=2;p<=Math.min(L,12);p++)for(let d=1;p*d<=L;d++)for(let g=1;g+d<L;g++){
    const h=L-d-g,pad=L-p*d,x=Math.max(0,pad-p*h),left=p*(g-1)-x,right=p*h-pad+x;
    assert(x>=0&&x<=pad&&left>=0&&right>=0&&p+left+L+right===p*L,"same-period padded allocation");
    allocations++;
  }
  return {faceChecks,jensenChecks,orientationMasks:masks.size,nonzeroFaceChanges:nonzero,representationWeightChecks:weightChecks,minimumWeightFraction:minimum,evenSchattenChecks:schattenChecks,sourceAllocationChecks:allocations};
}
console.log(JSON.stringify(verify(),null,2));
