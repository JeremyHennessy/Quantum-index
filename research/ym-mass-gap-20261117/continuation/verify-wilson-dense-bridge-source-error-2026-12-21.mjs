// Exact integer fixtures. No Wilson integration or external referee.
let n=0;const ck=x=>{if(!x)throw Error("fixture "+n);++n};
const pw=(x,p)=>x**BigInt(p);
for(let aa=2;aa<24;aa++)for(let bb=1;bb<aa;bb++)for(let l=0;l<8;l++)for(let t=0;t<5;t++){
 const a=BigInt(aa),b=BigInt(bb),k=2*l+1,N=2*k+t;
 const D=BigInt(2+((aa+bb+l)%9));const B=pw(a*b,l)*D;
 const w=pw(a,N),coeffn=(a+b)**2n,coeffd=4n*b*b*a*a;
 // Original-midpoint source norm vs exact lifted norm.
 ck(w*coeffn*D*D*pw(a*b,2*l)===w*coeffn*B*B);
 // Cancellation of common energy anchor and precise r-only weight.
 const en=w*coeffn*B*B,ed=coeffd*pw(a*b,2*l);
 const rn=pw(a,N-2*k)*B*B*coeffn*pw(a,k-1),rd=4n*pw(b,k+1);
 ck(en*rd===rn*ed);
 ck(rn*pw(b,k+1)<=rd*pw(a,N-2*k)*B*B*pw(a,k+1));
 ck((rn*(pw(a,N)-pw(b,N)))*pw(a,N)<=rn*pw(a,N)*pw(a,N));
}
const from=(d,fn)=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>fn(i,j)));
const mm=(a,b)=>from(a.length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0n));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
const tp=(A,p)=>{let R=from(A.length,(i,j)=>BigInt(i===j));for(let i=0;i<p;i++)R=mm(R,A);return R};
for(let seed=0;seed<320;seed++)for(let k=1;k<5;k++){
 const m=3, T=from(m,(i,j)=>BigInt(5+(i===j?7+i:0)+((i+j+seed)%5)));
 const H=tp(T,k),Tgap=tp(T,seed%6);
 // Weighted block children need not be independent between blocks.
 const elt=(i,j,b)=>BigInt(((i+j+seed+b*3)%11)-5);
 const E=from(m,(i,j)=>H[i][j]*(elt(i,j,0)+elt(i,j,1))); // all child probabilities = 1/2
 let c=0n,p=0n,q=0n,qp=0n;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let z=0;z<m;z++)for(let x=0;x<2;x++)for(let y=0;y<2;y++){
  const v=H[i][j]*H[j][z]*Tgap[z][i];
  c+=v*elt(i,j,x)*elt(j,z,y);p+=v;q+=v*elt(i,j,x)**2n;qp+=v*elt(j,z,y)**2n;
 }
 ck(c===tr(mm(mm(E,E),Tgap)));ck(p===4n*tr(tp(T,2*k+seed%6)));
 ck(q===qp);ck(c>=0n&&c<=q);ck(q<=25n*p);
}
console.log(n+" exact integer checks passed");
