// Noncommuting positive-kernel and exact rational checks; not an isotropic simulation.
function verify(){
  const ck=(p,msg)=>{if(!p)throw Error(msg)};
  const F=(n,d=1n)=>[BigInt(n),BigInt(d)];
  const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
  const sub=(a,b)=>add(a,[-b[0],b[1]]);
  const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
  const div=(a,b)=>[a[0]*b[1],a[1]*b[0]];
  const sq=a=>mul(a,a), pos=a=>a[0]>=0n, one=F(1);
  let exactUpper=0,exactLower=0,schur=0,twistedPaths=0,contacts=0;
  for(let i=1;i<100;i++)for(let u=1;u<=12;u++){
    const q=F(i,100),d=sub(one,q),v=mul(d,F(u,48)),v2=sq(v);
    const a=add(one,v2), b=mul(F(2),v), c=div(q,sub(one,v)), bound=add(one,div(mul(F(9),v2),d));
    const x=sub(bound,a),y=sub(bound,c);
    ck(pos(x)&&pos(y)&&pos(sub(mul(x,y),sq(b))),"exact upper block");
    exactUpper++;
    if(i>=50){
      const lower=add(one,div(v2,mul(F(64),d)));
      const off=mul(F(1,2),mul(q,v));
      ck(pos(sub(sq(off),mul(sub(lower,one),sub(lower,sq(q))))),"exact lower block");
      exactLower++;
    }
  }
  const mulq=([a,b,c,d],[e,f,g,h])=>[
    a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e
  ];
  const inv=([a,b,c,d])=>[a,-b,-c,-d];
  const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
  const frames=[[5,0,0,0],[3,4,0,0],[4,0,3,0],[1,2,2,4],[0,-5,0,0],[3,0,0,4]];
  const pts=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>i>>1===j?(i%2===0?1:-1):0));
  const V=(u,v,l,r)=>mulq(mulq(mulq(u,r),inv(v)),inv(l))[0];
  for(const L of frames)for(const R of frames)for(const l of frames)for(const r of frames){
    const z=pts.reduce((s,u)=>s+pts.reduce((t,v)=>t+V(u,v,L,R)*V(u,v,l,r),0),0);
    ck(z===16*dot(L,l)*dot(R,r),"fundamental two-path Schur overlap");
    schur++;
  }
  const Ix=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
  const prod=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,x,k)=>s+x*b[k][j],0)));
  for(const n of [2,4,8])for(const q of [.18,.49,.70,.90,.96])for(const N of [18,32,70,128,180])for(const twist of [0,1,n-1]){
    const d=1-q, K=Ix(n).map((row,i)=>row.map((_,j)=>{
      let val=1;
      for(let k=1;k<n;k*=2)val*=((i^j)&k)?(1-q)/2:(1+q)/2;
      return val;
    }));
    let A=Ix(n), B=Ix(n), exponent=0;
    for(let t=0;t<N;t++){
      const v=d*(1+(7*t)%11)/48;
      exponent+=9*v*v/d;
      const c=((7*t+5)&(n-1))||1;
      const phase=(t%3===0?-1:1);
      const factor=j=>{
        let neg=false;
        for(let k=1;k<n;k*=2)if((c&j)&k)neg=!neg;
        return Math.exp(v*(neg?-phase:phase));
      };
      A=prod(A,K.map(row=>row.map((x,j)=>x*factor(j))));
      B=prod(B,K);
    }
    const F=A.reduce((s,row,i)=>s+row[i^twist],0), F0=B.reduce((s,row,i)=>s+row[i^twist],0);
    const z=(1+q**(N/2))**Math.log2(n)-1;
    ck(F>=F0-1e-12&&F<=(1+z)*Math.exp(exponent)+2e-12,"twisted path envelope");
    twistedPaths++;
  }
  for(const M of [16,21,32,64,130,512]){
    const x=[1,2,3,4].map(k=>4*M*M*Math.sin(Math.PI*k/M)**2);
    const w=x.map((a,j)=>-1/x.reduce((p,b,k)=>j===k?p:p*(a-b),1));
    ck(w.reduce((s,v)=>s+Math.abs(v),0)<=4/(315*16**3),"four-mode scaled coefficient bound");
    for(const m of [0,1,2,M-1,M-2]){
      const v=w.reduce((s,y,i)=>s+y*Math.cos(2*Math.PI*(i+1)*m/M),0);
      ck(Math.abs(v)<2e-17,"four-mode contact cancellation");
      contacts++;
    }
  }
  return {exactUpper,exactLower,schur,twistedPaths,contacts};
}
function verifyCharacters(){
 const qm=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
 const inv=([a,b,c,d])=>[a,-b,-c,-d];
 const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
 const frames=[[5,0,0,0],[3,4,0,0],[4,0,3,0],[1,2,2,4],[0,-5,0,0],[3,0,0,4]];
 const axial=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>(i>>1)===j?(i%2===0?2:-2):0));
 const cube=Array.from({length:16},(_,i)=>Array.from({length:4},(_,j)=>i&(1<<j)?1:-1));
 const pts=axial.concat(cube), chars=d=>[625,50*d,4*d*d-625];
 const data=frames.flatMap(L=>frames.map(R=>pts.flatMap(u=>pts.map(v=>{
  const y=qm(qm(qm(u,R),inv(v)),inv(L))[0];
  return [2500,50*y,y*y-2500];
 }))));
 let n=0;
 for(let a=0;a<36;a++)for(let b=0;b<36;b++){
   const h=chars(dot(frames[Math.floor(a/6)],frames[Math.floor(b/6)]));
   const g=chars(dot(frames[a%6],frames[b%6]));
   for(let j=0;j<3;j++)for(let k=0;k<3;k++){
     let sum=0;
     for(let i=0;i<576;i++)sum+=data[a][i][j]*data[b][i][k];
     if(sum*(j+1)**2!==(j===k?576*16*h[j]*g[j]:0))throw Error("exact off-diagonal spin orthogonality / two-sided overlap");
     n++;
   }
 }
 return n;
}
console.log(JSON.stringify({...verify(),exactCharacters:verifyCharacters()}));
