/* Exact and floating controls; run in Node.js. */
const out=(()=>{
 let exact=0,num=0;
 function ck(ok,m,type){if(!ok)throw Error(m);type==="q"?exact++:num++;}
 const p=1000003,mod=x=>((x%p)+p)%p;
 function pow(b,k){let v=1;b=mod(b);for(;k;k=Math.floor(k/2)){if(k%2)v=mod(v*b);b=mod(b*b);}return v;}
 function mult(a,b){const c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=mod(c[i+j]+x*y)));return c;}
 const at=(c,x)=>c.reduceRight((s,b)=>mod(x*s+b),0);
 for(let i=1;i<=320;i++){
   const J=1+i%19,D=3+i%7,N=J*(2*D+2)+i%J;
   const Q=mult([1,p-1],Array.from({length:D},(_,k)=>i+3*k+1)),W=mult(Q,Q);
   ck(at(W,1)===0,"plateau removal","q");
   const rs=Array.from({length:7},(_,k)=>19+i+3*k);
   const weight=k=>13+3*k;
   let live=0;
   for(let j=0;j<W.length;j++){
     const C=mod(9723+rs.reduce((s,r,k)=>s+weight(k)*(pow(r,J*j)+pow(r,N-J*j)),0));
     live=mod(live+C*W[j]);
   }
   const fac=mod(rs.reduce((s,r,k)=>{
     const z=pow(r,J);
     return s+weight(k)*(at(W,z)+mod(pow(r,N)*at(W,pow(z,p-2))));
   },0));
   ck(live===fac,"exact periodic squared filter, with remainder","q");
 }
 for(let j=1n;j<=211n;j++){
   const J=1n+j%7n,m=1n+j%32n,d=m+7n,degree=4n;
   const coeff=[j,j+4n,-2n*j,7n-j,-11n],N=2n*degree*J+15n;
   const forward=coeff.reduce((s,c,i)=>s+c*m**(J*BigInt(i))*d**(J*(degree-BigInt(i))),0n);
   const reverse=coeff.reduce((s,c,i)=>s+c*d**(J*BigInt(i))*m**(J*(degree-BigInt(i))),0n);
   const f=d**(N-2n*degree*J)*forward**2n;
   const r=m**(N-2n*degree*J)*reverse**2n;
   ck(f>=0n&&r>=0n&&f+r>=f,"rational both nonnegative images","q");
 }
 let seed=62731857;
 const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)+.5)/4294967296;
 const dot=(a,b)=>a.reduce((q,c,j)=>q+c*b[j],0n);
 const shell=w=>{const n=dot(w,w),z=251n**2n;return {E:z+n,k:w.map(x=>502n*x),d:z-n};};
 for(let j=0;j<7000;j++){
   const r=()=>Array.from({length:3},()=>BigInt(Math.floor(160*rnd())-80));
   const a=shell(r()),b=shell(r()),D=a.d*b.d,E=a.E*b.d,F=b.E*a.d,k=a.k.map(x=>x*b.d),l=b.k.map(x=>x*a.d);
   const q=k.map((x,i)=>x+l[i]),Q=dot(q,q),S=(E+F)**2n-Q;
   const can=-E*F-dot(k,l)+D*D;
   const tr=2n*(E*F-dot(k,l))+4n*D*D;
   ck(S>=4n*D*D,"positive pair threshold","q");
   ck(2n*can===S-4n*E*F,"canonical T00 creation","q");
   ck(6n*can+2n*Q===3n*(E-F)**2n-Q,"improved T00 in rest-angle variable","q");
   ck(tr-S===2n*D*D,"improved trace amplitude","q");
 }
 function excess(beta,k,v,panels=8192){
   const O=Math.hypot(1,k),a=beta*k*v/2;
   let den=0,n=0;
   for(let j=0;j<=panels;j++){
     const x=j/panels,w=j===0||j===panels?1:(j%2?4:2);
     const u=Math.exp(-beta*O/2+a*x),z=Math.exp(-beta*O/2-a*x);
     const y=u+z-u*z,h=y/(1-y);
     den+=w*h;n+=w*(x*x-1/3)*h;
   }
   const M=3*panels;
   return (n/M)/(1+den/M);
 }
 function signCondition(beta,k,eta){
   const v=Math.sqrt(1-4*eta);
   return v*v*excess(beta,k,v)-4*eta/3;
 }
 const scaled=[];
 for(const k of [.5,1,1.5,2]) {
   for(const beta of [.1,1,8,32]){
     ck(signCondition(beta,k,0)>0,"strict sign reversal potential");
     ck(signCondition(beta,k,.2499999)<0,"positive near threshold");
     let old=signCondition(beta,k,0);
     for(let n=1;n<=19;n++){const z=signCondition(beta,k,.25*n/20);ck(z<old,"unique sign crossing monotonic");old=z;}
   }
   for(const beta of [48,96,192,384]){
     const theory=Math.exp(-beta*(Math.hypot(1,k)-k)/2)/(beta*k);
     let lo=0,hi=2*theory;
     ck(signCondition(beta,k,hi)<0,"asymptotic root bracket");
     for(let i=0;i<44;i++){const z=(lo+hi)/2;if(signCondition(beta,k,z)>0)lo=z;else hi=z;}
     const ratio=(lo+hi)/(2*theory);
     ck(Math.abs(ratio-1)<7/(beta*k),"endpoint sign threshold asymptotic");
     scaled.push([beta,k,ratio]);
   }
 }
 return {status:"PASS",exact,num,scaled};
})();
if(typeof console!=="undefined") console.log(JSON.stringify(out));
