// Paper II central boundary controls (no dependencies; exact prime arithmetic).
const p=10007, ck=(x,m)=>{if(!x)throw new Error(m)}, mod=x=>((x%p)+p)%p;
const inv=x=>{ck(x!==0,"inverse");let n=p-2,r=1;while(n){if(n&1)r=r*x%p;x=x*x%p;n>>=1}return r};
function counted(h){let t=0,d=0;for(let e=1;e<=h;e++){const k=Math.min(e,h+1-e);t+=k*(k+1)/2;d+=Math.ceil(k/2)}return [t,d]}
ck(JSON.stringify(Array.from({length:6},(_,i)=>counted(i)))==="[[0,0],[1,1],[2,2],[5,3],[8,4],[14,6]]","quarter cap");
let margins=0, parities=0;
for(let q=1;q<=36;q++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++)for(let z=0;z<=7;z++){
 const n=8*q+z;if(n<Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4))continue;
 const s=q+1,A=s-d,B=s-e,P=n-q+d,h=Math.max(0,8*q+5-n-4*d);
 ck(h<=q-1&&h<=5,"admitted central range");
 const hi=2*q+3*s-d;
 for(let w=P-2*A;w<hi;w++){
  const a=w+2*A-P+1,b=hi-w,k=Math.min(a,b);
  ck(a+b===h+1&&k<=q,"corner width");
  for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const u=i+j,r=w-u;if(r<s+d||r>=P)continue;
   if(u>=a)ck(r+2*A>=3*s-d&&r+2*A<P,"bottom pivot row");
   if(u<=2*q-b)ck(r>=3*s-d&&r<P,"top pivot row");
   ck(n-q>=2*Math.max(s+A,s+B)&&n-q>=2*(A+s+B),"path rows fit");
  }
  let T=0,D=0;for(let i=0;i<=q;i++)for(let j=0;j<=q;j++)if(i+j<k){T++;D+=i===j?1:0}
  ck(T===k*(k+1)/2&&D===Math.ceil(k/2),"parity count");parities++;
 }
 margins++;
}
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
let modular=0,nested=0,unpaid=[];
for(let q=2;q<=8;q++)for(let z=0;z<=4;z++)for(let d=0;d<=Math.min(q,1);d++){
 const n=8*q+z;if(n<Math.max(7*q+6-2*d,6*q+Math.max(d,q)+4))continue;
 const s=q+1,A=s-d,P=n-q+d,hi=2*q+3*s-d;
 for(let w=P-2*A;w<hi;w++){
  const low=w+2*A-P+1,high=hi-w;
  const a=block(n,q,d,0,w),b=block(n,q,d,q,w), rowsBig=new Map(b.row.map((z,j)=>[z.join(),j]));
  for(const [k,row] of a.row.entries()){
   const ix=rowsBig.get(row.join());ck(ix!==undefined,"untaller row present");
   for(let j=0;j<a.matrix.length;j++)ck(a.matrix[j].values[k]===b.matrix[j].values[ix],"same entry after row rescaling");
  }
  nested++;
  const tailFree=[a.matrix.filter(c=>c.i+c.j>=low),a.matrix.filter(c=>c.i+c.j<=2*q-high)];
  for(const kept of tailFree)ck(rank(kept.map(c=>c.values))===kept.length,"each analytic pivot persists");
  const r=rank(a.matrix.map(c=>c.values));
  if(r!==a.matrix.length)unpaid.push({n,q,d,w,missing:a.matrix.length-r});
  modular++;
 }
}
console.log({margins,parities,modular,nested,unpaid,quarterCaps:Array.from({length:6},(_,i)=>counted(i))});
