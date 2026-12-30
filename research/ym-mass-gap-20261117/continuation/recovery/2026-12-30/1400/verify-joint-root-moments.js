
const p=1000003,mod=x=>((x%p)+p)%p;function power(x,n){let z=1;while(n){if(n%2)z=z*x%p;x=x*x%p;n=Math.floor(n/2)}return z}
let fac=[1],inv=[];for(let i=1;i<=4000;i++)fac.push(fac[i-1]*i%p);for(let i=0;i<=4000;i++)inv.push(power(fac[i],p-2));const beta=(a,b)=>fac[a]*fac[b]%p*inv[a+b+1]%p;
function rank(A,n){A=A.map(a=>a.slice());let z=0;for(let c=0;c<n&&z<A.length;c++){let k=z;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[k],A[z]]=[A[z],A[k]];let a=A[z],iv=power(a[c],p-2);for(let j=c;j<n;j++)a[j]=a[j]*iv%p;for(let i=z+1;i<A.length;i++){let r=A[i],m=r[c];if(!m)continue;r[c]=0;for(let j=c+1;j<n;j++)r[j]=(r[j]+p*p-m*a[j])%p}z++;}return z}
let tests=0,cases=0,triples=0;function ck(x){if(!x)throw Error("bad "+tests);tests++}
for(let q of [8,13,24,32])for(let h of [0,3,7]){
 const n=8*q+h,r=q+1,E=n-3*r,N=n+r,m=n-q;
 for(let J of [E-2*q,E-q+(q%2),E-2,E,E+2,E+q-(q%2),E+2*q]){
  const c=(N-J)/2,M=m-c,L=Math.max(0,J-M+1),U=Math.min(J,M-1,2*M-2-J),Q=U-L+1,D=Q-1,ell=Math.min(2*r,c);
  const K=Math.max(0,U-Math.max(L,2*M-1-J-ell)+1),weight=Math.abs(J-E)/2;
  let sets=[[],[],[]];for(let j=0;j<K;j++){let r0=[],r1=[],r2=[];for(let i=0;i<=D;i++){let sg=i%2?-1:1;
    r0.push(beta(weight+j+i,weight+D-i));
    r1.push(mod(sg*beta(weight+j+i,weight)));
    r2.push(mod(sg*beta(weight+j+D-i,weight)));
  }sets[0].push(r0);sets[1].push(r1);sets[2].push(r2)}
  for(let i=0;i<3;i++)ck(rank(sets[i],Q)===K);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)ck(rank([...sets[i],...sets[j]],Q)===Math.min(Q,2*K));
  ck(rank(sets.flat(),Q)===Math.min(Q,3*K));cases++;if(3*K>Q)triples++;
 }
}
console.log("PASS",tests,"exact interval moment rank checks",cases,"actual J cases",triples,"triple-saturated cases")
