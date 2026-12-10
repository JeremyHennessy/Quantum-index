// Exact counts and a separate direct product-of-brackets check in the six-spinor chart.
const assert=(x,v)=>{if(!x)throw new Error(JSON.stringify(v))};
const b3=n=>n<3?0:n*(n-1)*(n-2)/6, b2=n=>n<2?0:n*(n-1)/2;
function formula(n,K){const q=K>>1,v=3*q-K;return (q+1)**3-b3(v+2)-((K-n)&1)*b2(v+2)}
function cells(n,K){
 const q=K>>1,out=[];
 for(let x=0;x<=q;x++)for(let y=0;y<=q;y++)for(let z=0;z<=q;z++){
  const L=x+y+z,s=(n-L)&1;
  if(L+s<=K)out.push([x,y,z,s])
 }
 return out;
}
let cases=0,admitted=0,excluded=0,cartan=0,reflection=0,rawCoefficients=0;
for(let n=29;n<=175;n++)for(let K=0;K<=Math.max(Math.floor(9*n/29),Math.floor((n-4)/3));K++){
 const q=K>>1,r=cells(n,K);assert(r.length===formula(n,K),{n,K,count:r.length});cases++;admitted+=r.length;excluded+=(q+1)**3-r.length;
 assert(n-q>(n+K)/2&&n>=2*q+2,{n,K,scope:'three intact hard gates and residual triangle'});
}
const exps=([a,b,c])=>[(a+b-c)/2,(a+c-b)/2,(b+c-a)/2];
const sats=[{n:29,K:0},{n:29,K:9},{n:30,K:5},{n:31,K:8},{n:40,K:10},{n:43,K:12},{n:48,K:12},{n:63,K:19}];
for(const P of [1009,1013]){
 const mod=x=>(x%P+P)%P;
 function pow(x,k){let v=1;x=mod(x);for(;k;k>>=1,x=x*x%P)if(k&1)v=v*x%P;return v}
 const inv=x=>pow(x,P-2);
 for(const {n,K} of sats){
  const q=K>>1,dq=q+1,S=dq**3,ix=(x,y,z)=>(x*dq+y)*dq+z;
  const t=[0,3,11],L=[[0,1],[0,2],[1,2]], rs=cells(n,K);
  for(const [r0,r1,r2,e] of rs){
   const r=[r0,r1,r2],Lr=r0+r1+r2;
   const av=r.map((x,i)=>n-x-(e&&i===0?1:0)),bv=r.map((x,i)=>n-x-(e&&i===1?1:0));
   const a=exps(av),b=exps(bv);assert([...a,...b].every(x=>Number.isInteger(x)&&x>=0)&&Lr+e<=K,{n,K,r,e,a,b});
   const orig=new Int32Array(S);orig[ix(r0,r1,r2)]=L.reduce((p,[i,j],k)=>p*pow(t[j]-t[i],a[k])%P,1);
   let arr=orig;
   function mult(c,u,v) { // multiply c + X_v - X_u; -1 means constant side
    const out=new Int32Array(S);
    for(let x=0;x<=q;x++)for(let y=0;y<=q;y++)for(let z=0;z<=q;z++){
     const w=[x,y,z],ind=ix(x,y,z),f=arr[ind]; if(!f)continue;
     out[ind]=mod(out[ind]+c*f);
     if(v>=0&&w[v]<q){const h=w.slice();h[v]++;const j=ix(...h);out[j]=mod(out[j]+f)}
     if(u>=0&&w[u]<q){const h=w.slice();h[u]++;const j=ix(...h);out[j]=mod(out[j]-f)}
    }
    arr=out;
   }
   for(let k=0;k<L.length;k++){const [i,j]=L[k];for(let h=0;h<b[k];h++)mult(t[j]-t[i],i,j)}
   if(e)mult(t[1]-t[0],-1,1);
   const at=ix(r0,r1,r2),expected=L.reduce((p,[i,j],k)=>p*pow(t[j]-t[i],a[k]+b[k])%P,e?(t[1]-t[0]):1);
   assert(arr[at]===expected&&expected!==0,{phase:'Cartan leading',n,K,r,actual:arr[at],expected});cartan++;
   for(let x=0;x<=q;x++)for(let y=0;y<=q;y++)for(let z=0;z<=q;z++){
    if(x<r0||y<r1||z<r2||x+y+z<Lr||x+y+z===Lr&&(x!==r0||y!==r1||z!==r2))
     assert(arr[ix(x,y,z)]===0,{phase:'raw triangular property',n,K,r,x,y,z});
    rawCoefficients++;
   }
  }
  // Exact evaluations of the complete common-gauge reflection; no leading-term truncation.
  const m=n-q;
  for(let J=q+1;J<=n-q-1;J++){
   const d=n+q-J;
   for(let j=0;j<=q;j++)for(let a=0;a<=q;a++){
    const u=mod(7+3*J+2*a),Y=mod(2+n+j),X=mod(1-u),den=mod(u-Y);
    if(u===0||den===0||Y===1)continue;
    const u2=mod((1-Y)*inv(den)),X2=mod(-X*inv(den)),Y2=mod(-Y*inv(den));
    const R=pow(inv(u),m)*pow(den,d)%P*pow(1-Y,m)%P;
    const g03=pow(X2,a)*pow(Y2,j)%P*pow(mod((u2-Y2)*inv(u2)),m)%P;
    const g12=pow(X,a)*pow(Y,j)%P*pow(inv(u),m)%P*pow(den,d-a-j)%P;
    assert(R*g03%P===mod(((a+j)&1?-1:1)*g12),{phase:'full reflection',n,K,J,a,j,P});
    reflection++;
   }
  }
 }
}
const summary={cases,admitted,excluded,cartan,reflection,rawCoefficients,samples:sats.map(({n,K})=>({n,K,increment19Over18:formula(n,K)}))};
if(typeof console!=="undefined")console.log(JSON.stringify(summary));
