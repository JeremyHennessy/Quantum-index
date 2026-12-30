
const p=1000003,mod=x=>((x%p)+p)%p;
function pw(x,n){let z=1;while(n){if(n%2)z=z*x%p;x=x*x%p;n=Math.floor(n/2)}return z}
let fact=[1],ifac=[];for(let i=1;i<=2000;i++)fact.push(fact[i-1]*i%p);for(let i=0;i<=2000;i++)ifac.push(pw(fact[i],p-2));
const bin=(n,k)=>k<0||k>n?0:fact[n]*ifac[k]%p*ifac[n-k]%p;
const fall=(n,k)=>k<0||n<k?0:fact[n]*ifac[n-k]%p;
function rank(A,n){let z=0;for(let c=0;c<n;c++){let i=z;while(i<A.length&&!A[i][c])i++;if(i===A.length)continue;[A[z],A[i]]=[A[i],A[z]];let row=A[z],iv=pw(row[c],p-2);for(let j=c;j<n;j++)row[j]=row[j]*iv%p;for(let k=z+1;k<A.length;k++){let rr=A[k],m=rr[c];if(!m)continue;rr[c]=0;for(let j=c+1;j<n;j++)rr[j]=(rr[j]+p*p-m*row[j])%p;}z++;}return z}
let checks=0,cases=0,ranks=0;function ck(x){if(!x)throw Error("bad "+checks);checks++}
for(let q=8;q<=8;q++)for(let h=0;h<8;h++){
 const n=8*q+h,r=q+1,E=n-3*r,N=n+r,m=n-q;
 for(let j=0;j<=q;j++)for(let J=Math.abs(E-2*j);J<=E+2*j;J+=2){
  const c=(N-J)/2,deg=(3*N-J)/2,b=deg-m+1,loc=Math.max(0,3*m-2*deg-2),M=m-c;let glob=Math.max(0,J+1-3*Math.max(0,J-M+1));
  ck(Number.isInteger(c)&&c>=0);ck(deg>=m);ck(loc===Math.max(0,J-6*q-5));ck(loc<=glob);
  if(loc)ck(b>=2*c); cases++;
 }
}
// Dual exact polynomial rank after directional derivatives for all relevant top-anchor J at representative q.
for(let q of [8,9,13,16,23,24,32,48])for(let h=0;h<8;h++){
 let n=8*q+h,r=q+1,E=n-3*r,N=n+r,m=n-q;
 for(let J=E-2*q;J<=E+2*q;J+=2){
  let c=(N-J)/2,P=(3*N-J)/2,b=P-m+1,L=J-6*q-6,dim=L+1;if(dim<=0)continue;
  let columns=[];
  for(let i=0;i<=L;i++){
   let row=new Float64Array(J+1);
   for(let k=0;k<=b+L-i;k++){
    // X^b Y^b (X+Y)^b X^i Y^(L-i), then ∂X^c∂Y^c.
    let x=b+i+k,y=P-x,coeff=bin(b+L-i,k)*fall(x,c)%p*fall(y,c)%p;x-=c;y-=c;
    for(let l=0;l<=c;l++){let out=x-l;if(out<0||out>J||y<c-l)continue;
     let z=coeff*bin(c,l)%p*fall(x,l)%p*fall(y,c-l)%p;row[out]=mod(row[out]+(l%2?-z:z));}
   }
   let min=row.findIndex(x=>x!==0);ck(min===b-2*c+i);columns.push(row)
  }
  ck(rank(columns,J+1)===dim);ranks++;
 }
}
console.log("PASS",checks,"assertions",cases,"CG blocks",ranks,"exact adjacent dual initial-root jet ranks")
