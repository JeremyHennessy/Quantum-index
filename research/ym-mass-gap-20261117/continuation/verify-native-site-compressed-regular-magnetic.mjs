// Original-site clock and magnetic-gradient checks on positive finite matrices.
// Reproduce: node verify-native-site-compressed-regular-magnetic.mjs
const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]], t=a=>[a[0],a[2],a[1],a[3]];
const add=(a,b)=>a.map((x,i)=>x+b[i]), sc=(x,a)=>a.map(v=>x*v), diag=(x,y)=>[x,0,0,y], tr=a=>a[0]+a[3], dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0), nr=a=>Math.sqrt(dot(a,a));
const I=diag(1,1), P=diag(0,1);
function power(a,k){let b=I;while(k-->0)b=mul(b,a);return b;}
const close=(x,y,label,tol=3e-6)=>{if(Math.abs(x-y)>tol*Math.max(1,Math.abs(x),Math.abs(y)))throw Error(label+": "+x+" "+y);};
const le=(x,y,label)=>{if(x>y+3e-8*Math.max(1,Math.abs(x),Math.abs(y)))throw Error(label+": "+x+" "+y);};
function spec(a) {const phi=.5*Math.atan2(2*a[1],a[0]-a[3]),u=[Math.cos(phi),-Math.sin(phi),Math.sin(phi),Math.cos(phi)], d=mul(mul(t(u),a),u);return {u,d};}
function trans(u,a){return mul(mul(t(u),a),u);}
function sp(s,u){if(s===0)return I;return mul(mul(u.u,diag(u.d[0]**s,u.d[3]**s)),t(u.u));}
function sn(a,k){const {d}=spec(mul(t(a),a));return (Math.max(0,d[0])**(k/2)+Math.max(0,d[3])**(k/2))**(1/k);}
function model(R,W,B,N,h,l,r,theta,s,width,center){
 const M=diag(Math.exp(theta*W[0]/2),Math.exp(theta*W[3]/2)), U=mul(R,M);
 const T=mul(t(U),U),D=mul(mul(t(U),P),U), Ch=add(T,sc(-(1-Math.exp(-s)),D)),CHd=sc(-Math.exp(-s),D),Th=power(T,N),HH=power(Ch,N);
 const Z=tr(HH),Z0=tr(Th),d0=sn(D,N)/Z0**(1/N), p0=tr(mul(D,power(T,N-1)))/Z0;
 const Sp=spec(Ch),V=sc(-1,mul(mul(sp(-.5,Sp),CHd),sp(-.5,Sp)));
 const ps=tr(mul(V,HH))/Z;
 const Kpow=(k)=>Array.from({length:k},(_,i)=>mul(mul(sp(i+.5,Sp),V),sp(k-i-.5,Sp))).reduce(add,[0,0,0,0]).map(x=>-x);
 const inv=normprod(V); if(inv>1e-6)throw Error("polar deletion score not a projection");
 const L=power(Ch,l),RR=power(Ch,r),z=sc(1/Math.sqrt(Z),mul(mul(L,B),RR));
 const zd=add(sc(1/Math.sqrt(Z),add(mul(mul(Kpow(l),B),RR),mul(mul(L,B),Kpow(r)))),sc(N*ps/2,z));
 const v=trans(Sp.u,V),n=trans(Sp.u,z),xd=trans(Sp.u,zd),tm=h*Math.log(Sp.d[0]/Sp.d[3]),w=[0,tm,-tm,0],q=w.map(x=>Math.tanh(x/2));
 const Dp=q.map(x=>width**2+(x-center)**2),b=q.map((_,i)=>n[i]*width/Dp[i]),a=q.map((x,i)=>n[i]*(x-center)/Dp[i]);
 const F=(j,y)=>y.map((e,i)=>e*Math.exp(j*w[i])/(1+Math.exp(w[i])));
 const del=y=>{let z=[0,0,0,0];for(let i=0;i<h;i++){const j=(i+.5)/h,X=F(1-j,y);z=add(z,sc(-2,F(j,add(mul(v,X),sc(-1,mul(X,v))))));}return z;};
 const clk=-width*(dot(a,del(b))+dot(b,del(a)));
 const val=n.map((v,i)=>v*width**2/Dp[i]),stat=dot(n,val),sd=clk+2*dot(xd,val);
 // Magnetic-pressure derivative computed with original literal site W.
 const pressure=(A)=>{const AN=power(A,N),z=tr(AN),m=tr(mul(W,AN))/z;let chi=0;
 for(let j=0;j<N;j++)chi+=tr(mul(mul(mul(W,power(A,j)),W),power(A,N-j)))/z-m*m;
 return {m,chi:N*chi,log:Math.log(z)};};
 const ps0=pressure(T),psc=pressure(Ch),loss=(Z0-Z)/Z0;
 return {d0,p0,ps0,psc,loss,inv,sd,clk,z,zd,stat,thermal:ps,Sp};
}
function normprod(a){return nr(add(mul(a,a),sc(-1,a)));}
let ster=0,press=0,hard=0,affine=0; const W=diag(-.4,.4),B=[.45,-.51,.7,.08];
for(const N of [8,12,16])for(const theta of [-.27,.1,.31])for(const e of [.001,.007,.016,.029]){
 const R=[1,.13,e,.22],h=2,l=1,r=N/4-l,d=.12,k=.14;
 const init=model(R,W,B,N,h,l,r,0,0,d,k),first=model(R,W,B,N,h,l,r,theta,0,d,k);
 le(first.d0,Math.exp(Math.abs(theta)*.8)*init.d0,"one-step rare stability under common tilt");affine++;
 for(const s of [.08,.3,.78,2.4]){
  const m=model(R,W,B,N,h,l,r,theta,s,d,k),u=model(R,W,B,N,h,l,r,theta,s-1e-6,d,k),v=model(R,W,B,N,h,l,r,theta,s+1e-6,d,k);
  close(m.sd,(v.stat-u.stat)/2e-6,"physical midpoint-row derivative");
  m.zd.forEach((a,i)=>close(a,(v.z[i]-u.z[i])/2e-6,"original site marked derivative"));
  le(m.p0,m.d0,"original heat ideal pays projector Gibbs weight");
  le(m.thermal,m.p0*Math.exp(-s)/(1-N*m.p0),"current moving projector rare");
  const e1=model(R,W,B,N,h,l,r,theta-2e-5,s,d,k),e2=model(R,W,B,N,h,l,r,theta+2e-5,s,d,k);
  close(m.psc.m*N,(e2.psc.log-e1.psc.log)/4e-5,"compressed pressure score");
  close(m.psc.chi,N*(e2.psc.m-e1.psc.m)/4e-5,"compressed connected susceptibility");
  le(Math.abs(m.psc.chi-m.ps0.chi),6*N**3*m.d0*.4*.4,"paired susceptibility debit");press++;ster++;
 }
 // Independent rank-one limit for C=R' Q R with genuine site projection not Q W Q.
 const Qr=mul(diag(1,0),mul(R,diag(Math.exp(theta*W[0]/2),Math.exp(theta*W[3]/2))));
 const rho=mul(t(Qr),Qr),tr0=tr(rho), proj=sc(1/tr0,rho);
 const z=sc(tr0**(-N/2),mul(mul(power(rho,l),B),power(rho,r))), exact=nr(z)**2*d*d/(d*d+k*k);
 const finite=model(R,W,B,N,h,l,r,theta,18,d,k);
 close(finite.stat,exact,"rank one hard site mark");
 close(finite.psc.m,tr(mul(proj,W)),"true polar magnetic score");
 hard++;
}
let virtual=0;
for(const e of [.01,.05,.2])for(const N of [8,16]){
 const R=[Math.SQRT1_2,Math.SQRT1_2,e*Math.SQRT1_2,-e*Math.SQRT1_2];
 const W=diag(-1,1), m=model(R,W,B,N,2,1,N/4-1,0,0,.12,.14);
 const kept=mul(diag(1,0),R), K=mul(t(kept),kept), H=1e-3;
 const log=x=>{const F=diag(Math.exp(-x/2),Math.exp(x/2));return N*Math.log(tr(mul(mul(F,K),F)));};
 close(tr(mul(K,W)),0,"zero compressed diagonal magnetic term");
 close((log(H)+log(-H)-2*log(0))/H**2,N,"hard virtual excursion survives rare cutoff");
 le(m.p0,e**(2*N),"discarded midpoint Gibbs mass");virtual++;
}
console.log(JSON.stringify({ster,press,hard,affine,virtual}));
