// Exact finite-field validation of the two-variable Koszul normal slices.
// No ranks in this check substitute for the characteristic-zero proof.
const P=65521;
const mod=x=>((x%P)+P)%P;
function pow(f,k){let r=1; for(;k;k>>=1,f=mod(f*f)) if(k&1)r=mod(r*f);return r;}
function rank(A){A=A.map(r=>r.slice());if(!A.length)return 0;let k=0;for(let j=0;j<A[0].length&&k<A.length;j++){let i=k;while(i<A.length&&A[i][j]===0)i++;if(i===A.length)continue;[A[k],A[i]]=[A[i],A[k]];const inv=pow(A[k][j],P-2);for(let l=k+1;l<A.length;l++){const c=mod(A[l][j]*inv);if(c)for(let h=j;h<A[k].length;h++)A[l][h]=mod(A[l][h]-c*A[k][h]);}k++;}return k;}
const b=[[1]];
for(let i=1;i<=128;i++)b.push(Array.from({length:i+1},(_,j)=>mod((b[i-1][j-1]??0)+(b[i-1][j]??0))));
const basis=(m,d)=>Array.from({length:m},(_,i)=>i).filter(i=>0<=d-i&&d-i<m);
let checks=0;function eq(x,y){if(x!==y)throw Error(x+" != "+y);checks++;}
for(let m=1;m<=64;m++){
 let kernel=0,coker=0;
 for(let d=0;d<=3*m-2;d++){
  const S=basis(m,d-m),T=basis(m,d);
  const A=T.map(i=>S.map(j=>mod((b[m][i-j]??0)*(((m-i+j)&1)?-1:1))));
  const k=rank(A);eq(k,Math.min(S.length,T.length));
  coker+=T.length-k;kernel+=S.length-k;
 }
 eq(coker,Math.ceil(3*m*m/4));eq(kernel,coker);
}
// Independent four-carrier weight-count difference on the collision stratum.
// The capping condition is checked by direct bounded triple enumeration.
for(let n=8;n<=18;n++){
 const q=Math.floor(n/8);
 for(let d=0;d<=q;d++)for(let e=0;e<=q;e++)if(d!==e){
  const D=[n,n,n+2*d,n,n,n+2*e], half=3*n+d+e;
  for(let mask=0;mask<64;mask++){
   const wt=D.reduce((a,x,i)=>a+(((mask>>i)&1)?x:0),0);
   eq(wt===half,false);
  }
  for(let t=1;t<=8;t++){
   const c=[(n+2*d)*t,n*t,(n+2*e)*t],k=(d+e)*t;
   const count=z=>{if(z<0)return 0;let len=0;for(let a=0;a<=Math.min(z,c[0]);a++)for(let b=0;b<=Math.min(z-a,c[1]);b++)if(z-a-b<=c[2])len++;return len;};
   eq(count(k)-count(k-1),k+1);
  }
 }
}
console.log(checks+" exact assertions passed");
