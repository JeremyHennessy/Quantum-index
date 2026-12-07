function need(x,m){if(!x)throw Error(m)};let exact=0,numeric=0;
const sum=x=>x.reduce((a,b)=>a+b,typeof x[0]==="bigint"?0n:0);
for(let q=1;q<=41;q++)for(let seed=0;seed<100;seed++){
 const u=BigInt(q+2),w=Array.from({length:7},(_,i)=>(BigInt(i+1)**2n)*u**BigInt(6-i));
 const d=Array.from({length:7},(_,i)=>BigInt(i*(i+2)*(1+seed%9)+i**2));
 const e=Array.from({length:7},(_,i)=>BigInt(i*(i+2)*(1+seed%5)+i));
 const h=Array.from({length:7},(_,i)=>BigInt(i*(i+2)));
 const Z=sum(w),D=sum(w.map((x,i)=>x*d[i])),E=sum(w.map((x,i)=>x*e[i])),T=sum(w.map((x,i)=>x*d[i]*e[i]));
 const Zp=sum(w.map((x,i)=>x*h[i])),Dp=sum(w.map((x,i)=>x*h[i]*d[i])),Ep=sum(w.map((x,i)=>x*h[i]*e[i])),Tp=sum(w.map((x,i)=>x*h[i]*d[i]*e[i]));
 let N=0n,Np=0n;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){const x=w[i]*w[j]*(d[j]-d[i])*(e[j]-e[i]);N+=x;Np+=x*(h[i]+h[j]);}
 need(N===Z*T-D*E,"pair numerator");need(Np===Zp*T+Z*Tp-Dp*E-D*Ep,"derivative numerator");need(Np>=h[1]*N,"positive derivative weight");exact+=3;
 if(u>=16n){need(Np*Z-2n*N*Zp>0n,"depth criterion");exact++;}
}
need(8n*16n**3n*17n<15n**5n,"1/16 depth threshold");exact++;
function I(t,n){let z=1;for(let k=1;k<=n;k++)z*=t/(2*k);let acc=z;for(let k=1;k<280;k++){z*=t*t/(4*k*(n+k));acc+=z;if(z<acc*1e-17)break;}return acc;}
const lam=(t,n)=>I(t,n+1)/I(t,1),G=(t,k)=>k+t*I(t,k+1)/I(t,k),d=(t,n)=>(G(t,n+1)-G(t,1))/t;
for(const b of [2,3,4,8,16,32,64,128]){
 for(let n=1;n<=22;n++){need(lam(b,n)<=lam(b,1)**n*(1+1e-12),"order ratio"); need(d(b,n)<=n*(n+2)*d(b,1)/3+1e-12,"log-charge ratio");need(d(b,n)>d(b,n-1),"mark ratio monotone");numeric+=3;}
}
function C(t,v,bs){
 const w=Array.from({length:24},(_,n)=>(n+1)**2*lam(t,n)*lam(v,n)*bs.reduce((p,b)=>p*lam(b,n),1));
 const Z=sum(w),p=bs.reduce((y,b)=>y*lam(b,1),1);
 let N=0,Np=0;const Zp=sum(w.map((x,n)=>x*d(bs[0],n)));
 for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++){
 const a=w[i]*w[j]*(d(t,j)-d(t,i))*(d(v,j)-d(v,i));
 N+=a; Np+=a*(d(bs[0],i)+d(bs[0],j));
 }
 return [N/(Z*Z),(Np*Z-2*N*Zp)/(Z**3),p,Np/N-2*Zp/Z];
}
for(const t of [2,4,16,64,128])for(const v of [2,4,16,64,128])for(const b of [2,4,8,16,32]){
 for(const n of [12,20,40,80]){
 const bs=Array.from({length:n},(_,j)=>j%2?b:2*b),[cov,dp,p,logdp]=C(t,v,bs);
 if(p>1/16)continue;
 const head=4*lam(t,1)*lam(v,1)*d(t,1)*d(v,1)*p;
 need(cov>0&&dp>0&&logdp>=d(bs[0],1)*(1-8*p*(1+p)/(1-p)**5)-1e-13,"quantitative log derivative");
 need(Math.abs(cov/head-1)<=50*p+1e-10,"uniform asymptotic diagnostic");
 const eps=1e-4,hi=bs.slice(),lo=bs.slice();hi[0]+=eps;lo[0]-=eps;
 const diff=(C(t,v,hi)[0]-C(t,v,lo)[0])/(2*eps);
 need(Math.abs(diff/dp-1)<4e-6,"independent finite difference");
 numeric+=3;
 }
}
console.log({exact,numeric,total:exact+numeric});
