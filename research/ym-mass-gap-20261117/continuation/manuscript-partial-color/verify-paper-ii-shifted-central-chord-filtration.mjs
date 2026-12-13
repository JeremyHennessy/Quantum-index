// Exact finite checks for the shifted ten-cut central valuation envelope.
const A=(b,m)=>{if(!b)throw Error(m)},arr=n=>Array.from({length:n},(_,i)=>i);
const P=65521,mod=x=>((x%P)+P)%P;
function power(x,n){let r=1;for(;n;n>>=1,x=mod(x*x))if(n&1)r=mod(r*x);return r}
const inv=x=>{A(mod(x)!==0,"nonunit modular pivot");return power(mod(x),P-2)};
const F=[1];for(let k=1;k<=4000;k++)F.push(mod(F[k-1]*k));
const fall=(n,k)=>k<0||k>n?0:mod(F[n]*inv(F[n-k]));
const bin=(n,k)=>k<0||k>n?0:mod(fall(n,k)*inv(F[k]));
const sign=k=>k%2?-1:1;
function ranks(j,v){
 const x=11*j+Math.min(7*j,Math.max(0,Math.floor((v-4*j+1)/2)));
 const y=8*j+Math.min(j,Math.max(0,Math.floor((v-7*j+1)/2)));
 return {x,y,p:33*j-x-y};
}
function addPivot(E,row){
 const w=row.slice();
 for(let k=0;k<w.length;k++)if(w[k]){
  if(E[k]){const a=w[k];for(let l=k;l<w.length;l++)w[l]=mod(w[l]-a*E[k][l]);}
  else{const a=inv(w[k]);for(let l=k;l<w.length;l++)w[l]=mod(a*w[l]);E[k]=w;return 1}
 }
 return 0;
}
function directSmith(D,t,s){
 // Eliminate the unweighted pivot blocks of the literal collision columns.
 const c=arr(D-t+1).map(i=>arr(s).map(h=>bin(D-(s-1-h),t+i-(s-1-h))));
 const piv=[];
 for(let k=0;k<s;k++){
  const q=inv(c[k][k]);piv.push(t-s+1+2*k);
  for(let j=k+1;j<c.length;j++){const f=mod(c[j][k]*q);for(let l=k;l<s;l++)c[j][l]=mod(c[j][l]-f*c[k][l]);}
 }
 return piv;
}
function sweepRank(j,v){
 const {x,y,p}=ranks(j,v),N=33*j-1,r=20*j-1-x,n=N-y-12*j, E=[];let rk=0;
 const B=arr(j+1).map(k=>mod(sign(j-k)*bin(j,k)));
 const f1=arr(N+1).map(m=>fall(m,12*j)),f2=arr(N+1).map(m=>fall(m,y)),f3=arr(n+1).map(m=>arr(3*j+1).map(k=>fall(m,k)));
 for(let t=0;t<=r;t++)for(let a=0;a<=n-3*j;a++){
  const row=arr(10*j+1).map(q=>{
   let z=0;
   for(let k=0;k<=j;k++){
    const u=x+t+q+k,l=u-12*j,g=l-a;
    if(l<0||l>n||g<0||g>3*j)continue;
    z=mod(z+mod(mod(mod(B[k]*f1[u])*f2[N-u])*bin(3*j,g))*mod(f3[l][g]*f3[n-l][3*j-g]));
   }
   return z;
  });rk+=addPivot(E,row);
 }
 A(rk===Math.min(10*j+1,p),"literal three-point differential sweep rank");return rk;
}
let smith=0,sweeps=0,counts=0;
for(let j=1;j<=10;j++){
 const X=directSmith(23*j-1,11*j,7*j),Y=directSmith(33*j-1,8*j,j);smith+=X.length+Y.length;
 for(let v=0;v<26*j;v++){
  const {x,y}=ranks(j,v);
  A(x===11*j+X.filter(k=>k<=v).length&&y===8*j+Y.filter(k=>k<=v).length,"collision leading length");
 }
 if(j<=3)for(const v of [0,4*j,9*j-1,10*j-2,10*j-1,10*j,12*j,18*j-1,26*j-1]){sweepRank(j,v);sweeps++}
}
for(let j=1;j<=50;j++){
 let u=0,M=0;
 for(let a=7*j;a<=59*j;a+=2)for(let b=9*j;b<=53*j-2;b+=2)M+=+(Math.abs(a-b)<=10*j&&a+b>=10*j);
 for(let v=0;v<26*j;v++){
  const {p}=ranks(j,v),a=59*j-2*v-p,d=10*j-p;
  if(a>=0&&d>=0)for(let k=Math.abs(a-d);k<=a+d;k+=2)u+=+(k>=9*j&&k<=53*j-2&&(k-9*j)%2===0);
 }
 A(M===210*j*j+21*j&&u===2*(4*j+1)**2,"independent transfer-multiplicity sum");counts++;
}
console.log(JSON.stringify({smith,sweeps,counts}));

