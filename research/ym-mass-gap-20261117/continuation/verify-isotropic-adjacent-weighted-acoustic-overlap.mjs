const assert=(x)=>{if(!x)throw Error('check failed');};
let exact=0,numeric=0;
for(let z=1n;z<=64n;z++)for(let q=1n;q<=32n;q++)for(let w=-5n;w<=5n;w++)for(let t=-5n;t<=5n;t++){
 // z/q=variance; differentiate alpha^2 at mu=1, Qdot=-tQ.
 const num=(z+2n*q)*w+2n*q*t,den=z+4n*q;
 const scaleNum=2n*q*(w+t)+z*w;
 assert(num===scaleNum);
 assert((w!==t)||(num===den*w));
 if(w>=0n&&t>=0n){assert(2n*num>=den*w);exact++;}
 exact+=2;
}
for(const r of [3,4,9,16,63,128,255,512,1023])for(const g of [2,3,10]){
 let s=0,m=0,kin=0,den=0,average=0,profile=0;const n=r+1;
 const e=(i)=>i===0||i===n?0:Math.sqrt(2/n)*Math.sin(Math.PI*i/n);
 for(let i=1;i<n;i++){s+=e(i)**2;const wi=Math.cos(2*Math.PI*i/n)+1/r;average+=wi;profile+=wi*e(i)**2;if(i>=n/4&&i<=3*n/4)m+=e(i)**2;}
 for(let k=0;k<r+1;k++){const d=e(k+1)-e(k);den+=d*d;kin+=(k%3)*d*d;}
 const z=4*g*Math.sin(Math.PI/(2*n))**2,kap=2*Math.asinh(Math.sqrt(z)/2);
 const al=Math.sqrt(1/z+1/4),a=(z+2)/(z+4), t=kin/den;
 assert(Math.abs(s-1)<1e-12);assert(m>=0.5-1e-12);
 assert(Math.abs(g*den-z)<1e-12*Math.max(1,z));assert(t>=0&&t<=2+1e-12);
 assert(Math.abs(Math.cosh(kap)/(4*al)-Math.sinh(kap)*a/2)<1e-12);
 const derivative=(mu,u)=>Math.log(Math.sqrt(mu/(z*Math.exp(-u*t))+mu*mu/4));
 const eps=1e-5, observed=(derivative(Math.exp(eps*m),eps)-derivative(Math.exp(-eps*m),-eps))/(2*eps);
 assert(Math.abs(observed-((z+2)*m+2*t)/(z+4))<1e-8);
 assert(Math.abs(average)<1e-11);assert(Math.abs(profile+0.5-1/r)<1e-12);
 numeric+=8;
}
console.log(JSON.stringify({exact,numeric}));
