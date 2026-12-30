// Exact SU(2) shared-line twirl and finite integer dimensions (10:00).
function ck(x){if(!x)throw Error("check")}
let checks=0; // doubled spins n,m and doubled total l; κ scaled to 1.
// eigen O= 2[Jtot(Jtot+1)-J1(J1+1)-J2(J2+1)] = ((L(L+2)-n(n+2)-m(m+2))/2)
for(let n=0;n<=64;n++)for(let m=0;m<=64;m++){
 let d=BigInt((n+1)*(m+1)),t1=BigInt(n*(n+2)),t2=BigInt(m*(m+2)),tot=0n,s1=0n,s2=0n,s3=0n;
 for(let L=Math.abs(n-m);L<=n+m;L+=2){let w=BigInt(L+1),v=BigInt(L*(L+2)-n*(n+2)-m*(m+2));tot+=w;s1+=w*v;s2+=w*v*v;s3+=w*v*v*v}
 ck(tot===d&&s1===0n); // squared eigen numerator 4*E[O²] =4/3 t1*t2 since T=t1/2
 ck(3n*s2===4n*d*t1*t2); // cubic 8*E[O³] =−16/3 t1t2
 ck(3n*s3===-16n*d*t1*t2);checks++;
}
// exact additive B capacity checks.
let cases=0,bc=0;let examples=[];
for(let q of [...Array.from({length:129},(_,i)=>128+i),512,1024,4096])for(let h=0;h<=7;h++){
 let n=8*q+h,r=q+1,m=n-q,E=n-3*r,N=n+r,Np=n+3*r,C=Math.floor(q/2)-3,m0=m-C,K=2*m0-N,Kp=2*m0-Np,uf=Math.floor(13*q/4),e=uf%2,Mf=Math.floor(q/4)-4,T=Math.floor(q/12)-2,Mm=Mf-T-4,H=Math.floor(Mm/2),a0=Math.floor(uf/2)+1,A=Math.floor(E/2),mp=n-Mm,Jauto=6*q+5-m%2;
 for(let a of [a0,a0+T])for(let l of [0,H])for(let j of [0,Mm])for(let J of [E-2*j,E+2*j]){let u=2*(a+l)+e,c=(N-J)/2,L=u-c,ML=m0-c,ar=Math.max(0,J-ML+1);ck(u<m0&&L>=0&&L<=J&&L<ML&&L>=2*ar&&J<=Jauto&&2*a+e>uf);bc++}
 let ts=q<=256?Array.from({length:H+1},(_,i)=>3*q+i):[3*q,3*q+H];
 for(let t of ts){let up=2*t+e,d=up-uf-r,omega=2*up-Np,kmin=d-2-2*T,kmax=3*r+Mf;let ks=q<=256?Array.from({length:kmax-kmin+1},(_,i)=>i+kmin):[kmin,kmin+1,d-1,d,d+1,d+Mf,3*r+Mm,3*r+Mm+1,kmax];
 for(let k of ks){if(k<kmin||k>kmax)continue;let nm=k>3*r+Mm?0:Math.max(0,Math.min(T+1,Math.floor((k-kmin)/2)+1)),nf=Math.max(0,Math.min(Mf+1,k-d+1)); // actual mixed m are d-2-2l, min kmin.
 let B=(Math.min(Kp-2,2*k+E)-Math.max(Math.abs(2*k-E),Math.abs(omega)))/2+1;ck(B>=nf+nm&&up<m0);bc++}
 for(let a of [a0,a0+T]){let s0=3*q-a,p=Math.floor(s0/2),z=s0-p,B=n+2*a-2*r-2*t-A,b=B+r+2*z;ck(A<=E-Mm&&p>=0&&z>=0&&p<=r&&z<=r&&B>=0&&B<=E&&b>=0&&b<=n);bc++}}
 cases++;if([128,256,1024,4096].includes(q)&&h===0)examples.push({q,Mf,T,Mm,H,fixed:(Mf+1)*(Mf+2)/2,addition:(T+1)*(H+1),total:(Mf+1)*(Mf+2)/2+(T+1)*(H+1)})
}
const result={spinMoments:checks,additiveCases:cases,additiveChecks:bc,examples};if(typeof text==="function")text(result);else console.log(JSON.stringify(result,null,2));