// Optional proof certificate: original multihomogeneous grade j=1, not the rational chart dimension.
if(typeof process!=="undefined"&&process.argv.includes("--original")) original();
function original(){
 const j=1,m=22,d=10,ord=9,L=26-ord,DY=m+d,deg=[d,26-ord,33-ord,21,30];
 const poly=()=>Array(L).fill(0),bivar=D=>Array.from({length:D+1},poly);
 function conv(a,b,n=L){const v=poly();for(let i=0;i<n;i++)if(a[i])for(let k=0;k<n-i;k++)if(b[k])v[i+k]=mod(v[i+k]+a[i]*b[k]);return v}
 function multiply(a,b){
  const w=bivar(a.length+b.length-2);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
   const c=conv(a[i],b[j]);for(let k=0;k<L;k++)w[i+j][k]=mod(w[i+j][k]+c[k]);
  }return w;
 }
 function mk(D,terms){const w=bivar(D);for(const [d,k,v]of terms)if(k<L)w[d][k]=mod(v);return w}
 const U=mk(1,[[0,0,1]]),V=mk(1,[[1,0,1]]),Z=mk(0,[[0,1,1]]),one=mk(0,[[0,0,1]]);
 function pow(a,k){let v=one;for(;k;k>>=1,a=multiply(a,a))if(k&1)v=multiply(v,a);return v}
 function product(parts){return parts.reduce((s,v)=>multiply(s,v),one)}
 function solve(A,b){
  const x=A.map((r,i)=>[...r,b[i]]),n=b.length;
  for(let k=0;k<n;k++){
   const i=x.findIndex((r,i)=>i>=k&&r[k]);A0(i>=0,"dual denominator");
   [x[k],x[i]]=[x[i],x[k]];
   const q=inv(x[k][k]);for(let l=k;l<=n;l++)x[k][l]=mod(x[k][l]*q);
   for(let h=0;h<n;h++)if(h!==k){const z=x[h][k];for(let l=k;l<=n;l++)x[h][l]=mod(x[h][l]-z*x[k][l]);}
  }return x.map(r=>r.at(-1));
 }
 const A0=A;
 function dual(D,t,s,c,e,shift){
  // fixed larger axis eta=xi0+shift*delta*xi1; smaller axis vanishes at eta=±delta xi1.
  const eta=mk(1,[[0,0,1],[1,1,shift]]),rs=shift===1?1:-1;
  const b=mk(1,[[0,0,1],[1,1,1-shift]]),last=mk(1,[[0,0,1],[1,0,1]]);
  const common=product([pow(eta,t),pow(V,c),pow(last,e)]),N=D-t-c-e,res=[];
  for(let i=0;i<s;i++){
   const orders=arr(i).map(k=>s-i+k);
   const coef=solve(orders.map(k=>arr(i).map(v=>fall(t+v,k))),orders.map(k=>mod(-fall(t+i,k))));coef.push(1);
   const l=bivar(N);
   for(let v=0;v<=i;v++){
    const t0=product([pow(eta,v),pow(V,N-v),pow(Z,i-v)]);
    const a=coef[v]*(i-v===0||rs===1?1:sign(i-v));
    for(let z=0;z<l.length;z++)for(let k=0;k<L;k++)l[z][k]=mod(l[z][k]+a*t0[z][k]);
   }
   res.push({e:t-s+2*i+1,f:multiply(common,l)});
  }
  const aug=multiply(common,pow(b,s)),R=N-s;
  for(let k=0;k<=R;k++)res.push({e:26,f:product([aug,pow(U,k),pow(V,R-k)])});
  return res;
 }
 const dx=dual(m,11,7,2,1,1),dy=dual(DY,8,1,12,3,0),weights=[];
 for(const X of dx)for(const Y of dy){
  const n=Math.min(X.e,Y.e,26)-ord;if(n<=0)continue;
  const blocks=bivar(d);
  for(let k=0;k<=d;k++)for(let h=0;h<=m;h++){
   const v=m-h+k,z=conv(X.f[h],Y.f[v],n),s=mod(sign(h)*mod(F[v]*F[DY-v]));
   for(let i=0;i<n;i++)blocks[k][i]=mod(blocks[k][i]+s*z[i]);
  }
  weights.push({n,b:blocks});
 }
 const brackets=[
  [mk(1,[[1,0,-1]]),mk(1,[[0,1,1],[1,0,-1]]),U,mk(1,[[0,0,1],[1,0,-1]])],
  [Z,one,one],[one,mk(0,[[0,0,1],[0,1,-1]])],[mk(0,[[0,0,-1]])]
 ];
 const total=deg.reduce((a,b)=>a+b,0)/2,picks=[],E=[];let size=0,rk=0,wide=weights.reduce((a,b)=>a+b.n,0);
 function tableaux(i,left){
  if(i===deg.length){
   if(left)return;
   const top=picks.flatMap((n,k)=>Array(n).fill(k)),bot=deg.flatMap((n,k)=>Array(n-picks[k]).fill(k));
   if(top.some((k,l)=>k>=bot[l]))return;
   const powers=Array.from({length:4},(_,i)=>Array(4-i).fill(0));
   for(let k=0;k<top.length;k++)powers[top[k]][bot[k]-top[k]-1]++;
   const polys=product(powers.flatMap((r,i)=>r.map((v,h)=>pow(brackets[i][h],v))));
   A(polys.length===d+1,"original residual central degree");size++;
   const column=[];
   for(const {n,b}of weights){
    const z=Array(n).fill(0);
    for(let k=0;k<=d;k++){const r=conv(b[k],polys[k],n);for(let i=0;i<n;i++)z[i]=mod(z[i]+r[i]);}
    column.push(...z);
   }
   rk+=addPivot(E,column);return;
  }
  const min=Math.max(0,left-deg.slice(i+1).reduce((s,t)=>s+t,0)),max=Math.min(deg[i],left);
  for(let k=min;k<=max;k++){picks[i]=k;tableaux(i+1,left-k);}
 }
 tableaux(0,total);
 A(size>=5&&rk<=size-5,"actual bracket subspace preserves known central-chord intersection");
 console.log(JSON.stringify({originalFirstGrade:{size,rows:wide,rank:rk,possibleExcess:size-rk-5,prime:P}}));
}
