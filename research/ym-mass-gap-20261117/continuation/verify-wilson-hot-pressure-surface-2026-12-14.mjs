function verify(){
 let wall=0,det=0,mix=0;
 const ck=(v,s)=>{if(!v)throw Error(s)};
 const O=[[[1,0,0],[0,1,0],[0,0,1]],[[1,0,0],[0,0,-1],[0,1,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[1,0,0],[0,-1,0],[0,0,-1]],[[0,1,0],[0,0,1],[1,0,0]]];
 function geometry(L,l){
  const xyz=v=>[v%L,Math.floor(v/L)%L,Math.floor(v/L**2)],id=([x,y,z])=>x+L*y+L*L*z;
  const step=(v,i,b)=>{const u=xyz(v),size=b?l:L,base=Math.floor(u[i]/size)*size;u[i]=base+(u[i]-base+1)%size;return id(u);};
  const N=L**3,S=new Set();let E=0,P=0;
  for(let v=0;v<N;v++)for(let i=0;i<3;i++){const a=step(v,i,0),b=step(v,i,1);if(a!==b){S.add(v);S.add(a);S.add(b);E++;}for(let j=i+1;j<3;j++)if(a!==b||step(v,j,0)!==step(v,j,1))P++;}
  ck(E*l===3*N&&P*l*l===3*N*(2*l-1)&&S.size*l<=6*N,`wall ledger ${L}/${l} ${E}/${P}`);
  return {N,S,step};
 }
 for(const [L,l] of [[4,2],[8,4],[12,4],[16,8],[24,8],[24,12]]){geometry(L,l);wall++;}
 const {N,S,step}=geometry(4,2),n=3*N;
 function matrix(seed,b){
  let r=seed;const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?6:0));
  for(let v=0;v<N;v++)for(let k=0;k<3;k++){
   r=(Math.imul(1664525,r)+1013904223)>>>0;const o=O[(r>>>12)%O.length],w=step(v,k,b);
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){A[3*v+i][3*w+j]-=o[i][j];A[3*w+j][3*v+i]-=o[i][j];}
  }return A;
 }
 function chol(A){
  const L=Array.from({length:n},()=>Array(n).fill(0));let ld=0;
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
   let s=A[i][j];for(let k=0;k<j;k++)s-=L[i][k]*L[j][k];
   if(i===j){ck(s>1e-9,"generic positive");L[i][j]=Math.sqrt(s);ld+=Math.log(s);}else L[i][j]=s/L[j][j];
  }return {L,ld};
 }
 for(const seed of [631,901,1439]){
  const A=matrix(seed,0),B=matrix(seed,1),AB=chol(A),BA=chol(B);
  for(const [X,Y,C,D] of [[A,B,AB,BA],[B,A,BA,AB]]){
   let jet=0,tr=0;
   for(let j=0;j<n;j++){
    if(!S.has(Math.floor(j/3))){ck(X[j].every((v,k)=>v===Y[j][k]),"support of rewire");continue;}
    const w=Array(n).fill(0),g=Array(n).fill(0);
    for(let i=0;i<n;i++){let a=+(i===j);for(let k=0;k<i;k++)a-=C.L[i][k]*w[k];w[i]=a/C.L[i][i];}
    for(let i=n-1;i>=0;i--){let a=w[i];for(let k=i+1;k<n;k++)a-=C.L[k][i]*g[k];g[i]=a/C.L[i][i];}
    for(let i=0;i<n;i++)jet+=g[i]*(Y[j][i]-X[j][i]);tr+=g[j];
   }
   ck(D.ld-C.ld<=jet+1e-10&&jet<=24*tr+1e-10,"two endpoint tangents");det++;
  }
 }
 for(const L of [8,12,16,24,32,48])for(const t of [-.2,-.02,0,.01,.21]){
  const N=L**3,delta=L**-.5,A=N*t*t/2,B=N*delta*t,x=Math.max(A,Math.abs(B));
  const p=(x+Math.log(.5*Math.exp(A-x)+.25*Math.exp(B-x)+.25*Math.exp(-B-x)))/N;
  ck(p>=t*t/2-Math.log(2)/N-1e-12&&p<=t*t/2+1/(2*L)+1e-12,"surface-rate pressure comparator");
  ck(N*(.5/N+.5*delta*delta) >= L*L/2,"divergent regular peak");mix++;
 }return {wall,det,mix};
}
console.log(verify());
