// Exact finite-volume check for the sign failure of spatial reflection positivity.
// Node with BigInt, no external dependencies.
let checks=0;
const check=(q,m)=>{++checks;if(!q)throw Error(m)};
const S=[1,2,3,4,6], C=[3,-6,1,3,-1];
const D=(n,j)=>C.reduce((u,c,k)=>u+c*Math.max(0,S[k]*n-Math.abs(j)),0);
for(let n=2;n<=100;n++){
 const N=7*n, w=Array(N).fill(0);
 for(let i=1-6*n;i<6*n;i++)w[(i+N)%N]+=D(n,i);
 check(w[0]===0,"equal-time contact");check(w.reduce((x,y)=>x+y,0)===0,"plateau");
 for(let m=1;m<N;m++){
  const theta=2*Math.PI*m/N, sum=w.reduce((a,x,j)=>a+x*Math.cos(j*theta),0);
  const f=C.reduce((r,c,j)=>r+c*(1-Math.cos(theta*n*S[j])),0)/(1-Math.cos(theta));
  check(Math.abs(sum-f)<1e-6,"literal lag Fourier check");
  if(m%7===0)check(Math.abs(f)<1e-6,"zero class");
  else check((f<0)===(m%7===2||m%7===5),"negative class");
 }
}
const n=2,N=14,L=120,mass2=1;
const arr=()=>Array(N).fill(0n), one=arr();one[0]=1n;
const a=arr();a[0]=BigInt(4+mass2);a[1]=-1n;a[N-1]=-1n;
const con=(a,b)=>{const z=arr();for(let i=0;i<N;i++)for(let j=0;j<N;j++)z[(i+j)%N]+=a[i]*b[j];return z};
const U=[arr(),one]; // U[k] is U_(k-1)(a/2); in particular U[0]=0.
for(let i=2;i<=L+1;i++){
 const b=con(a,U[i-1]);U.push(b.map((x,j)=>x-U[i-2][j]));
}
const H=U[L+1].map((v,i)=>v-U[L-1][i]-2n*one[i]);
const w=arr();
for(let j=1-6*n;j<6*n;j++)w[(j+N)%N]+=BigInt(D(n,j));
const M=Array.from({length:N},(_,i)=>[...Array.from({length:N},(_,j)=>H[(i-j+N)%N]),w[i],one[i]]);
let prev=1n;
for(let k=0;k<N-1;k++){
 const p=M[k][k];check(p>0n,"positive principal pivot");
 for(let i=k+1;i<N;i++){
  for(let j=k+1;j<N+2;j++){
    const z=p*M[i][j]-M[i][k]*M[k][j];
    check(z%prev===0n,"Bareiss exact division");M[i][j]=z/prev;
  }
  M[i][k]=0n;
 }
 prev=p;
}
const det=M[N-1][N-1];check(det>0n,"positive determinant");
const sol=j=>{
 const v=arr();for(let i=N-1;i>=0;i--){
  let z=M[i][j]*det;for(let k=i+1;k<N;k++)z-=M[i][k]*v[k];
  check(z%M[i][i]===0n,"integer adjugate");v[i]=z/M[i][i];
 }return v;
};
const vs=[sol(N),sol(N+1)];
for(let i=0;i<2;i++)check(con(H,vs[i]).every((v,j)=>v===(i?one:w)[j]*det),"exact circulant solution");
const num=(r,v)=>con(v,U[L-r].map((x,i)=>x+U[r][i]))[0];
check(num(0,vs[0])>0n,"time-band quadratic form remains positive at zero spatial lag");
// Isolate m=2 with nearby rational roots for the five other active screening modes.
const den=10000000000n, roots=[1,3,4,5,6].map(k=>{
 const b=4+mass2-2*Math.cos(2*Math.PI*k/N), l=2/(b+Math.sqrt(b*b-4));
 return BigInt(Math.round(Number(den)*l));
});
let pol=[1n];for(const r of roots){
 const z=Array(pol.length+1).fill(0n);
 for(let k=0;k<pol.length;k++){z[k]-=r*pol[k];z[k+1]+=den*pol[k];}pol=z;
}
const reflection=v=>pol.reduce((s,c,i)=>s+pol.reduce((r,d,j)=>r+c*d*num(2+i+j,v),0n),0n);
check(reflection(vs[0])<0n,"exact filtered spatial reflection violation");
check(reflection(vs[1])>0n,"ordinary positive comparator passes same reflection");
const result={checks,temporal:N,spatial:L,roots:roots.map(String),reflectedFilteredSign:-1,reflectedUnfilteredSign:1};
if(JSON.stringify(result)!=="{\"checks\":71734,\"temporal\":14,\"spatial\":120,\"roots\":[\"3512729178\",\"2312848191\",\"1903044669\",\"1644040406\",\"1503398149\"],\"reflectedFilteredSign\":-1,\"reflectedUnfilteredSign\":1}")throw Error("verification output changed");
console.log(JSON.stringify(result));
