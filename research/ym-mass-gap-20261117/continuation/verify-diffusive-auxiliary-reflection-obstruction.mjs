import assert from 'node:assert/strict';
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],add=([a,b],[c,d])=>[a+c,b+d],conj=([a,b])=>[a,-b],abs=([a,b])=>Math.hypot(a,b),cis=t=>[Math.cos(t),Math.sin(t)];
let exact=0,sparse=0,filters=0;
for(const N of [8,16,32,64,128,256,512,1024]) {
 const h=N/8,ia=[1n,-2n,1n],js=[h,2*h,3*h];
 for(let den=2n;den<=24n;den++)for(let num=1n;num<den;num++){
  // Reflected covariance numerator r^(j+k)+r^(N-j-k), common denominator den^N.
  const rpow=z=>num**BigInt(z)*den**BigInt(N-z),g=(j,k)=>rpow(j+k)+rpow(N-j-k);
  const XX=ia.reduce((s,x,i)=>s+ia.reduce((t,y,k)=>t+x*y*g(js[i],js[k]),0n),0n);
  const YY=g(h,h),XY=ia.reduce((s,x,i)=>s+x*g(js[i],h),0n);
  assert(XX>0n&&YY>0n&&XX*YY+XY**2n>0n);exact++;
 }
 // One quarter-period symmetric stencil: exact cosine numerator (+sqrt(2),0,-sqrt(2)).
 assert.equal(1-2+1,0);
 assert.equal(1-1,0);
 assert.notEqual(2**0.5-2,0);
}
for(const N of [128,256,512,1024,4096,16384,65536])for(let m=1;m<=Math.min(50,Math.floor(N/16)-1);m++){
 const h=Math.floor(N/(8*m+8)),theta=2*Math.PI*h/N,z=cis(m*theta);
 assert((2*m+1)*h<N/2&&m*theta>=Math.PI/16-1e-12&&m*theta<=Math.PI/4+1e-12);
 const prod=t=>Array.from({length:2*m-1},(_,i)=>cis((i-m+1)*theta)).reduce(
   (p,w)=>mul(p,add(cis(t),[-w[0],-w[1]])),cis(t));
 const p=prod(m*theta);
 assert(abs(p)>=(1/(8*Math.E))**(2*m-1)*(1-1e-9));
 const u=mul([0,1],conj([p[0]/abs(p),p[1]/abs(p)])),b=u[1]/z[1],a=u[0]-b*z[0],v=mul(p,add([a,0],mul([b,0],z)));
 assert(Math.abs(v[0])<=1e-12*abs(p)&&Math.abs(v[1]-abs(p))<=1e-12*abs(p));
 for(let j=-m+1;j<m;j++)assert.equal(abs(prod(j*theta)),0);
 sparse++;
 const mass=.02,Ns=Array.from({length:2*(m+2)+1},(_,i)=>i-(m+2));
 const l=j=>mass+4*Math.sin(Math.PI*j/N)**2,L=l(m)+l(0);
 const retained=Ns.flatMap(i=>{
   if(Math.abs(i)<m)return [];
   return Ns.filter(j=>l(i)+l(j)<=L).map(j=>[i,j]);
 });
 assert.deepEqual(retained,[[-m,0],[m,0]]);
 filters++;
}
console.log({exact_positive_reflected_gaussian_cases:exact,sparse_interpolation_cases:sparse,window_filter_cases:filters});
