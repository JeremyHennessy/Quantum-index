const p=10007;let tests=0;function ck(x){tests++;if(!x)throw Error("assert "+tests)};function params(q,h){let n=8*q+h,r=q+1,E=n-3*r,N=n+r,Np=n+3*r,C=Math.floor(q/2)-3,m0=n-q-C,K=2*m0-Np,M=Math.floor(q/10)-4,U=Math.floor(q/24)-2,u0=Math.ceil(13*q/8),umax=u0+U,W=r+U,V=U+Math.floor(M/2),t0=3*q,vmax=umax+r,mp=n-M;return {q,h,n,r,E,N,Np,C,m0,K,M,U,u0,umax,W,V,t0,vmax,mp}} 
let cases=0;
for(const q of [...Array.from({length:129},(_,i)=>128+i),512,1024,4096])for(let h=0;h<8;h++){cases++;const {n,r,E,N,Np,C,m0,K,M,U,u0,umax,W,V,t0,vmax,mp}=params(q,h);for(let u of [u0,umax])for(let anch of [0,M])for(let J of [E-2*anch,E+2*anch]){let c=(N-J)/2,L=2*u-c,ml=m0-c,a=Math.max(0,J-ml+1);ck(Number.isInteger(c)&&0<=L&&L<=J&&L<ml&&L>=2*a);for(let j of [0,2*M])ck(Math.abs(2*u-N/2-M+j)<=E/2);}
for(let t of q<=256?Array.from({length:V+1},(_,i)=>t0+i):[t0,t0+V]){let dm=2*(t-umax)-r-M,dx=2*(t-u0)-r+M;ck(2*t<m0);for(let k of q<=256?Array.from({length:3*r+M-dm+1},(_,i)=>dm+i):[dm,dx,3*r+M,Math.floor(E/2),Math.ceil(E/2)].filter(k=>k>=dm&&k<=3*r+M)){let B=(Math.min(E+2*k,K-2)-Math.max(Math.abs(2*k-E),Math.abs(4*t-Np)))/2+1;ck(Number.isInteger(B)&&B>=Math.min(k,dx)-dm+1);}
for(let L of [2*u0,2*umax+2*M]){let S=mp+L-2*r-2*t;ck(S>0&&S<E&&S+1>=M+2*W+1);for(let A of [0,S]){let b=S-A+r+2*(t-vmax);ck(b>=0&&b+2*W<=n);}}
}
for(let ell of [1,2*U+M+1]){let k=Math.floor((ell-1)/2);ck(k<=V&&t0-vmax+k>=0&&t0-vmax+k<=r);}
}
function mod(a){a%=p;return a<0?a+p:a};function mul(a,b){return mod(a*b)};function pow(a,b){let y=1;while(b){if(b&1)y=mul(y,a);a=mul(a,a);b>>=1}return y};function fall(a,k){let z=1;for(let j=0;j<k;j++)z=mul(z,mod(a-j));return z};function rise(a,k){let z=1;for(let j=0;j<k;j++)z=mul(z,mod(a+j));return z};function bin(n,k){if(k<0||k>n)return 0;return mul(fall(n,k),pow(fall(k,k),p-2))}
function rank(rows,cols){let rr=0;for(let j=0;j<cols;j++){let i=rr;while(i<rows.length&&!rows[i][j])i++;if(i===rows.length)continue;[rows[rr],rows[i]]=[rows[i],rows[rr]];let z=pow(rows[rr][j],p-2);for(let l=j;l<cols;l++)rows[rr][l]=mul(rows[rr][l],z);for(let i=rr+1;i<rows.length;i++){let f=rows[i][j];if(f)for(let l=j;l<cols;l++)rows[i][l]=mod(rows[i][l]-f*rows[rr][l]);}rr++;if(rr===rows.length)break;}return rr}
let total=0,blocks=0;for(let h of [0,7]){const {n,r,M,U,u0,umax,W,V,t0,vmax,mp}=params(128,h);let tot=0;
for(let L=2*u0;L<=2*umax+2*M;L++){let cols=[];for(let u=u0;u<=umax;u++)for(let i=0;i<=M;i++){let j=L-2*u-i;if(j>=0&&j<=M)cols.push({u,i,F:i+j})}if(!cols.length)continue;
let rows=[];for(let ell=1;ell<=2*U+M+1;ell++){let K=Math.floor((ell-1)/2);let R=[];for(let k=0;k<=K;k++)R.push(mul(rise(1-ell,2*k),rise(n+ell-2*W+1,2*W-2*k)));for(let t=t0;t<=t0+K;t++){rows.push(cols.map(({u,i,F})=>{let value=0;for(let k=0;k<=K;k++){let v=vmax-k,a=mp+F+ell-2*k;value=mod(value+mul(mul(mul(bin(r,t-v),bin(r,v-u)),R[k]),mul(fall(a,i),fall(n-a,M-i))))}return value;}));}}
ck(rank(rows,cols.length)===cols.length);tot+=cols.length;blocks++;}
ck(tot===(U+1)*(M+1)**2);total+=tot;}
console.log("B actual quotient capacity, source/row and Toeplitz inequalities:",cases,"q,h cases;",tests,"assertions; evaluated polynomial blocks",blocks,"verified full modular columns",total,"PASS");
