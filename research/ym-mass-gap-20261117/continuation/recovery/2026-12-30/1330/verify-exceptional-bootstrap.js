
const p=1000003,mod=x=>((x%p)+p)%p;let checks=0,cases=0,steps=0,rows=0;
function ck(x){if(!x)throw Error("fail "+checks);checks++}
for(let q=13;q<=240;q++)for(let h=0;h<=5;h++)for(let t=0;t<6-h;t++)for(let de=0;de<6-h-t;de++){
 const n=8*q+h,r=q+1,j=q-de,E=n-3*r,L=n-5*r,m=n-j,La=2*q+1-t+j,ell=La-L,d=n-j-6*r,a=L-2*j,stop=ell+Math.floor(L/2);
 cases++;ck(d>=ell+1);ck(2*stop<=n-4*r+j);ck(stop<=La);
 for(let l=ell;l<=stop;l++){
  const C=La-l,Amin=r-j+l,N=E-Amin+1,hi=l<d?0:l-ell;
  ck(C>=0&&C<=L);ck(N>=d&&N>=hi);ck(min(d+hi,N)>=l+1);ck(a+l-1===Amin+d-1);ck(j+Amin+r-l>=2*r);
  for(let A of [Amin,E])for(let w of [0,l])for(let F of [0,Math.min(w,2*j)]){
   let x=A+r,z=x-w+F,b=m-x+w;
   ck(z>=2*r-j&&z<=n-2*r);ck(b>=2*r-j&&b<=n-2*r)
  }
  steps++
 }
}
function min(a,b){return Math.min(a,b)}
function pow(x,n){let v=1;x=mod(x);while(n){if(n%2)v=v*x%p;x=x*x%p;n=Math.floor(n/2)}return v}
const fact=[1],invfact=[];for(let j=1;j<=2000;j++)fact.push(fact[j-1]*j%p);for(let j=0;j<=2000;j++)invfact.push(pow(fact[j],p-2));
const bin=(n,k)=>(k<0||k>n)?0:fact[n]*invfact[k]%p*invfact[n-k]%p;
function falling(n,k){if(k<0)throw Error("negative");if(n<k)return 0;return fact[n]*invfact[n-k]%p}
function rising(n,k){return k===0?1:falling(n+k-1,k)}
function signed(x,k){return k%2?mod(-x):x}
for(let q=13;q<=35;q++)for(let h=0;h<=5;h++){
 const n=8*q+h,r=q+1,j=q,E=n-3*r,L=n-5*r,m=n-j,La=3*q+1,ell=La-L,stop=ell+Math.floor(L/2);
 for(let l of [ell,min(j,stop),min(j+1,stop),stop]){
  let Amin=r-j+l;
  for(let A of [Amin,Amin+1,E-1,E]){
   let x=A+r,C=La-l;
   for(let F of [0,min(l,j),min(l,j+1),min(l,2*j)]){
    let k=La-F;if(k<0||k>E)continue;
    for(let i of [Math.max(0,F-j),Math.min(j,F)]){
     let zsum=0,rsum=0;
     for(let w=F;w<=l;w++){let p1=r-w+F,p2=r-l+w;if(p1<0||p1>r||p2<0||p2>r)continue;
      let z=x-w+F,b=m-x+w,B=b-p2,det=bin(m,z-i);
      // Raw determinant expansion times derivative factorial normalization, source k! factors cancel.
      let raw=det*fact[z]%p*fact[n-z]%p*fact[b]%p*fact[n-b]%p*bin(r,p1)%p*bin(r,p2)%p;
      raw=signed(raw,z-i+p1+p2);
      let norm=raw*invfact[m]%p*invfact[j+x]%p*invfact[n-x]%p;
      norm=signed(norm,A+r-l);
      zsum=mod(zsum+norm);
      let Qstar;
      if(F<=j)Qstar=falling(z,i)*falling(n-z-(j-F),F-i)%p;else Qstar=falling(z,i)*falling(n-z,j-i)%p*rising(n-z+1,F-j)%p;
      Qstar=signed(Qstar,i);
      let v=bin(r,w-F)*bin(r,l-w)%p*rising(n-x+1,w-F)%p*pow(falling(j+x,w),p-2)%p*Qstar%p;
      v=signed(v,w);
      ck(norm===v);rsum=mod(rsum+v);rows++;
     }
     ck(zsum===rsum);
    }
   }
  }
 }
}
console.log("PASS",checks,"assertions",cases,"exceptional parameter sets",steps,"slice steps",rows,"raw factorial summands")
