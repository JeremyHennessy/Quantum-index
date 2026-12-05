// Shared-track kernel diagnostics; not a Wilson simulation or covariance proof.
const yes=(o,m)=>{if(!o)throw Error(m);};
const norm=x=>Math.hypot(...x), qinv=a=>[a[0],-a[1],-a[2],-a[3]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]+a[2]*b[0]+a[3]*b[1]-a[1]*b[3],a[0]*b[3]+a[3]*b[0]+a[1]*b[2]-a[2]*b[1]];
const qexp=a=>{const t=norm(a),s=t?Math.sin(t)/t:1;return [Math.cos(t),...a.map(x=>x*s)];};
let reconstruction=0,linear=0,resolvent=0,angular=0,clock=0;
for(const beta of [128,1024,8192,65536])for(let u=0;u<100;u++){
 const s=(i,w)=>[0,1,2].map(z=>Math.sin(.143*(u+1)*(i+z+2)*(w+1)));
 const E=a=>qexp(a.map(x=>x/Math.sqrt(beta)));
 const H=qexp(s(1,0)),X=[H];
 for(let i=0;i<12;i++)X.push(mul(E(s(i,1)),X[i]));
 for(let i=0;i<12;i++){
  const L=E(s(i,2)),R=E(s(i,3)),Y0=mul(E(s(i,4)),X[i]),Y1=mul(E(s(i+1,4)),X[i+1]);
  const d=mul(X[i+1],qinv(X[i]));
  yes(norm(d.map((x,j)=>x-E(s(i,1))[j]))<1e-13,"tree Haar change");reconstruction++;
  const face=mul(mul(mul(L,Y1),qinv(R)),qinv(Y0));
  const rot=mul(mul(H,[0,...s(i,3)]),qinv(H)).slice(1);
  const co=s(i,2).map((x,j)=>x-rot[j]+s(i,1)[j]+s(i+1,4)[j]-s(i,4)[j]);
  yes(Math.abs(beta*(1-face[0])-.5*norm(co)**2)<400/Math.sqrt(beta),"shared root linearization");linear++;
 }
}
for(let n=1;n<=48;n++){
 const det=[1,4];for(let i=2;i<=n;i++)det[i]=4*det[i-1]-det[i-2];
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){
  const a=det[i]*det[n-1-j]/det[n],h=j-i;
  yes(a>0&&a>=4**(-h-1)-1e-15&&a<=.50000001*2**(-h),"path resolvent upper/lower");resolvent++;
 }
}
for(let j=1;j<=180;j++){
 const h=j/90;let sum=0;
 for(let i=0;i<=2048;i++){const w=i===0||i===2048?1:i%2?4:2;sum+=w*Math.exp(h*(2*i/2048-1))/6144;}
 yes(Math.abs(sum-Math.sinh(h)/h)<2e-13,"angular average");angular++;
}
for(let n=2;n<=50;n++){
 const beta=2**n,R=beta**(1/24),S=beta**(1/96),k=beta**(1/32);
 yes(k*(1+S*S)<=2*beta**(5/96)&&k*k*R**3/Math.sqrt(beta)<=1.0001*beta**(-5/16),"growth powers");clock++;
}
console.log(JSON.stringify({reconstruction,linear,resolvent,angular,clock}));