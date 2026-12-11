// Run with node; no packages, files, seeds or network needed.
// Exact arithmetic verifies the angular-moment algebra and noncommuting second-order terms.
// The one-plaquette Fourier/transfer study is deliberately numerical and finite-cutoff.
let exact=0, coeff=0, numeric=0, ratioChecks=0;
function need(x,m){if(!x)throw Error(m)}
const mu=k=>{let m=1n;for(let j=1;j<=k;j++)m*=BigInt(2*j+1);return m};
const corr=k=>mu(k+2)-mu(k)*mu(2)-8n*(mu(k+1)-mu(k)*mu(1));
need(corr(1)===12n&&corr(2)===240n,"first two angular corrections");
need((corr(2)-6n*corr(1))/24n===7n,"next variance coefficient");
need(mu(3)-mu(1)*mu(2)===60n,"mixed angular covariance");
need(-7n*12n+60n===-24n,"derivative coefficient");exact+=4;
for(let n=0n;n<=256n;n++){
  const c=n*(n+2n);let s2=0n,s4=0n;
  for(let m=-n;m<=n;m+=2n){s2+=m*m;s4+=m**4n}
  need(3n*s2===(n+1n)*c,"character second");
  need(15n*s4===(n+1n)*c*(3n*c-4n),"character fourth");exact+=2;
}
const add=(A,B)=>A.map((r,i)=>r.map((k,j)=>k+B[i][j]));
const scale=(A,s)=>A.map(r=>r.map(k=>k*s));
const mul=(A,B,z)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,k,l)=>s+k*B[l][j],z)));
const same=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
// a coefficient is I + a(2X + Y) + a^2 (2 X^2 + {X,Y} + K2),
// with exponent half coefficient X, kinetic first Y=-D, and K2=(D^2-bD)/2.
// Work with doubled quadratic coefficients; b=1/kappa can be any test integer.
for(let i=-5n;i<=5n;i++)for(let j=-7n;j<=7n;j++)for(let b=1n;b<=4n;b++){
  const X=[[i,j,1n],[j,2n,-1n],[1n,-1n,i-j]],D=[[2n,0n,0n],[0n,5n,0n],[0n,0n,9n]],Y=scale(D,-1n);
  const X2=mul(X,X,0n), D2=mul(D,D,0n), X_Y=add(mul(X,Y,0n),mul(Y,X,0n));
  const T1=add(scale(X,2n),Y), twiceT2=add(add(scale(X2,4n),scale(X_Y,2n)),add(D2,scale(D,-b)));
  const T1sq=mul(T1,T1,0n);
  need(same(add(twiceT2,scale(D,b)),T1sq),"leading counterterm");
  need(same(add(twiceT2,scale(T1sq,-1n)),scale(D,-b)),"bare leading defect");coeff++;
}
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
const diag=vs=>vs.map((v,i)=>vs.map((_,j)=>i===j?v:0));
const trn=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const prod=(A,B)=>mul(A,B,0);
function expm(A){
  let E=id(A.length),P=E;
  for(let k=1;k<=20;k++){P=scale(prod(P,A),1/k);E=add(E,P)}
  return E
}
function jac(A){
  A=A.map(r=>r.slice());const n=A.length,U=id(n);
  for(let z=0;z<80*n*n;z++){
    let i=0,j=1,m=0;
    for(let k=0;k<n;k++)for(let l=k+1;l<n;l++)if(Math.abs(A[k][l])>m){i=k;j=l;m=Math.abs(A[k][l])}
    if(m<4e-15) return [A.map((r,k)=>r[k]),U];
    const f=Math.atan2(2*A[i][j],A[j][j]-A[i][i])/2,c=Math.cos(f),s=Math.sin(f),u=A[i][i],v=A[j][j],w=A[i][j];
    A[i][i]=c*c*u+s*s*v-2*c*s*w; A[j][j]=s*s*u+c*c*v+2*c*s*w; A[i][j]=A[j][i]=0;
    for(let k=0;k<n;k++){
      if(k!==i&&k!==j){const x=A[k][i],y=A[k][j];A[k][i]=A[i][k]=c*x-s*y;A[k][j]=A[j][k]=s*x+c*y;}
      const x=U[k][i],y=U[k][j];U[k][i]=c*x-s*y;U[k][j]=s*x+c*y;
    }
  }
  throw Error("Jacobi did not converge")
}
function kernels(a,n,mesh=3600){
  let z=0,tu=0,fd=Array(n).fill(0),fdu=fd.slice();
  for(let k=0;k<mesh;k++){
    const y=12*(k+.5)/mesh, th=Math.sqrt(a)*y, u=2*Math.sin(th/2)**2;
    const w=Math.exp(-u/a)*Math.sin(th)**2/a; z+=w;tu+=w*u;
    for(let j=1;j<n;j++){
      let d=0;for(let m=-j;m<=j;m+=2)d-=2*Math.sin(m*th/2)**2/(j+1);
      fd[j]+=w*d;fdu[j]+=w*d*u;
    }
  }
  const r=fd.map(x=>1+x/z),rp=fdu.map((x,j)=>(x/z-fd[j]*tu/z**2)/a**2);
  return [r,rp];
}
for(const a of [1/128,1/256,1/512,1/1024]){
  const [r,d]=kernels(a,9);
  for(let n=1;n<9;n++){
    const c=n*(n+2),D=c/2,A=D*D/2-D/2;
    need(Math.abs(r[n]-(1-a*D+a*a*A)) < 2*a**3*c**3,"bounded-label kernel quadratic");
    need(Math.abs(d[n]-(-D+2*a*A)) < 3*a*a*c**3,"bounded-label differentiated quadratic");numeric+=2;
  }
}
function square(n,N,gamma,mesh){
  const a=1/N,[r,rp]=kernels(a,n,mesh);
  const K=diag(r.map(x=>x**4)),Kp=diag(rp.map((x,j)=>4*x*r[j]**3));
  const V=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Math.abs(i-j)===1?.5:0));
  const M=expm(scale(V,a*gamma/2)),T=prod(prod(M,K),M),D=prod(prod(M,Kp),M);
  const S=scale(add(prod(V,T),prod(T,V)),gamma/2);
  const [ls,U]=jac(T);need(ls.every(x=>x>0),"fixture positive transfer");
  const z=ls.reduce((v,x)=>v+x**N,0);
  function norm(P){
    const x=prod(prod(trn(U),P),U);let s=0;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(ls[j]<ls[i])s+=ls[i]**(N-2)*x[i][j]**2/z;
    return s;
  }
  return [norm(add(D,S)), norm(add(scale(D,1-a/2),S))];
}
const out=[];
for(const n of [10,14]){
  const data=[192,384,768,1536].map(N=>square(n,N,1.25,3600));
  for(let i=1;i<data.length;i++){
    const b=data[i-1][0]/data[i][0],c=data[i-1][1]/data[i][1];
    need(b>3.4&&b<4.6,"bare mass ratio");need(c>12&&c<20,"corrected mass ratio");ratioChecks+=2;
  }
  out.push(data);
}
for(let i=0;i<out[0].length;i++)for(let j=0;j<2;j++){
  need(Math.abs(out[0][i][j]/out[1][i][j]-1)<1e-5,"cutoff fixture agreement");ratioChecks++;
}
for(const N of [192,1536]){
  const x=square(14,N,1.25,3600),y=square(14,N,1.25,7200);
  need(x.every((b,i)=>Math.abs(b/y[i]-1)<2e-6),"quadrature refinement");ratioChecks+=2;
}
for(let h=1n;h<=12n;h++)for(let x=1n;x<=16n;x++)for(let y=1n;y<=x;y++){
  let s=0n;for(let j=0n;j<h;j++)s+=x**j*y**(h-1n-j);
  need(s>=h*y**(h-1n)&&s<=h*x**(h-1n),"bounded physical mark average");exact++;
}
for(const N of [48,96,192]){
  need(square(10,N,0,3600).every(x=>x===0),"pure kinetic exact commuting control");ratioChecks++;
}
console.log(JSON.stringify({exact,coeff,numeric,ratioChecks,onePlaquetteForwardMass:out[1]}));
