function verify(){
 const check=(x,m)=>{if(!x)throw new Error(m)};
 const choose=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
 function det(B){
  const a=B.map(r=>r.slice());let before=1n, sign=1n;const n=a.length;
  for(let k=0;k<n-1;k++){
    if(!a[k][k]){
      const j=a.findIndex((r,j)=>j>k&&r[k]!==0n);
      if(j<0)return 0n;[a[k],a[j]]=[a[j],a[k]];sign=-sign;
    }
    const p=a[k][k];
    for(let i=k+1;i<n;i++){
      for(let j=k+1;j<n;j++){
        const v=a[i][j]*p-a[i][k]*a[k][j];
        check(v%before===0n,"fraction-free exact division");a[i][j]=v/before;
      }
      a[i][k]=0n;
    }
    before=p;
  }
  return sign*a[n-1][n-1];
 }
 function full(p,d,x,y){
   const n=2*d+2;return Array.from({length:n},(_,k)=>Array.from({length:n},(_,l)=>{
    const j=l%(d+1), a=l<d+1?x:y;if(j>k)return 0n;
    return choose(p,k-j)*(-a)**BigInt(k-j);
   }));
 }
 let good=0,fail=0,margins=0;
 for(let d=0;d<=10;d++){
   for(let p=d+1;p<=28;p++){
     const minor=Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>choose(p,d+1+i-j)));
     const c=det(minor);check(c>0n,"strict binomial minor");
     for(const [a,b] of [[1n,0n],[2n,1n],[-2n,1n],[0n,4n],[5n,-4n],[-2n,-5n],[3n,3n]]){
       check(det(full(p,d,a,b))===c*(a-b)**BigInt((d+1)**2),"two-center determinant and its sign");good++;
     }
   }
   for(let p=0;p<=d;p++){check(det(full(p,d,1n,2n))===0n,"low generator degree genuine obstruction");fail++;}
 }
 for(let q=10;q<=1000;q+=10){
   const m=20*q,h=q/10,L=41*m/2+q-h,R=m/2+q+2*h;
   for(let r=0;r<=R;r++){
     const D=8*m+r,P=12*m;
     check(P>=D+1&&L>2*D+1&&28*m>L,"growing high-band margins");margins++;
   }
 }
 return {exact_factorizations:good,low_degree_null_controls:fail,growing_margins:margins};
}
console.log(JSON.stringify(verify()));
