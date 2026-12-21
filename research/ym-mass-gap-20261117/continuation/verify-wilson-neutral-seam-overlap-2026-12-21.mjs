// Exact finite determinant identities and independent refinement checks.
let checks=0;
const ck=(a,m)=>{if(!a)throw Error(m);checks++};
function det(A){A=A.map(r=>r.slice());let q=1n,sgn=1n,n=A.length;for(let k=0;k<n-1;k++){if(A[k][k]===0n){let j=A.findIndex((r,i)=>i>k&&r[k]!==0n);if(j<0)return 0n;[A[k],A[j]]=[A[j],A[k]];sgn=-sgn;}let c=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){const x=A[i][j]*c-A[i][k]*A[k][j];ck(x%q===0n,"Bareiss division");A[i][j]=x/q;}for(let i=k+1;i<n;i++)A[i][k]=0n;q=c;}return sgn*A[n-1][n-1]}
function path(m,d){let a=1n,b=d;for(let i=2;i<=m;i++)[a,b]=[b,d*b-a];return m?b:a}
for(let N=4;N<=16;N++)for(let ell=2;ell<=N-2;ell++)for(let d=3n;d<=8n;d++){
 let u=2n,v=d;for(let i=2;i<=N;i++)[u,v]=[v,d*v-u];
 let P=path(ell,d),R=path(N-ell,d),gl=path(ell-1,d),gr=path(N-ell-1,d);
 let M=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?d:(Math.abs(i-j)===1||Math.abs(i-j)===N-1)?-1n:0n));
 ck(det(M)===v-2n,"cycle determinant");
 ck((v-2n)*P*R===(P*R-(gl+1n)*(gr+1n))*(P*R-(gl-1n)*(gr-1n)),"two severed seam factors");
 for(let c=0n;c<=3n;c++){
  let B=M.map(r=>r.map(x=>3n*x));for(const [i,j] of [[ell-1,ell],[0,N-1]])B[i][j]=B[j][i]=-c;
  let dwn=9n*P*R;
  ck(det(B)*81n*P*R===3n**BigInt(N)*(dwn-c*c*(gl+1n)*(gr+1n))*(dwn-c*c*(gl-1n)*(gr-1n)),"scaled-seam exact det");
 }
}
const close=(a,b,e)=>Math.abs(a/b-1)<e;
for(const k of [0.25,1,2,4])for(const T of [1,2,4])for(const f of [0.125,0.25,0.5,0.75,0.875]){
 let a=1/65536,m=Math.round(f*T/a),n=Math.round((1-f)*T/a),w=2*Math.asinh(Math.sin(k*a/2));
 let E=s=>[Math.sinh(s*w)/Math.sinh((s+1)*w),Math.sinh(w)/Math.sinh((s+1)*w)];
 let [g,h]=E(m),[q,r]=E(n),L=[(g+h)*(q+r),(g-h)*(q-r)];
 let d=s=>(Math.cosh(f*T*k)-s)/Math.sinh(f*T*k)+(Math.cosh((1-f)*T*k)-s)/Math.sinh((1-f)*T*k);
 let D=[k*d(1),k*d(-1)];
 ck(close((1-L[0])/a,D[0],0.001),"symmetric deficiency");ck(close((1-L[1])/a,D[1],0.001),"antisymmetric deficiency");
 ck(close(Math.sqrt((1-L[0])*(1-L[1]))/a,Math.sqrt(D[0]*D[1]),0.001),"raw swap asymptotic");
 const affinity=c=>L.reduce((p,x)=>p*(1-x)/(1-c*c*x),1);
 ck(close(affinity(Math.cos(Math.sqrt(a)/2)),D.reduce((p,x)=>p*x/(x+1/4),1),0.001),"critical rotation");
 ck(close(affinity(Math.cos(0.3))/a**2,D[0]*D[1]/Math.sin(0.3)**4,0.005),"fixed rotation");
}
console.log(JSON.stringify({checks,method:"integer Bareiss vs recurrence and seam endpoint cofactor formulas; refinement limits"}));
