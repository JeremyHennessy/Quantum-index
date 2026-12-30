// 09:30 finite structural/numerical diagnostic for exact capacity and horizontal curl; no numerical gap proof.
function ck(x,m){if(!x)throw Error(m||"check")}
let capacity=0,source=0,target=0;let bounds=[];
for(let q of [32,33,34,35,40,64,128,256,512,1024,4096])for(let h=0;h<=7;h++){
 let n=8*q+h,r=q+1,m=n-q,E=n-3*r,N=n+r,Np=n+3*r,C=Math.floor(q/2)-3,m0=m-C,K=2*m0-N,Kp=2*m0-Np,M=Math.floor(q/4)-4,u=Math.floor(13*q/4),up=6*q+u%2,d=up-u-r,s=(up-u)/2,Jauto=6*q+5-m%2;
 ck(Number.isInteger(s)&&s>=0&&s<=2*r-3&&u<m0&&up<m0&&M>=0);capacity++;
 // Check extreme j,J ranges; inequalities monotone; full sample for q≤256, else extremes.
 let js=q<=256?Array.from({length:M+1},(_,j)=>j):[0,1,M-1,M];for(let j of js){
 ck(Math.abs(2*u-N)<=E-2*j);for(let J of [E-2*j,E+2*j]){let c=(N-J)/2,L=u-c,ML=m0-c,a=Math.max(0,J-ML+1);ck(J<=Jauto&&Number.isInteger(c)&&L>=0&&L<=J&&L<ML&&L>=2*a);source++}}
 let ks=q<=256?Array.from({length:M+3*r-d+1},(_,i)=>i+d):[d,d+1,M+3*r-1,M+3*r];
 for(let k of ks){let omega=2*up-Np,L0=Math.max(Math.abs(2*k-E),Math.abs(omega)),hi=Math.min(Kp-2,2*k+E),B=(hi-L0)/2+1;ck(Number.isInteger(B)&&B>=M+1);for(let J of [L0,hi]){let c=(Np-J)/2,L=up-c,ML=m0-c,a=Math.max(0,J-ML+1);ck(a===0&&Number.isInteger(L)&&L>=0&&L<=J&&L<ML);target++}}
 if([32,64,256,4096].includes(q)&&h===0)bounds.push({q,M,u,up,d,s,dimension:(M+1)*(M+2)/2})
}
const add=(a,b)=>a.map((x,i)=>x+b[i]),neg=a=>a.map(x=>-x),scale=(a,s)=>a.map(x=>s*x),sub=(a,b)=>add(a,neg(b));
const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]],ex=(theta,i)=>[Math.cos(theta),...Array.from({length:3},(_,j)=>j===i?Math.sin(theta):0)],rot=(q,v)=>qm(qm(q,[0,...v]),inv(q)).slice(1);
const ca=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],cn=a=>[neg(a[0]),neg(a[1])],cr=(q,a)=>[rot(q,a[0]),rot(q,a[1])],cz=(t,a)=>[sub(scale(a[0],Math.cos(t)),scale(a[1],Math.sin(t))),add(scale(a[0],Math.sin(t)),scale(a[1],Math.cos(t)))],norm=a=>a.flat().reduce((s,x)=>s+x*x,0);
let curl= [];
for(let t of [.25,.125,.0625,.03125,.015625,.0078125,.00390625]){
 const U=[0,1,2].map(i=>ex(t/2,i)),k=[0,0,t],v=[[1,0,0],[0,1,0]],iv=[neg(v[1]),v[0]],X=[cr(ex(t/4,0),v),cr(ex(t/4,1),iv),[[0,0,0],[0,0,0]]];let div=[[0,0,0],[0,0,0]],ce=0;
 for(let i=0;i<3;i++)div=ca(div,ca(X[i],cn(cz(-k[i],cr(inv(U[i]),X[i])))));
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let Q=qm(qm(U[i],U[j]),inv(U[i])),P=qm(Q,inv(U[j]));let y=ca(ca(X[i],cz(k[i],cr(U[i],X[j]))),cn(ca(cz(k[j],cr(Q,X[i])),cr(P,X[j]))));ce+=norm(y)}
 ck(norm(div)<1e-25);ck(ce/t**4<10);curl.push([t,norm(div),ce/t**4])
}
let cheb=0;function T(n,x){let a=1,b=x;if(n===0)return a;if(n===1)return b;for(let j=2;j<=n;j++){let c=2*x*b-a;a=b;b=c}return b}
for(let g of [.5,.1,.01])for(let n of [4,16,50])for(let j=0;j<=1000;j++){let l=12*j/1000,z=(12+g-2*l)/(12-g),z0=(12+g)/(12-g),r=T(n+1,z)/T(n+1,z0);ck(r<=1+1e-9&&r>=-1-1e-9);if(l>=g){let q=(Math.sqrt(12)-Math.sqrt(g))/(Math.sqrt(12)+Math.sqrt(g));ck(Math.abs(r)<=2*q**(n+1)+1e-10)}cheb++}
let results={capacity,source,target,bounds,curl,cheb};if(typeof text==="function")text(results);else console.log(JSON.stringify(results,null,2));