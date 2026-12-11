// Independent direct-inverse fixture for the exact block physical-source return test.
const ab=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=ab(a);b=ab(b);while(b){const c=a%b;a=b;b=c}return a};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero divisor");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
const z=F(0),o=F(1),t=F(2),add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>F(-x[0],x[1]),sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),div=(x,y)=>F(x[0]*y[1],x[1]*y[0]),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const nval=x=>Number(x[0])/Number(x[1]);
const mat=(r,c,f)=>Array.from({length:r},(_,i)=>Array.from({length:c},(_,j)=>f(i,j)));
const ident=n=>mat(n,n,(i,j)=>i===j?o:z),diag=x=>mat(x.length,x.length,(i,j)=>i===j?x[i]:z);
const transp=m=>mat(m[0].length,m.length,(i,j)=>m[j][i]);
const mm=(a,b)=>mat(a.length,b[0].length,(i,j)=>a[i].reduce((r,x,k)=>add(r,mul(x,b[k][j])),z));
const ma=(a,b)=>mat(a.length,a[0].length,(i,j)=>add(a[i][j],b[i][j]));
const ms=(a,b)=>mat(a.length,a[0].length,(i,j)=>sub(a[i][j],b[i][j]));
const multiply=(...ms)=>ms.reduce(mm);
const scale=(a,x)=>mat(a.length,a[0].length,(i,j)=>mul(a[i][j],x));
const block=(a,i,j,r,c)=>mat(r,c,(u,v)=>a[i+u][j+v]);
const eqq=(a,b)=>a.every((r,i)=>r.every((x,j)=>eq(x,b[i][j])));
const check=(a,m)=>{if(!a)throw Error(m)};
const pow=(a,n)=>{let p=ident(a.length);for(let i=0;i<n;i++)p=mm(p,a);return p};
function inverse(a){
 const n=a.length,m=a.map((p,i)=>[...p,...ident(n)[i]]);
 for(let i=0;i<n;i++){
  const p=m.findIndex((r,k)=>k>=i&&r[i][0]!==0n);check(p>=i,"actual direct inverse pivot");
  if(i!==p)[m[i],m[p]]=[m[p],m[i]];
  const v=m[i][i];for(let k=i;k<2*n;k++)m[i][k]=div(m[i][k],v);
  for(let j=0;j<n;j++)if(j!==i){const c=m[j][i];for(let k=i;k<2*n;k++)m[j][k]=sub(m[j][k],mul(c,m[i][k]))}
 }
 return m.map(r=>r.slice(n))
}
function rot(n,i,j,x){
 const u=mul(x,x),b=add(o,u),c=div(sub(o,u),b),s=div(mul(t,x),b),M=ident(n);
 M[i][i]=M[j][j]=c;M[i][j]=neg(s);M[j][i]=s;return M
}
let identities=0,noncommute=0,position=0;
for(let n=3;n<=7;n++)for(let q=1;q<=4;q++){
 let H=ident(n);for(let i=0;i<n-1;i++)H=mm(rot(n,i,n-1,F(q+i+1,5+2*i)),mm(rot(n,i,i+1,F(q+2,9+i)),H));
 check(eqq(mm(H,transp(H)),ident(n)),"orthogonal input verified");
 const d=diag(Array.from({length:n},(_,i)=>F((i+1)*(q+1),q*37)));
 const L=multiply(transp(H),d,H);
 for(let r=1;r<n;r++){
  const B=block(L,r,0,n-r,r),C=block(L,r,r,n-r,n-r),A=block(L,0,0,r,r);
  for(const x of [z,F(1,400),F(1,7),F(1)]){
   const V=inverse(ma(L,scale(ident(n),x))),U=inverse(ma(C,scale(ident(n-r),x)));
   const G=block(V,0,0,r,r),D=inverse(G),M2=block(pow(V,2),0,0,r,r),M3=block(pow(V,3),0,0,r,r);
   const S=mm(transp(B),mm(U,B)),R2=multiply(transp(B),pow(U,2),B),R3=multiply(transp(B),pow(U,3),B);
   check(eqq(S,ms(ma(A,scale(ident(r),x)),D)),"ordinary Schur");
   check(eqq(multiply(G,R2,G),ms(M2,mm(G,G))),"exact second-moment Ward subtraction");
   check(eqq(ma(multiply(G,R3,G),multiply(M2,D,M2)),M3),"exact third moment correction");
   identities+=3;if(!eqq(mm(M2,G),mm(G,M2)))noncommute++;
   if(x[0]===0n)position++;
  }
 }
}
let previous=0,scaled=[];
for(const den of [100,400,1600,6400,25600,102400]){
 const e=F(1,den),D=diag([mul(F(3),e),mul(F(6),e),F(1,2),F(3,4)]);
 let H=ident(4);for(const [i,j,k] of [[0,2,1],[1,3,2],[0,3,3],[1,2,5]])H=mm(rot(4,i,j,mul(F(k),e)),H);
 const L=multiply(transp(H),D,H),B=block(L,0,2,2,2),C=block(L,0,0,2,2);
 const W=block(pow(inverse(L),2),2,2,2,2),G0=block(inverse(L),2,2,2,2);
 check(nval(add(W[0][0],W[1][1]))<50,"uniform tested block Ward matrix");
 const orig=H.reduce((a,row,i)=>a+nval(row[2])**2/nval(D[i][i])**2.5,0);
 const c=mm(B,[[G0[0][0]],[G0[1][0]]]).map(r=>nval(r[0]));
 const a=nval(C[0][0]),b=nval(C[0][1]),d=nval(C[1][1]),off=Math.hypot(a-d,2*b);
 const hi=(a+d+off)/2,lo=(a*d-b*b)/hi;
 const wn=c[0]**2+c[1]**2,coal=a*c[0]**2+2*b*c[0]*c[1]+d*c[1]**2;
 const wl=(hi*wn-coal)/(hi-lo),wh=wn-wl;
 const ret=wl/lo**2.5+wh/hi**2.5;
 check(orig>previous&&ret>0,"actual dual-direction fractional growth");
 check(Math.abs(orig-ret)<50,"mapped return retains growth to bounded error");
 previous=orig;scaled.push([den,orig,ret,nval(add(W[0][0],W[1][1]))].map(q=>Number(q.toFixed(6))));
}
check(noncommute>0,"noncommuting checks");
const invisible=diag([F(1,10000),o]);const link=block(invisible,1,0,1,1);
check(eqq(link,[[z]])&&nval(pow(inverse(invisible),2)[0][0])>10**7,"no Ward condition no preservation");
console.log(JSON.stringify({status:"PASS",exactId:identities,noncommutingCases:noncommute,zeroLimitWard:position,fractionalPairs:scaled,negativeControls:1}));
