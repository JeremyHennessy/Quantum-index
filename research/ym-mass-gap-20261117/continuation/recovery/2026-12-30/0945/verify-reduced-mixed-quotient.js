// 09:45 actual reduced mixed-u quotient capacity and exact fixed Y slice determinant checks.
function ck(x,m){if(!x)throw Error(m||"check")}
let cases=0,checks=0;let bounds=[];
for(let q of [...Array.from({length:129},(_,i)=>128+i),512,1024,4096])for(let h=0;h<=7;h++){
 let n=8*q+h,r=q+1,m=n-q,E=n-3*r,N=n+r,Np=n+3*r,C=Math.floor(q/2)-3,m0=m-C,K=2*m0-N,Kp=2*m0-Np,M=Math.floor(q/4)-4,T=Math.floor(q/20),a0=Math.ceil(13*q/8),L=Math.floor(M/2),Jauto=6*q+5-m%2,A=Math.floor(E/2),mp=n-M;
 for(let a of [a0,a0+T])for(let l of [0,L])for(let j of [0,M])for(let J of [E-2*j,E+2*j]){
  let u=2*(a+l),c=(N-J)/2,slot=u-c,ML=m0-c,ar=Math.max(0,J-ML+1);ck(u<m0&&Number.isInteger(slot)&&slot>=0&&slot<=J&&slot<ML&&slot>=2*ar&&J<=Jauto);ck(Math.abs(4*a-N)<=E&&A<=E-M);checks+=2;
 }
 let kmin=2*(3*q-(a0+T))-r,kmax=M+3*r;
 for(let k of [kmin,kmax])for(let t of [3*q,3*q+L]){let up=2*t,omega=2*up-Np,lo=Math.max(Math.abs(2*k-E),Math.abs(omega)),hi=Math.min(Kp-2,2*k+E),Bl=(hi-lo)/2+1;ck(Bl>=2*T+1&&up<m0);for(let J of [lo,hi]){let c=(Np-J)/2,slot=up-c,ML=m0-c,ar=Math.max(0,J-ML+1);ck(ar===0&&slot>=0&&slot<=J&&slot<ML);checks++}}
 for(let a of [a0,a0+T])for(let t of [3*q,3*q+L]){let s=3*q-a,p=Math.floor(s/2),z=s-p,B=n+2*a-2*r-2*t-A,b=B+r+2*z;ck(p>=0&&p<=r&&z>=0&&z<=r&&B>=0&&B<=E&&b>=0&&b<=n);checks++}
 cases++;if([128,256,1024,4096].includes(q)&&h===0)bounds.push({q,M,T,a0,L,dimension:(T+1)*(L+1),kmin,kmax})
}
const P=10007;function mod(x){return ((x%P)+P)%P}function pow(x,n){let v=1;for(;n;n>>=1,x=mod(x*x))if(n&1)v=mod(v*x);return v}
const f=[1];for(let i=1;i<=1200;i++)f.push(mod(f[i-1]*i));const inv=f.map(x=>pow(x,P-2));const ch=(n,k)=>k<0||k>n?0:mod(mod(f[n]*inv[k])*inv[n-k]);
function det(A){let d=1;for(let i=0;i<A.length;i++){let j=i;while(j<A.length&&!A[j][i])j++;if(j===A.length)return 0;if(i!==j){[A[i],A[j]]=[A[j],A[i]];d=-d}let a=A[i][i];d=mod(d*a);let iv=pow(a,P-2);for(let k=i+1;k<A.length;k++){let c=mod(A[k][i]*iv);for(let z=i;z<A.length;z++)A[k][z]=mod(A[k][z]-c*A[i][z])}}return d}
let dets=[];for(let a of [208,214]){let q=128,n=8*q,r=q+1,E=n-3*r,M=Math.floor(q/4)-4,mp=n-M,A=Math.floor(E/2),L=Math.floor(M/2),Λ=M+2*a;let mat=[];for(let t=3*q;t<=3*q+L;t++){let row=[];for(let u=a;u<=a+L;u++){let s=t-u,B=mp+Λ-2*r-2*t-A,z=0;for(let p=Math.max(0,s-r);p<=Math.min(r,s);p++){let aa=A+r+2*p,b=B+r+2*(s-p);if(aa<0||aa>n||b<0||b>n)continue;let w=mod(ch(r,p)*ch(r,s-p));for(let x of [f[aa],f[n-aa],f[b],f[n-b],ch(mp,aa)])w=mod(w*x);z=mod(z+w)}row.push(z)}mat.push(row)}dets.push(det(mat))}
ck(dets[0]===8085&&dets[1]===2066);const result={cases,checks,bounds,dets};if(typeof text==="function")text(result);else console.log(JSON.stringify(result,null,2));