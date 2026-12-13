const p=10007, ck=(x,m)=>{if(!x)throw new Error(m)}, mod=x=>((x%p)+p)%p;
const inv=x=>{ck(x!==0,"inverse");let n=p-2,r=1;while(n){if(n&1)r=r*x%p;x=x*x%p;n>>=1}return r};
function rank(cols){
 const piv=new Map();
 for(const a of cols){
  const w=Int32Array.from(a);
  for(let i=0;i<w.length;i++)if(w[i]){
    if(piv.has(i)){const s=w[i],r=piv.get(i);for(let j=i;j<w.length;j++)w[j]=mod(w[j]-s*r[j]);}
    else{const f=inv(w[i]);for(let j=i;j<w.length;j++)w[j]=w[j]*f%p;piv.set(i,w);break;}
  }
 }
 return piv.size;
}
function block(n,q,d,e,w){
 const s=q+1,m=n-q,P=m+d,A=s-d,lo=s+d,ot=3*s-d,k=n-4*s+d+e;
 const F=[1],I=[1];
 for(let j=1;j<=n;j++){F[j]=F[j-1]*j%p;I[j]=inv(F[j]);}
 const C=(a,b)=>b<0||b>a?0:F[a]*I[b]%p*I[a-b]%p;
 const row=[];for(let ap=ot;ap<P;ap++){const L=w+m-2*s-ap;for(let x=Math.max(0,L-k);x<=Math.min(k,L);x++)row.push([ap,x,L-x]);}
 const matrix=[];for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
  const r=w-i-j;if(r<lo||r>=P)continue;
  const values=row.map(([ap,x,y])=>{
    const D=ap-r;if(D<0||D>2*A)return 0;
    let z=0;for(let z0=Math.max(0,D-A);z0<=Math.min(A,D);z0++){
     const X=x+s+z0,Y=y+s+D-z0,t=X-i;
     const b=C(m,t)*C(A,z0)%p*C(A,D-z0)%p*F[X]%p*F[n-X]%p*F[Y]%p*F[n-Y]%p;
     z=mod(z+(t%2?-b:b));
    }
    return z;
  });matrix.push({i,j,values});
 }
 return {row,matrix};
}

let checked=0,totalColumns=0,totalRows=0,small=[],bad=[];
for(let q=1;q<=13;q++)for(let residue=0;residue<=4;residue++)for(let d=0;d<=1;d++){
 const n=8*q+residue,s=q+1,A=s-d,P=n-q+d,hi=2*q+3*s-d;
 if(d>q||n<Math.max(7*q+6-2*d,6*q+d+4))continue;
 for(let w=P-2*A;w<hi;w++){
   const a=w+2*A-P+1;if(n>=7*q+2*a+4)continue;
   const v=block(n,q,d,0,w), r=rank(v.matrix.map(x=>x.values));
   checked++;totalColumns+=v.matrix.length;totalRows+=v.row.length;
   const note=[q,residue,d,w,a,v.matrix.length,r];small.push(note);
   if(r!==v.matrix.length)bad.push(note);
 }
}
ck(!bad.length,"genuine modular deficiency: "+JSON.stringify(bad));
const qs=[...new Set(small.map(v=>v[0]))];console.log({checked,totalColumns,totalRows,qs,small});

// Independent polynomial finite-difference certificate in the same exact field.
function poly(roots){let p=[1];for(const r of roots){const q=Array(p.length+1).fill(0);for(let i=0;i<p.length;i++){q[i]=mod(q[i]-r*p[i]);q[i+1]=mod(q[i+1]+p[i]);}p=q;}return p;}
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const cb=(n,k)=>{let c=1;for(let j=1;j<=k;j++)c=mod(c*(n-j+1)*inv(j));return c;};
let differences=0, strips=0;
for(let q=1;q<=14;q++)for(let d=0;d<=Math.min(q,2);d++)for(let z=0;z<8;z++){
 const n=8*q+z,s=q+1,m=n-q,A=s-d,k=n-4*s+d,P=m+d,hi=2*q+3*s-d;
 if(n<Math.max(7*q+6-2*d,6*q+d+4))continue;
 for(let w=P-2*A;w<hi;w++){
  const a=w+2*A-P+1;if(n<7*q+2*a+4)continue;
  for(let ell=a;ell<=2*q+a;ell++){
   const ap=w+2*A-ell,L=m-2*s-2*A+ell, x0=Math.max(0,L-k),x1=Math.min(k,L);
   ck(ap>=3*s-d&&ap<P&&x1-x0+1>=ell+1,"genuine output polynomial rectangle");strips++;
  }
 }
 for(const u of new Set([q,2*q])){
  const g=Math.min(3,A),h=Math.min(2,A),ell=u+g+h;
  const polys=seq(u+1,i=>{const j=u-i;return poly([...seq(i,t=>g+t),...seq(j,t=>m+ell-h-t),...seq(g,t=>n+1+t),...seq(h,t=>ell-q-1-t)]);});
  for(let start=0;start<=u;start+=3)for(let r=0;r<=Math.min(u-start,5);r++){
    const p=Array(ell+1).fill(0);let e=1;
    for(let t=0;t<r;t++)e=mod(e*(m+1+t));
    for(let j=0;j<=r;j++)for(let k=0;k<=ell;k++)p[k]=mod(p[k]+((r-j)%2?-1:1)*cb(r,j)*polys[start+j][k]);
    ck(p.slice(ell-r+1).every(x=>x===0)&&p[ell-r]===e,"binomial moment leading coefficient");differences++;
  }
 }
}
console.log({differences,strips,sparseBound:2});
