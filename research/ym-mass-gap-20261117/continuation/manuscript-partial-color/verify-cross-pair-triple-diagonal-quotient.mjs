// Arithmetic corroboration, not a substitute for the characteristic-zero proof.
const ok=(x,msg)=>{if(!x)throw Error(msg)};
let margins=0,corners=0,coordinate=0,truncated=0,negative=0;
for(let q=10;q<=1000;q+=10){
  const m=20*q,h=q/10,p=28*m,l=19*m+q-h,R=2*m+q+2*h;
  const v0=7*m-q, cap=p+q-16*m-v0;
  ok(cap===5*m+2*q&&cap+16*m<p&&2*m+3*h<p-l,"quotient margins");margins++;
  for(const delta of [-m,-m+1,0,m-1,m]){
    const a=17*m+q-delta,c=8*m+delta;
    for(const [i,v] of [[a,c],[a-q,c],[a,c-q]]){
      const i1=i-16*m,v1=v-v0;
      ok(i1>=0&&v1>=0&&i1+v1<=cap,"shifted upper support");
      ok(i1+2*h<=R,"u cap");
      for(const t of [0,h])for(const j of [0,h]){
        ok(m-delta+t+j>=0 && m-delta+3*h-t<=2*m+3*h && h>=t && 2*h>=t+j,"V cap");corners++;
      }
    }
  }
}
const M=101n,mod=x=>(x%M+M)%M;
const inv=x=>{x=mod(x);for(let i=1n;i<M;i++)if(mod(x*i)===1n)return i;throw Error("zero")};
const div=(x,y)=>mod(x*inv(y));
for(let zi=2;zi<15;zi++)for(let ui=2;ui<15;ui++)for(let vi=1;vi<13;vi++){
  const z=BigInt(zi),u=BigInt(ui),V=BigInt(vi);
  const r=div(1n+u*V,1n+V);
  ok(div(r-1n,u-r)===V,"physical 45 coordinate");
  const X=div(z-u,z),Y=div(z-1n,z),U=mod(1n-X),W=inv(V),D=mod(U+(1n-Y)*W);
  if(D===0n)continue;
  ok(div(U,D)===div(u*V,1n+u*V),"B");
  ok(div((X-Y)*W,(1n+W)*D)===div((1n-u)*V,(1n+V)*(1n+u*V)),"A"); coordinate++;
}
// Ring Z/101[u,V,z]/(u^a,V^b,z^p) and monic multiplication in z.
const get=(a,b,c)=>Array.from({length:a},()=>Array.from({length:b},()=>Array(c).fill(0)));
const prod=(a,b,p,d,F)=>{
  const Q=get(a,b,p);
  for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k=0;k<p;k++){
    let binom=1n;
    for(let t=0;t<=d;t++){
      if(i+t<a&&k+d-t<p)Q[i+t][j][k+d-t]=Number(mod(BigInt(Q[i+t][j][k+d-t])+(-1n)**BigInt(t)*binom*BigInt(F[i][j][k])));
      binom=binom*BigInt(d-t)/BigInt(t+1);
    }
  }
  return Q;
};
const nz=A=>A.some(X=>X.some(Y=>Y.some(Boolean)));
for(let a=1;a<=6;a++)for(let b=1;b<=5;b++)for(let cap=0;cap<=7;cap++)for(let d=0;d<=8;d++){
  const p=cap+d+1, F=get(a,b,p);
  F[a-1][b-1][cap]=1;
  for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k=0;k<cap;k++)F[i][j][k]=(37*i+19*j+11*k+a)%101;
  ok(nz(prod(a,b,p,d,F)),"monic injectivity"); truncated++;
  if(d>0){const G=get(a,b,p);G[a-1][b-1][p-d]=1;ok(!nz(prod(a,b,p,d,G)),"strict z margin indispensable");negative++}
}
console.log({margins,corners,coordinate,truncated,negative});
