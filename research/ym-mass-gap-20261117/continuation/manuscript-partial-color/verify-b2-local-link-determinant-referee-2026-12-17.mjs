const F=[1n];for(let i=1;i<=120;i++)F.push(F[i-1]*BigInt(i));
const C=(m,k)=>k<0||k>m?0n:F[m]/(F[k]*F[m-k]);
const test=(b)=>{if(!b)throw Error("exact check failed")};
function det(A){let d=1n,s=1n;for(let k=0;k<A.length-1;k++){const t=A.findIndex((r,i)=>i>=k&&r[k]);if(t<0)return 0n;if(t!==k){[A[k],A[t]]=[A[t],A[k]];s=-s}for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){const x=A[i][j]*A[k][k]-A[i][k]*A[k][j];test(x%d===0n);A[i][j]=x/d;}d=A[k][k];}return s*A.at(-1).at(-1);}
let minors=0, units=0, witnesses=0, rectangles=0;
for(let m=0;m<=34;m++)for(let t=0;t<=m;t++)for(let h=1;h<=12;h++){
 let z=1n,w=1n;for(let j=0;j<h;j++){z*=F[m+j]*F[j];w*=F[t+j]*F[m-t+j];}
 test(z===w*det(Array.from({length:h},(_,i)=>Array.from({length:h},(_,j)=>C(m,t+i-j)))));minors++;
}
const prime=p=>p>=2&&!Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).some(d=>p%d===0);
for(let n=8;n<=100;n++){
 const q=Math.floor(n/8),s=q+1,m=n-q;
 for(let h=1;h<=q+1;h++){
  const A=Array.from({length:h},(_,i)=>Array.from({length:h},(_,j)=>C(m,s+i-j)));
  const D=det(A);
  for(let p=n+1;p<=n+11;p++)if(prime(p)){test(D%BigInt(p)!==0n);units++;}
 }
 for(let p=m;p<=n;p++)if(prime(p)){
  for(let i=0;i<=p;i++){
   if(C(p,i)%BigInt(p)===0n)continue;
   // each surviving pure p power times X_0^(n-p) Y_0^(n-p) is killed by d_X0^s mod p
   let v=1n;for(let z=0;z<s;z++)v*=BigInt(p-i+n-p-z);
   test(v%BigInt(p)===0n);
  }
  witnesses++;
 }
}
for(let m=0;m<=9;m++)for(let I=0;I<=5;I++)for(let J=I;J<=7;J++)for(let L=0;L<=10;L++)for(let U=L;U<=12;U++){
 const h=Math.max(0,Math.min(U-L+1,J-I+1,J+m-L+1,U-I+1));
 if(h>0){
  const a=Math.max(L,I),b=Math.min(U-h+1,J-h+1+m);
  test(a<=b);const t=a-Math.min(a,J-h+1);test(t>=0&&t<=m);
  test(det(Array.from({length:h},(_,i)=>Array.from({length:h},(_,j)=>C(m,t+i-j))))>0n);
 }
 rectangles++;
}
console.log(JSON.stringify({minors,units,witnesses,rectangles}));
