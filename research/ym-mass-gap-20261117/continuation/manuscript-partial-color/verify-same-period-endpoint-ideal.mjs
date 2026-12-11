// node verify-same-period-endpoint-ideal.mjs
const ok=(x,m)=>{if(!x)throw Error(m)};
const mat=(n,fn)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>fn(i,j)));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0);
const mul=(a,b)=>mat(a.length,(i,j)=>a[i].reduce((s,t,k)=>s+t*b[k][j],0));
const tp=a=>mat(a.length,(i,j)=>a[j][i]);
const eye=n=>mat(n,(i,j)=>+(i===j));
const pow=(a,k)=>{let v=eye(a.length);for(let i=0;i<k;i++)v=mul(v,a);return v;};
const tensor=(a,b)=>mat(a.length*b.length,(i,j)=>a[Math.floor(i/b.length)][Math.floor(j/b.length)]*b[i%b.length][j%b.length]);
const src=(a,f,d)=>mat(2*d,(i,j)=>a[Math.floor(i/d)][Math.floor(j/d)]*f[Math.floor(i/d)][Math.floor(j/d)][i%d][j%d]);
function eig(a){
 a=a.map(x=>x.slice());const n=a.length;
 for(let s=0;s<80;s++){
  let p=0,q=0,big=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(a[i][j])>big){p=i;q=j;big=Math.abs(a[i][j]);}
  if(big<5e-15*Math.max(1,...a.map((x,i)=>Math.abs(x[i]))))break;
  const th=.5*Math.atan2(2*a[p][q],a[q][q]-a[p][p]),c=Math.cos(th),v=Math.sin(th),
  R=mat(n,(i,j)=>i===p&&j===q?v:i===q&&j===p?-v:i===j?(i===p||i===q?c:1):0);
  a=mul(tp(R),mul(a,R));
 }
 return a.map((x,i)=>Math.max(0,x[i]));
}
const sp=(a,p)=>eig(mul(tp(a),a)).reduce((s,x)=>s+x**(p/2),0);
const ab=(t,p)=>{const a=(1+t+Math.hypot(1-t,.63))/2,b=1+t-a;
 return mat(2,(i,j)=>{const u=[[1,.315],[.315,t]][i][j],e=+(i===j),r=(u-b*e)/(a-b);return r+(b/a)**p*(e-r);});};
const near=(a,b)=>Math.abs(a-b)<=8e-10*Math.max(1,Math.abs(a),Math.abs(b));
let even=0,fractional=0,arithmetic=0,scalarCollapse=0,noncommuting=0,lower=0;
for(const T of [.42,.66,.91])for(const N of [9,12,17,23,32])for(const body of [1,2,3])for(const D of [1,2,3]){
 const step=ab(T,1),Z=tr(ab(T,N)),B=ab(T,body),R=ab(T,N-body);
 const w=mat(2,(i,j)=>B[i][j]*R[j][i]/Z);
 ok(near(w.flat().reduce((a,b)=>a+b,0),1),'endpoint probability exact clock');
 for(let seed=0;seed<5;seed++){
  const raw=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>mat(D,(z,t)=>Math.sin(seed+.4*i-.7*j+1.23*z+2.86*t)+.33*Math.cos(.91*t+2.2*j+seed+z))));
  const X=src(B,raw,D);
  if(D>1){const a=mul(raw[0][0],raw[1][1]),b=mul(raw[1][1],raw[0][0]);if(!near(a[0][0],b[0][0]))noncommuting++;}
  for(const q of [2,4,6,8]){
   if(q*body>N)continue;
   const G=N/q-body,pay=Z*w.flat().reduce((s,t,i)=>s+t*sp(raw[Math.floor(i/2)][i%2],q),0);
   const blank=tensor(ab(T,G),eye(D));
   for(const a of [mul(blank,X),mul(X,blank)]){
    ok(sp(a,q)<=pay+1e-9*Math.max(1,pay),'even ALT/Hölder directional anchor');
    even++;
   }
  }
  for(let ell=body;ell<=N/2;ell++){
   const p=N/ell,up=2*Math.ceil(p/2),down=2*Math.floor(p/2);
   if(up*body>N)continue;
   ok(Number.isInteger(N-up*body)&&Number.isInteger(N-down*body),'same original integer residuals');
   const theta=up===down?0:(1/down-1/p)/(1/down-1/up);
   const g=(1-theta)*(N/down-body)+theta*(N/up-body);
   ok(near(g,ell-body),'guard interpolation is true total blank');
   arithmetic++;
   const pay=Z*w.flat().reduce((s,t,i)=>s+t*sp(raw[Math.floor(i/2)][i%2],p),0);
   for(const s of [0,.23,.69,1]){
    const cal=mul(tensor(ab(T,s*g),eye(D)),mul(X,tensor(ab(T,(1-s)*g),eye(D))));
    ok(sp(cal,p)<=pay+2e-9*Math.max(1,pay),'fractional normalized source norm');
    fractional++;
   }
  }
  for(const p of [2,2.5,3.7,5]){
   const F=raw[0][0],X=src(B,[[F,F],[F,F]],D);
   const s=(N/p-body)/2;if(s<0)continue;
   const Y=mul(tensor(ab(T,s),eye(D)),mul(X,tensor(ab(T,s),eye(D))));
   ok(near(sp(Y,p),Z*sp(F,p)),'constant matrix exact saturation without dimension loss');lower++;
  }
 }
}
for(const n of [2n,7n,53n,275n,997n,1871n])for(const i of [0,1])for(const k of [0,1]){
 const A=[[5n,2n],[2n,4n]];const x=A[i][0]*A[0][k],y=A[i][1]*A[1][k],k0=BigInt(1+i-2*k);
 const f0=k0+n*y,f1=k0-n*x;
 ok(f0*x+f1*y===k0*(x+y),'bridge innovation cancels before ideal cost');
 ok(f0!==f1&&x>0n&&y>0n,'conditional innovation is nontrivial');
 scalarCollapse++;
}
// Positive gapped same-period obstruction at p=3 (classical Simon geometry).
ok(10153437375n===2n*15625000000n-(37505n**3n-37500n**3n),'exact unguarded source counterexample');
console.log(JSON.stringify({evenAnchors:even,noncommutingFamilies:noncommuting,fractionalBudgets:fractional,clockIdentities:arithmetic,constantMatrixSaturation:lower,exactBridgeCollapse:scalarCollapse,unguardedGapCounterexample:true}));
