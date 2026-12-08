// Standalone deterministic audit: exact binary tetrahedral group and SU(2) angular quadrature.
const assert=(p,s)=>{if(!p)throw Error(s);};
const G=[];
for(let j=0;j<4;j++)for(const s of [-2,2])G.push(Array.from({length:4},(_,k)=>k===j?s:0));
for(let m=0;m<16;m++)G.push(Array.from({length:4},(_,k)=>m>>k&1?1:-1));
const [I]=G.filter(q=>q[0]===2),idx=new Map(G.map((q,i)=>[q.join(),i]));
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w].map(t=>t/2);
const table=G.map(q=>G.map(r=>idx.get(mul(q,r).join())));
let products=0;
for(const q of G)for(const r of G){assert(idx.has(mul(q,r).join()),"finite closure");products++;}
const unit=idx.get(I.join()),im=q=>q.slice(1),R=G.map(q=>[1,2,3].map(k=>im(mul(mul(q,G[2*k+1]),inv(q))).map(x=>x/2)));
let haar=0;
for(let a=0;a<3;a++)for(let i=0;i<3;i++){
  assert(R.reduce((t,r)=>t+r[a][i],0)===0,"Haar adjoint first moment");
  for(let b=0;b<3;b++)for(let j=0;j<3;j++){
    assert(R.reduce((t,r)=>t+r[a][i]*r[b][j],0)===(a===b&&i===j?8:0),"Haar Schur second moment");
    haar++;
  }
}
let seed=70329;const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;};
const conv=(a,b)=>{const c=Array(24).fill(0n);for(let j=0;j<24;j++)for(let k=0;k<24;k++)c[table[j][k]]+=a[j]*b[k];return c;};
const dot=f=>Array.from({length:24},(_,i)=>BigInt(f(i)));
const sum=(w,f)=>w.reduce((s,z,i)=>s+z*f(i),0n);
let laws=0,packets=0,second=0;
for(let t=0;t<180;t++){
  let w=dot(i=>+(i===unit)),total=1n,spike=1n,word=unit;
  for(let step=0;step<2+t%7;step++){
    const q=random()%24, k=BigInt(step===0&&t%11===0?0:1+random()%9),r=G.map((v,i)=>1n+(i===q?24n*k:0n));
    const sign=(random()>>>27)&1;
    const signed=sign?r.map((_,i)=>r[idx.get(inv(G[i]).join())]):r;
    w=conv(w,signed);total*=24n*(1n+k);spike*=24n*k;
    word=table[word][sign?idx.get(inv(G[q]).join()):q];
    for(let i=0;i<24;i++){assert(24n*w[i]===total-spike+24n*spike*BigInt(i===word),"conditional convolution");laws++;}
  }
  const K=Array.from({length:3},()=>Array.from({length:3},()=>Number((random()>>>13)%11)-5));
  const z=i=>BigInt(K.reduce((val,row,a)=>val+row.reduce((v,k,b)=>v+k*R[i][a][b],0),0));
  const g=i=>BigInt(Number((i*i*(t+1)+41*i+6*t)%87)-43);
  const abs=x=>x<0n?-x:x;
  const one=dot(()=>1),f2=sum(one,i=>z(i)**2n),g2=sum(one,i=>g(i)**2n);
  const maxDensityDelta=23n*spike;
  assert((abs(24n*sum(w,i=>z(i)*g(i))-total*sum(one,i=>z(i)*g(i))))**2n<=maxDensityDelta**2n*f2*g2,"signed relative pairing");packets++;
  const frob=BigInt(K.flat().reduce((val,x)=>val+x*x,0));
  assert(f2===8n*frob,"arbitrary signed adjoint Gram");second++;
  const varianceNumerator=total*sum(w,i=>z(i)**2n)-sum(w,z)**2n;
  assert(3n*varianceNumerator>=total*(total-maxDensityDelta)*frob,"relative variance lower");second++;
}
const Iser=(n,k)=>{if(!k)return +(n===0);let t=1;for(let j=1;j<=n;j++)t*=k/(2*j);let s=t;for(let j=1;j<1000;j++){t*=k*k/(4*j*(j+n));s+=t;if(t<=s*1e-17)break;}return s;};
let bessel=0,angular=0;
for(const k of [.01,.1,.4,1,2,4,8,16,32,64,128,256]){
  const base=Iser(1,k),r=Iser(2,k)/base, N=1536;
  assert(1-r>1/(4*(1+k)),"one step Bessel calibration");
  for(let n=1;n<=16;n++){
    const lambda=Iser(n+1,k)/base;
    assert(lambda>=0&&lambda<=r**n+2e-13,"all orders ratio");bessel++;
    let den=0,num=0;
    for(let j=1;j<N;j++){
      const theta=Math.PI*j/N,w=(j%2?4:2)*Math.sin(theta)*Math.exp(k*(Math.cos(theta)-1));
      den+=w*Math.sin(theta);num+=w*Math.sin((n+1)*theta)/(n+1);
    }
    assert(Math.abs(lambda-num/den)<4e-12,"independent angular quadrature");angular++;
  }
}
console.log(JSON.stringify({products,haar,laws,packets,second,bessel,angular}));
