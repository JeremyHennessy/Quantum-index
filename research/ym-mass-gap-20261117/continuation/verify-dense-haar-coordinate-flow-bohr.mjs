// Exact integer corroboration; not a Wilson simulation or external referee report.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,n)=>a.map(x=>x*n),conj=a=>[a[0],-a[1],-a[2],-a[3]];
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),abs=x=>x<0n?-x:x,Z=[0n,0n,0n,0n],I=[1n,0n,0n,0n];
 let seed=20261203;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n};
 const unit=()=>{let p=rand(4),q=(p+1+rand(3))%4,r=Z.slice();r[p]=BigInt(rand(2)?3:-3);r[q]=BigInt(rand(2)?4:-4);return r};
 const axis=()=>{let p=1+rand(3),q=1+(p-1+1+rand(2))%3,r=Z.slice();r[p]=BigInt(rand(2)?3:-3);r[q]=BigInt(rand(2)?4:-4);return r};
 let hessian=0,orientation=0,nonzero=0;const masks=new Set();
 for(let t=0;t<2048;t++){
   let P=I,dP=Z,ddP=Z,sumAbs=0n,sumSq=0n,count=0;const mask=t%16;masks.add(mask);
   for(let j=0;j<4;j++){
     let q=unit(),v=axis(),w=BigInt(rand(7)-3);ok(dot(q,q)===25n&&dot(v,v)<=25n&&v[0]===0n,"unit quaternion");
     let dq=scale(mul(v,q),w),ddq=scale(q,-w*w*dot(v,v));
     if(mask&(1<<j)){q=conj(q);dq=conj(dq);ddq=conj(ddq);orientation++}
     ddP=add(add(mul(ddP,q),scale(mul(dP,dq),2n)),mul(P,ddq));
     dP=add(mul(dP,q),mul(P,dq));P=mul(P,q);
     sumAbs+=abs(w);sumSq+=w*w;if(w)count++;
   }
   const denom=5n**6n;ok(abs(ddP[0])<=sumAbs*sumAbs*denom,"Hessian triangle bound");
   ok(abs(ddP[0])<=BigInt(count)*sumSq*denom,"Hessian square-sum bound");if(ddP[0])nonzero++;hessian++;
 }
 let spectral=0,band=0,diagonal=0,packet=0;
 for(let t=0;t<80;t++){
   const p=[8n,BigInt(1+rand(7)),BigInt(1+rand(7)),BigInt(1+rand(7)),BigInt(1+rand(7))],d=p.length;
   const D=Array.from({length:d},()=>Array(d).fill(0n));
   for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){D[i][j]=BigInt(rand(11)-5);D[j][i]=-D[i][j]}
   for(let L=2;L<=7;L++){
     let H=0n,balanced=0n;
     for(let i=0;i<d;i++)for(let j=0;j<d;j++){
       const v=D[i][j]**2n;H+=p[j]**BigInt(2*L)*v;if(p[i]!==p[j])balanced+=(p[i]*p[j])**BigInt(L)*v;
       const B=(p[j]-p[i])*D[i][j];ok(B===(p[i]-p[j])*D[j][i],"commutator symmetry");if(p[i]===p[j]){ok(B===0n,"plateau cancellation");diagonal++}
     }
     ok(balanced<=H,"balanced inverse bound");spectral++;
     for(let g=1;g<=2*L-3;g++){
       const h=2*L-2-g,ell=BigInt(Math.abs(g-h)/2);let W=0n;
       for(let i=0;i<d;i++)for(let j=0;j<d;j++){
         if(p[i]===p[j])continue;let hi=p[i]>p[j]?p[i]:p[j],lo=p[i]<p[j]?p[i]:p[j];
         const b=(p[j]-p[i])*D[i][j],z=D[i][j]**2n;
         ok(p[i]**BigInt(g)*p[j]**BigInt(h)*b*b*p[i]*p[j]===p[i]**BigInt(g+1)*p[j]**BigInt(h+1)*(p[j]-p[i])**2n*z,"Bohr divided square");
         if(2n*hi<=3n*lo)W+=p[i]**BigInt(g+1)*p[j]**BigInt(h+1)*z;
       }
       ok(W*2n**ell<=H*3n**ell,"unbalanced ratio bound");band++;
     }
     for(let r=1;r<L;r++){
       const c=Array.from({length:r},()=>BigInt(rand(7)-3)),norm1=c.reduce((s,v)=>s+abs(v),0n);
       let W=0n;
       for(let i=0;i<d;i++)for(let j=0;j<d;j++){
         if(p[i]===p[j])continue;const hi=p[i]>p[j]?p[i]:p[j],lo=p[i]<p[j]?p[i]:p[j];if(2n*hi>3n*lo)continue;
         let pol=0n;for(let k=0;k<r;k++)pol+=c[k]*p[i]**BigInt(k)*p[j]**BigInt(r-1-k);
         W+=(p[i]*p[j])**BigInt(L-r+1)*D[i][j]**2n*pol*pol;
       }
       ok(W*2n**BigInt(r-1)<=H*norm1*norm1*3n**BigInt(r-1),"signed packet bound");packet++;
     }
   }
 }
 return {hessian,orientation,orientationPatterns:masks.size,nonzero,spectral,band,packet,diagonal};
}
console.log(JSON.stringify(verify(),null,2));
