let checks=0;
const F=(a,b=1n)=>{if(b<0n){a=-a;b=-b};let x=a<0n?-a:a,y=b;while(y){let r=x%y;x=y;y=r}return[a/x,b/x]};
const Z=F(0n),I=F(1n),T=F(2n),A=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),S=(a,b)=>A(a,[-b[0],b[1]]),M=(a,b)=>F(a[0]*b[0],a[1]*b[1]),D=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
function ok(x){checks++;if(!x)throw Error("fixture")}
const eq=(a,b)=>ok(!S(a,b)[0]);
for(let L=4;L<=13;L++)for(let cp=1;cp<=8;cp++){
 const d=F(BigInt(cp),31n),p=Array.from({length:L},(_,j)=>F(BigInt(1+(cp*j+7*j*j+3)%8),8n));
 const u=[I],v=Array(L+1);v[L]=I;
 let F0=D(d,T),H0=F0;
 for(let j=0;j<L;j++){u.push(A(u[j],D(F0,p[j])));F0=A(F0,M(d,u[j+1]))}
 for(let j=L-1;j>=0;j--){v[j]=A(v[j+1],D(H0,p[j]));H0=A(H0,M(d,v[j]))}
 const W=j=>M(p[j],S(M(u[j+1],v[j]),M(u[j],v[j+1])));
 const W0=W(0);ok(W0[0]>0n);
 for(let j=0;j<L;j++)eq(W(j),W0);
 const G=(i,j)=>D(M(u[Math.min(i,j)],v[Math.max(i,j)]),W0);
 for(let i=0;i<=L;i++)for(let j=0;j<=L;j++){
  const x=i===0?Z:p[i-1],y=i===L?Z:p[i];
  const diag=A(A(x,y),i===0||i===L?D(d,T):d);
  eq(S(S(M(diag,G(i,j)),i===0?Z:M(x,G(i-1,j))),i===L?Z:M(y,G(i+1,j))),i===j?I:Z);
 }
 for(let e=1;e<L-1;e++)for(let a=0;a<=e;a++)for(let b=e+1;b<=L;b++){
  const left=S(G(a,e+1),G(a,e)),right=S(G(b,e+1),G(b,e));
  ok(left[0]<0n&&right[0]>0n);
 }
}
console.log(checks+" exact rational identities and signs");
