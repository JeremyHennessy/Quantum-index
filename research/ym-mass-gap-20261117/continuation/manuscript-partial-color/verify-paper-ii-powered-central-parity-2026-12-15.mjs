// A.3 powered a=0 blocks. Independent parity split in a new exact field.
const prime=32749,mod=x=>(x%prime+prime)%prime;
const ask=(x,s)=>{if(!x)throw Error(JSON.stringify(s));};
for(let i=2;i*i<=prime;i++)ask(prime%i!==0,"not prime");
const pow=(a,b)=>{let r=1;while(b){if(b&1)r=r*a%prime;a=a*a%prime;b>>=1;}return r;};
const f=[1];for(let i=1;i<=180;i++)f[i]=f[i-1]*i%prime;
const inv=f.map(v=>pow(v,prime-2));
const C=(n,k)=>k<0||k>n?0:f[n]*inv[k]%prime*inv[n-k]%prime;
const fall=(x,k)=>k>x?0:f[x]*inv[x-k]%prime;
const rise=(x,k)=>f[x+k-1]*inv[x-1]%prime;
function rank(columns){
 const pivots=[];
 for(const a of columns){for(let j=0;j<a.length;j++){
  const v=a[j];if(!v)continue;
  if(!pivots[j]){const di=pow(v,prime-2);for(let l=j;l<a.length;l++)a[l]=a[l]*di%prime;pivots[j]=a;break;}
  const row=pivots[j];for(let l=j;l<a.length;l++)a[l]=mod(a[l]-v*row[l]);
 }}
 return pivots.filter(Boolean).length;
}
let totalBlocks=0,allCols=0,positiveCols=0,negativeCols=0,released=0,releasedCols=0,pairedRows=0,windowChecks=0;
const results=[];
for(let q=1;q<=20;q++)for(let z=0;z<8;z++)for(let delta=0;delta<=q;delta++){
 const n=8*q+z,s=q+1,m=n-q,p=m+delta,A=s-delta,k=n-4*s+delta,lo=s+delta,hi=3*s-delta;
 if(n<Math.max(7*q+6-2*delta,6*q+delta+4))continue;
 for(let w=p-2*A;w<2*q+hi;w++){
  const start=w+2*A-p+1;
  ask(start>=1&&start<2*A,[q,z,delta,w,"interior"]);
  for(let ell=start;ell<=2*q+start;ell++){
   const r=w+2*A-ell,total=m-2*s-2*A+ell, lower=Math.max(0,total-k),upper=Math.min(k,total);
   const c=upper-lower+1;
   ask(r>=hi&&r<p&&c===Math.min(ell+n-5*q-3+2*delta,n-3*q-3-ell),[q,z,delta,w,"row length"]);
   if(n>=7*q+2*start+3)ask(c>=ell,[q,z,delta,w,"anti"]);
   if(n>=7*q+2*start+4)ask(c>=ell+1,[q,z,delta,w,"symmetric"]);
   windowChecks++;
  }
  if(n>=7*q+2*start+4)continue;
  ask(q<=13,"unexpected analytic exception");
  const raw=[];
  for(let i=0;i<=q;i++)for(let j=i;j<=q;j++){const a=w-i-j;if(a>=lo&&a<p)raw.push([i,j]);}
  const rows=[];
  for(let r=hi;r<p;r++){
   const ell=w+2*A-r,total=m-2*s-2*A+ell;
   for(let x=Math.max(0,total-k);x<=Math.min(k,Math.floor(total/2));x++){
    const Z=x+s+A,R=m+ell-Z;
    ask(n-Z>=0&&n-R>=0&&Z-A>=s&&R-A>=s,"unit factorials");
    rows.push([ell,Z,R]);
   }
  }
  function val(i,j,ell,Z,R){
   const D=ell-i-j;if(D<0||D>2*A)return 0;
   let z=0;
   for(let g=Math.max(0,D-A);g<=Math.min(A,D);g++){
     const h=D-g;
     const b=C(A,g)*C(A,h)%prime*fall(Z-g,i)%prime*fall(R-h,j)%prime*rise(n-Z+1,g)%prime*rise(n-R+1,h)%prime;
     z=mod(z+((i+g)%2?-b:b));
   }
   return z;
  }
  const identities=[];
  for(const side of [1,-1]){
   const R0=rows.filter(([l,z,r])=>z!==r||((l%2?-1:1)*side)===1);
   const cols=raw.filter(([i,j])=>i!==j||side===1).map(([i,j])=>R0.map(([ell,Z,R])=>{
     const v=val(i,j,ell,Z,R);
     const c=i===j?v:mod(v+side*val(j,i,ell,Z,R));
     const swapped=i===j?val(i,j,ell,R,Z):mod(val(i,j,ell,R,Z)+side*val(j,i,ell,R,Z));
     ask(swapped===mod((ell%2?-1:1)*side*c),["incorrect reflection sign",q,z,delta,w,i,j]);
     return c;
   }));
   ask(rank(cols)===cols.length,[q,z,delta,w,side,"rank"]);
   if(side>0)positiveCols+=cols.length;else{negativeCols+=cols.length;if(n===7*q+2*start+3){released++;releasedCols+=cols.length;}}
   allCols+=cols.length;pairedRows+=R0.length;
   identities.push(cols.length);
  }
  results.push([q,z,delta,start,...identities]);totalBlocks++;
 }
}
ask(totalBlocks===42&&allCols===2993&&released===11,[totalBlocks,allCols,released]);
console.log(JSON.stringify({totalBlocks,allCols,positiveCols,negativeCols,released,releasedCols,pairedRows,windowChecks,results}));
