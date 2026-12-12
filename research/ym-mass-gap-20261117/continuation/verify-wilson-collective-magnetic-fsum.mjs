// node verify-wilson-collective-magnetic-fsum.mjs
// Independent finite spectral algebra and stencil tests; no synthetic spectrum is a Wilson-law result.
const fail=(s)=>{throw Error(s)};
let spectral=0, stencil=0, hidden=0, osc=0, locality=0;
const agree=(x,y,s,t=2e-10)=>{if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x-y)>t*Math.max(1,Math.abs(x),Math.abs(y)))fail(s+": "+x+" != "+y);};
const empty=n=>Array.from({length:n},()=>Array(n).fill(0));
const matmul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((v,x,k)=>v+x*B[k][j],0)));
const comm=(A,B)=>{const C=matmul(A,B),D=matmul(B,A);return C.map((r,i)=>r.map((x,j)=>x-D[i][j]));};
for(let n=3;n<=8;n++)for(const B of [0.13,0.8,4,13,74]) for(let r=0;r<6;r++){
  const E=Array.from({length:n},(_,j)=>j===1?0:j*(r+1)/(n+1)); // exact degenerate block, plus ordered positive states
  const H=empty(n); E.forEach((e,j)=>H[j][j]=e);
  const M=empty(n); for(let i=0;i<n;i++)for(let j=i;j<n;j++)M[i][j]=M[j][i]=Math.cos((i+1)*(j+1)*(r+2))+Math.sin(i+j+3);
  const p=E.map(x=>Math.exp(-B*x));const Z=p.reduce((a,b)=>a+b,0);
  const C=comm(H,M), Q1=comm(M,C), Q3=comm(C,comm(H,C));
  const avg=Q=>Q.reduce((a,row,i)=>a+p[i]*row[i]/Z,0);
  for(const [order,check] of [[1,avg(Q1)],[3,-avg(Q3)]]){
    let fsum=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++) {
      const w=E[j]-E[i]; if(w===0)continue;fsum+=(p[i]-p[j])*w**order*M[i][j]**2/Z;
    }
    agree(2*fsum,check,"full-frequency commutator "+order);spectral++;
  }
}
for(const L of [8,12,16,24])for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)for(let w=-3;w<=3;w++) {
  const k=[u,v,w].map(s=>2*Math.PI*s/L), X=[0,1,2],dot=y=>y.reduce((z,t,i)=>z+t*k[i],0); 
  for(let i=0;i<3;i++){
    const tr=X.filter(j=>j!==i), [j,l]=tr;const corners=[];
    for(const a of tr)for(const sign of [-1,1])for(const t of [0,1])for(const s of [0,1]){
      const y=[0,0,0]; y[i]=t;y[a]=s*sign; corners.push(y);
    }
    const direct=(g)=>corners.reduce((z,y)=>z+g(dot(y))/4,0);
    const c=(4+2*Math.cos(k[j])+2*Math.cos(k[l]))/4;
    agree(direct(Math.cos),c*(1+Math.cos(k[i])),"stencil real");
    agree(direct(Math.sin),c*Math.sin(k[i]),"stencil imaginary");
    if(k.every(x=>Math.abs(x)<=Math.PI/3)&&Math.hypot(direct(Math.cos),direct(Math.sin))<3*Math.sqrt(3)/2-1e-12)fail("low momentum floor");
    stencil++;
  }
}
for(const L of [8,16]) {
  const mod=x=>((x%L)+L)%L, es=(x,i)=>x.map(mod).join(",")+":"+i;
  const around=(x,i,d)=>x.map((t,j)=>t+(j===i?d:0)), planes=[];
  for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const x=[a,b,c];planes.push([es(x,i),es(x,j),es(around(x,i,1),j),es(around(x,j,1),i)]);
  }
  const byLink=new Map();
  planes.forEach((p,n)=>{for(const e of p){if(!byLink.has(e))byLink.set(e,[]);byLink.get(e).push(n);}});
  if([...byLink.values()].some(a=>a.length!==4))fail("plaquette incidence");
  for(let p=0;p<planes.length;p+=31){
    const near=new Set(planes[p].flatMap(e=>byLink.get(e)));
    const twice=new Set([...near].flatMap(q=>planes[q].flatMap(e=>byLink.get(e))));
    if(near.size>13||twice.size>169)fail("uniform degree");
    locality++;
  }
}
for(const B of [0.04,0.3,1,4,12,100]) for(const x1 of [.2,1.,5.])for(const x2 of [6,9,23])for(const x of [.05,1e-3,1e-6,1e-9]) {
  const q=y=>y*(-Math.expm1(-B*y));const weight=.002;
  const m1=q(x)*weight,m3=x*x*m1;
  const a=(x2*x2*m1-m3)/((x2*x2-x1*x1)*q(x1));
  const b=(m3-x1*x1*m1)/((x2*x2-x1*x1)*q(x2));
  if(a>=1||b>=1||a<0||b>0)fail("positive atoms and expected signed reallocation");
  for(const j of [0,2]) agree(x1**j*q(x1)+x2**j*q(x2), (1-a)*x1**j*q(x1)+(1-b)*x2**j*q(x2)+x**j*m1,"two exact restored moments");
  hidden++;
}
for(const B of [4,7,11])for(const w of [.005,.02,.04,.11,.27,.5,1.2,2.4]){
  const z=Math.exp(-B*w), weight=w*w/(8*(1-z)**2);
  let check=0, p=1-z;
  for(let n=0;n<10000;n++){check+=p*w*w*(n+1)*(n+2)/16;p*=z;}
  agree(weight,check,"actual oscillator sum");
  osc++;
}
let conservation=0;
for(const sites of [3,4,5])for(const beta of [.04,.2,.8])for(const J of [.13,.48,1.2]) {
  const n=1<<sites, Q=[];
  for(let x=0;x<sites;x++){
    const L=empty(n),y=(x+1)%sites;
    for(let j=0;j<n;j++){
      const zx=1-2*((j>>x)&1),zy=1-2*((j>>y)&1);
      L[j][j]=J*zx*zy+(0.37+0.01*x)*zx;
      L[j][j^(1<<x)]=0.61+0.05*x;
    } Q.push(L);
  }
  const H=empty(n);
  for(const R of Q) for(let i=0;i<n;i++)for(let j=0;j<n;j++)H[i][j]+=R[i][j];
  let term=empty(n),dens=empty(n);for(let i=0;i<n;i++)term[i][i]=dens[i][i]=1;
  for(let r=1;r<=70;r++){
    term=matmul(term,H).map(row=>row.map(z=>-beta*z/r));
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)dens[i][j]+=term[i][j];
  }
  const Z=dens.reduce((s,r,i)=>s+r[i],0);
  const ex=A=>A.reduce((s,r,i)=>s+r.reduce((t,z,j)=>t+z*dens[j][i],0),0)/Z;
  const K=Q.map(X=>Q.map(Y=>ex(comm(X,comm(H,Y)))));
  for(let x=0;x<sites;x++){
    agree(K[x].reduce((a,b)=>a+b,0),0,"exact row cancellation");
    for(let y=0;y<sites;y++){agree(K[x][y],K[y][x],"thermal Jacobi symmetry");conservation++;}
  }
  for(let m=0;m<sites;m++){
    const f=Q.map((_,x)=>Math.cos(2*Math.PI*x*m/sites+.2));
    let dir=0,raw=0;
    for(let x=0;x<sites;x++)for(let y=0;y<sites;y++){
      raw+=K[x][y]*f[x]*f[y]/2;dir-=K[x][y]*(f[x]-f[y])**2/4;
    }
    agree(raw,dir,"exact energy f-sum stencil");if(raw< -1e-10)fail("nonnegative energy f-sum");conservation++;
  }
}
console.log(JSON.stringify({spectral,stencil,locality,hidden,osc,conservation,total:spectral+stencil+locality+hidden+osc+conservation}));
