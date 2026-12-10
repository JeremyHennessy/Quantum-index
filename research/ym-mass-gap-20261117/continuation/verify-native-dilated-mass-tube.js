/* Run with Node.js. This checks algebra and scaling, not native convergence. */
const result=(()=>{
 let exact=0,numeric=0;
 function ck(x,m,kind){if(!x)throw Error(m);kind==="q"?exact++:numeric++;}
 const prime=1000003,mod=x=>((x%prime)+prime)%prime;
 const pow=(b,n)=>{let q=1;b=mod(b);while(n){if(n%2)q=mod(q*b);b=mod(b*b);n=Math.floor(n/2);}return q;};
 const inv=x=>pow(x,prime-2);
 function choose(n,j){let v=1;for(let k=1;k<=j;k++)v=v*(n-k+1)/k;return Math.round(v);}
 const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0)));
 const scale=(a,s)=>a.map(x=>mod(x*s));
 function mul(a,b){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return c;}
 function power(a,n){let b=[1];while(n--)b=mul(a,b);return b;}
 const horner=(a,x)=>a.reduceRight((s,c)=>mod(s*x+c),0);
 function majority(b,n){
   let q=[0];const cb=add([1],scale(b,-1));
   for(let j=(n+1)/2;j<=n;j++)q=add(q,scale(mul(power(b,j),power(cb,n-j)),choose(n,j)));
   return q;
 }
 function cutoff(n,jmax){
   let q=[0];
   for(let j=0;j<=jmax;j++)q=add(q,scale(mul(power([0,1],j),power([1,prime-1],n-j)),choose(n,j)));
   return q;
 }
 let seed=79110913;
 const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)+.5)/4294967296;
 for(let t=0;t<204;t++){
   const n=1+2*(t%8),J=1+t%31,L=4*n+7,remainder=t%J,N=J*L+remainder;
   const zL=mod((1+t%37)*inv(97)),zU=mod((47+t%41)*inv(97));
   const a=majority([mod(inv(2)-zL*inv(4)),inv(4)],n);
   const b=majority([mod(inv(2)+zU*inv(4)),mod(-inv(4))],n);
   const B=cutoff(2*n,Math.floor(1.3*n)),Q=mul(mul(a,b),B);
   ck(Q.length===4*n+1 && horner(Q,1)===0,"exact degree and plateau zero","q");
   const spec=Array.from({length:7},(_,i)=>[7+t+i*37,(i%2?-1:1)*(13+i*11+t)]);
   const staticWeight=83194+53*t;
   let measured=0;
   for(let j=0;j<Q.length;j++){
     const k=J*j;
     const C=mod(staticWeight+spec.reduce((l,[r,w])=>l+w*(pow(r,k)+pow(r,N-k)),0));
     measured=mod(measured+Q[j]*C);
   }
   let direct=0;
   for(const [r,w] of spec){
     const z=pow(r,J);
     const reverse=mod(pow(r,N)*horner(Q,inv(z)));
     const bounded=mod(w*(horner(Q,z)+reverse));direct=mod(direct+bounded);
     ck(mod(mod(pow(r,remainder)*pow(z,L))*horner(Q,inv(z)))===reverse,"exact reciprocal for nonmultiple period","q");
   }
   ck(measured===direct,"signed actual two-orientation clock contraction","q");
 }
 let smallest=1;
 for(let i=0;i<12000;i++){
   const A=1+rnd(),v=1+rnd(),z=s=>Math.exp(-A*Math.sqrt(v*v+s));
   const L=z(1.5),U=z(.375), s1=[z(1),z(.5)],s2=[z(2),z(.25)];
   const margin=Math.min(s1[0]-L,U-s1[1],L-s2[0],s2[1]-U);
   smallest=Math.min(smallest,margin);
   ck(margin>0 && z(0)>s2[1],"scaled shell separation and spacelike outside all boundaries");
   ck(s1[1]<Math.exp(-1),"shell uniformly below cutoff");
 }
 const d=(1-Math.exp(-1))/2;
 let lambda=1;while(16*(2*d/(lambda+2*d))**(2*d)>.5)lambda*=2;
 for(let i=0;i<1800;i++){const z=rnd();ck(16*z**lambda*(1-z)**(2*d)<=.5,"uniform reciprocal majorant");}
 function massweight(delta,annulus){
   const S=1.27*delta,L=annulus?Math.sqrt(delta):1;
   let acc=0;
   for(let j=0;j<2000;j++){
     const p=L*(1+(j+.5)/2000),E=Math.sqrt(p*p+S);
     acc+=(p**4/(6*S*E))*Math.exp(-E)*L/2000;
   }
   return acc;
 }
 const w=[];
 for(let j=3;j<=32;j++){
   const d0=2**(-j),p=massweight(d0,true),q=massweight(d0,false);
   ck(p/d0>.1 && p/d0<4,"moving-spatial-annulus weight proportional to delta "+[j,p/d0]);
   ck(q*d0>.05 && q*d0<2,"fixed annulus weight proportional to reciprocal delta "+[j,q*d0]);
   if(j%6===0)w.push([j,p/d0,q*d0]);
 }
 // Independent 1D periodization fixture, extend by products to a separable 3D test.
 // FFT-free DFT and convolution density of four independent uniform laws on [-1,1].
 const f=x=>Math.abs(x)<1e-10?1:Math.sin(x)/x;
 const amp=p=>{
   if(Math.abs(p)>4)return 0;
   return Math.PI/48*[1,-4,6,-4,1].reduce((s,c,j)=>s+c*Math.max(0,p+4-2*j)**3,0);
 };
 let maxImageError=0;
 for(const k of [.125,.5,1])for(const a of [.18,.5,1]){
   const count=128,P=a*count;
   const samples=Array.from({length:count},(_,j)=>{
     let t=0;for(let u=-65;u<=65;u++)t+=a*k*f(k*(a*j+P*u))**4;
     return t;
   });
   for(let l=0;l<=64;l++){
     const p=2*Math.PI*l/P;
     const x=samples.reduce((s,c,j)=>s+c*Math.cos(p*a*j),0);
     const reference=Array.from({length:7},(_,j)=>amp((p+(j-3)*2*Math.PI/a)/k)).reduce((s,c)=>s+c,0);
     const err=Math.abs(x-reference);maxImageError=Math.max(err,maxImageError);
     ck(err<3e-6,"DFT of sampled periodization equals Fourier sum");
   }
 }
 return {status:"PASS",exact,numeric,smallest_observed_margin:smallest,illustrative_lambda:lambda,
         weights:w,maxImageError};
})();
if(typeof console!=="undefined")console.log(JSON.stringify(result));
