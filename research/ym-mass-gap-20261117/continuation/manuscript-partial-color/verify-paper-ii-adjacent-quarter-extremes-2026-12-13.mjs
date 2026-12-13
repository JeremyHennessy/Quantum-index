// Node >=18. Reproduce row strips, exact minors, and a distinct row-oriented
// modular assembly of the specialized coefficient matrix, not of physical energies.
const ck=(p,x)=>{if(!p)throw Error(x);};
function B(n,z){if(z<0||z>n)return 0n;let b=1n;for(let j=1;j<=z;j++)b=b*BigInt(n-j+1)/BigInt(j);return b;}
function det(m,t,k){
 const a=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>B(m,t+i-j)));let d=1n;
 for(let i=0;i<k-1;i++){const x=a[i][i];ck(x>0n,"positive leading minor");for(let j=i+1;j<k;j++)for(let k0=i+1;k0<k;k0++){const z=x*a[j][k0]-a[j][i]*a[i][k0];ck(z%d===0n,"exact serial minor");a[j][k0]=z/d;}d=x;}
 return a.at(-1).at(-1);
}
let strips=0,adverse=0,minors=0;
for(let q=0;q<=80;q++)for(const n of new Set([7*q+6,8*q,8*q+1,8*q+2,8*q+3,8*q+4,8*q+5,8*q+6,9*q+8])){
 if(n<7*q+6)continue;
 const s=q+1,m=n-q;let gap=0,grayCols=0;
 for(let w=s;w<=m-1+2*q;w++){
  const mode=w<=m-2*s-1?1:w>=2*q+3*s?0:-1;
  const lo=Math.max(0,w-m+1),hi=Math.min(2*q,w-s);
  if(mode<0){gap++;for(let u=lo;u<=hi;u++)grayCols+=1+Math.min(u,2*q-u);continue;}
  const shift=mode?2*s:0,t=mode?2*s:3*s;
  ck(t<=m-t,"paired determinant pivot shift");
  for(let u=lo;u<=hi;u++){
   const r=w-u+shift;ck(r>=3*s&&r<m,"retained quotient exponent");
   const i0=Math.max(0,u-q),i1=Math.min(q,u);
   const xmin=mode?2*s:s,xmax=mode?n-2*s:n-3*s;
   ck(i0+t>=xmin&&i1+t<=xmax&&u-i1+m-t>=xmin&&u-i0+m-t<=xmax,"all selected X,Y rows");
   strips++;
  }
 }
 const h=Math.max(0,8*q+5-n);ck(gap===h&&grayCols===h*(q+1)**2,"exact gray strip size");
 if(h)adverse++;
 if(q<=14)for(const t of [2*s,3*s])for(let j=1;j<=q+1;j++){ck(det(m,t,j)>0n,"nonzero complete minor");minors++;}
}
const p=65521,M=x=>{const y=x%p;return y<0?y+p:y;};
function iv(y){let z=1;for(let a=p-2;a;a>>=1,y=y*y%p)if(a&1)z=z*y%p;return z;}
function actual(n,q,onlyGray=false){
 const s=q+1,m=n-q,k=n-4*s,F=[1],I=[1];for(let j=1;j<=n;j++){F[j]=F[j-1]*j%p;I[j]=iv(F[j]);}
 const C=(a,b)=>b<0||b>a?0:F[a]*I[b]%p*I[a-b]%p;
 let cols=0,rank=0;const bad=[];
 for(let w=s;w<=m-1+2*q;w++){
  if(onlyGray&&(w<m-2*s||w>=2*q+3*s))continue;
  const row=[];for(let ap=3*s;ap<m;ap++){const L=w+m-2*s-ap;for(let x=Math.max(0,L-k);x<=Math.min(k,L);x++)row.push([ap,x,L-x]);}
  const piv=new Map();let cw=0;
  for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const r=w-i-j;if(r<s||r>=m)continue;cw++;cols++;
   const v=Int32Array.from(row,([ap,x,y])=>{
    const d=ap-r;if(d<0||d>2*s)return 0;
    let z=0;for(let h=Math.max(0,d-s);h<=Math.min(s,d);h++){
     const X=x+s+h,Y=y+s+d-h,t=X-i;
     const b=C(m,t)*C(s,h)%p*C(s,d-h)%p*F[X]%p*F[n-X]%p*F[Y]%p*F[n-Y]%p;
     z=M(z+(t%2?-b:b));
    }return z;
   });
   for(let l=0;l<v.length;l++){
    const c=v[l];if(!c)continue;const pp=piv.get(l);
    if(pp){for(let h=l;h<v.length;h++)v[h]=M(v[h]-c*pp[h]);}
    else{const d=iv(c);ck(d*c%p===1,"modular inverse");for(let h=l;h<v.length;h++)v[h]=v[h]*d%p;piv.set(l,v);break;}
   }
  }
  rank+=piv.size;if(cw!==piv.size)bad.push([w,cw-piv.size]);
 }
 return {n,q,onlyGray,cols,rank,bad};
}
const full=[[12,1],[13,1],[19,2],[20,2],[27,3],[34,4],[45,5],[53,6]].map(([n,q])=>actual(n,q));
ck(full[0].cols-full[0].rank===6&&full[2].cols-full[2].rank===12,"actual lower-degree specialization failure");
ck(full.filter(x=>x.n>=7*x.q+6).every(x=>!x.bad.length),"direct whole matrix check");
const quarter=[6,7,8,9,10,11,12].flatMap(q=>Array.from({length:5},(_,r)=>actual(8*q+r,q,true)));
ck(quarter.every(x=>!x.bad.length),"direct sampled missing rows; not a universal argument");
const D=n=>((n+1)**3+n+1)/2,R=(n,q)=>(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=q=>(q+1)**2+q*(q+1)*(2*q+1)/3,F=(n,q)=>11*R(n,q)-22*J(q)+4*D(q);
for(let q=2;q<=120;q++)for(let r=0;r<8;r++){const n=8*q+r;ck(F(n,q)-F(n,q-1)===11*(n+1)*(2*q+1)-109*q*(q+1)/2-18,"cutoff squeeze exact polynomial");}
ck(1536-419===1117&&11*45-22*4+12===419,"quarter cubic and fraction");
console.log(JSON.stringify({strips,minors,adverse,full,quarter,quarterNumerator:1117,quarterDenominator:1536}));
