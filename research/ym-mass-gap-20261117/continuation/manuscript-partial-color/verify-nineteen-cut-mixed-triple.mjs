// Verify mixed-triple matching caps, dual annihilation, inverse jets and narrowed support.
const ck=q=>{if(!q)throw Error("mixed-triple fixture failed")};
function ch(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a}
function ff(n,k){if(k>n)return 0n;let a=1n;for(let i=0;i<k;i++)a*=BigInt(n-i);return a}
const sign=n=>n%2?-1n:1n;
let triangles=0,margins=0,supportCorners=0,annihilations=0,jetCoefficients=0,blockCounts=0;
for(let n=4;n<=92;n+=4)for(let K=0;K<=n;K+=2)for(let l=0;l<=2*n;l+=2)
 for(let S=Math.abs(l-n);S<=Math.min(l+n,K);S+=2){ck((2*n-l)/2 >= (n-K)/2);triangles++;}
for(let q=10;q<=1000;q+=10){
  const m=20*q,h=q/10,n=32*m,p=28*m,R=m/2+q+2*h,L=41*m/2+q-h;
  const amin=35*m/2,vmin=7*m-q,B=7*m/2+2*q;
  const Wbound=m/2+3*h;
  ck(n+8*m<2*n-2*R && amin+B+2*h<p && Wbound<p-L);
  ck(L-(16*m+3*R+3)===3*m-2*q-7*h-3);margins++;
  const ds=[];for(let j=-m;j<=-m/2;j+=2*h+1)ds.push(j);
  ck(ds.length===Math.floor((m/2)/(2*h+1))+1 && (q<250||ds.length===50));
  ck(ds.every((d,i)=>i===0||d-ds[i-1]>2*h));blockCounts++;
  for(let r=0;r<=R;r++){
    const d=n+r,rho=d-p+1,tau=d-24*m+1;
    ck(d-3*rho-tau>=d-L-rho && L>=2*rho+tau);margins++;
  }
  for(const delta of [-m,-m+1,-3*m/4,-m/2-1,-m/2])
   for(const tt of [0,h])for(const jj of [0,h])for(const [u,v] of [[0,0],[q,0],[0,q]]){
      const i=17*m+q-delta-u,k=8*m+delta-v,ip=i-amin,kp=k-vmin;
      ck(ip>=0&&kp>=0&&ip+kp<=B&&B-ip-kp===p+q-i-k);
      const quotedV=-m/2-delta+tt+jj;
      ck(quotedV>=0&&quotedV+(h-tt)+(2*h-tt-jj)<=Wbound);
      ck(ip+2*h<=R&&amin+B+2*h<p);supportCorners++;
  }
}
// Explicit formal differentiation of (a+c)^tau a^i b^j c^k by (da-dc)^P db^P.
for(let P=1;P<=9;P++)for(let tau=1;tau<=7;tau++){
  const remainder=2*P-1;
  for(let i=0;i<=remainder;i++)for(let j=0;j<=remainder-i;j++){
    const k=remainder-i-j;
    if(j<P)continue;
    const coeff=new Map;
    for(let l=0;l<=tau;l++)for(let x=0;x<=P;x++){
      const av=i+l,cv=k+tau-l;
      if(av<x||cv<P-x)continue;
      const y=av-x;
      const c=ch(tau,l)*ch(P,x)*sign(P-x)*ff(av,x)*ff(cv,P-x)*ff(j,P);
      coeff.set(y,(coeff.get(y)||0n)+c);
    }
    ck([...coeff.values()].every(c=>c===0n));annihilations++;
  }
}
function terms(N,f){const m=new Map;for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++)m.set(i+","+j,f(i,j));return m}
function mul(U,V,N){
 const W=terms(N,()=>0n);
 for(const [ka,a] of U)for(const [kb,b] of V){
   if(!a||!b)continue;const [i,j]=ka.split(",").map(Number),[k,l]=kb.split(",").map(Number);
   if(i+j+k+l>N)continue;const u=(i+k)+","+(j+l);W.set(u,W.get(u)+a*b);
 } return W;
}
for(let rho=1;rho<=10;rho++)for(let tau=1;tau<=12;tau++)for(let N=0;N<=7;N++){
 const pos1=terms(N,(i,j)=>ch(rho,i+j)*ch(i+j,i));
 const pos2=terms(N,(i,j)=>j?0n:ch(tau,i));
 const neg1=terms(N,(i,j)=>sign(i+j)*ch(rho+i+j-1,i+j)*ch(i+j,i));
 const neg2=terms(N,(i,j)=>j?0n:sign(i)*ch(tau+i-1,i));
 const U=mul(pos1,pos2,N),V=mul(neg1,neg2,N);
 for(const [k,v] of mul(U,V,N)){ck(v===(k==="0,0"?1n:0n));jetCoefficients++;}
}
console.log(JSON.stringify({triangles,margins,supportCorners,annihilations,jetCoefficients,blockCounts}));
