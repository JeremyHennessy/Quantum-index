// Independent replay of the exact central exceptions using literal derivative steps.
// Does not use the original closed-form coefficient formula, original prime,
// original column elimination, or the old list of exceptional parameter blocks.
function verify(){
const P=65521,mod=x=>(x%P+P)%P;
const need=(x,m)=>{if(!x)throw Error(m)};
for(let i=2;i*i<=P;i++)need(P%i!==0,"bad new prime");
const inv=x=>{need(x>0,"zero pivot");let a=1,b=x,k=P-2;for(;k;k>>=1,b=b*b%P)if(k&1)a=a*b%P;return a};
const mm=(x,y)=>x*y%P;
function chooseRow(n){
 let row=[1];for(let d=1;d<=n;d++){const r=new Uint32Array(d+1);r[0]=r[d]=1;for(let i=1;i<d;i++)r[i]=(row[i-1]+row[i])%P;row=r}
 return row;
}
function params(q,z,d){
 const n=8*q+z,s=q+1,A=s-d,m=n-q,p=m+d,lo=s+d,top=3*s-d,S=n-4*s+d;
 return {q,z,d,n,s,A,m,p,lo,top,S,out:n-3*s-A};
}
function matrix(b,w){
 const {q,n,s,A,m,p,lo,top,S,out}=b;
 // The source has b=c-frame degrees fixed; the labels are actual exponents.
 const cols=[];
 for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
  const r=w-i-j;
  if(r>=lo&&r<p)cols.push([r,i,j]);
 }
 const rows=[];
 for(let r=top;r<p;r++)for(let x=0;x<=out;x++){
   // x is the actual final X_1 exponent. Its preconstant derivative exponent
   // is x+s; the Y_1 exponent is determined by r+X_1+Y_1=w+m.
   const Y=w+m-r-(x+s),yout=Y-s;
   if(yout>=0&&yout<=out)rows.push([r,x,x+s,Y]);
 }
 const table=rows.map(()=>new Uint32Array(cols.length)),Cx=chooseRow(m),N=n+1;
 const fall=(a,k)=>{let f=1;for(let j=0;j<k;j++)f=mm(f,a-j);return f};
 const post=Array.from({length:n+1},(_,x)=>x>=s&&n-A-x>=2*s?mm(fall(x,s),fall(n-A-x,2*s)):0);
 for(let h=0;h<cols.length;h++){
   const [r,i,j]=cols[h],R=Math.min(2*A,p-1-r),S0=(R+1)*N;
   let H=new Uint32Array(S0),G=new Uint32Array(S0);
   for(let t=0;t<=m;t++)H[i+t]=(t%2?P-Cx[t]:Cx[t]);
   let DX=n,DY=n;
   for(const X of [true,false])for(let k=0;k<A;k++){
    G.fill(0); 
    for(let ell=0;ell<=R;ell++)for(let x=0;x<=DX;x++){
      const at=ell*N+x,y=w+m-(r+ell)-x,val=H[at];if(!val)continue;
      need(y>=0&&y<=DY,"invalid monomial before derivative");
      const ene=X?x:y,deg=X?DX:DY;
      if(deg>ene)G[at]=(G[at]+mm(val,deg-ene))%P;
      if(ene&&ell<R){
        const j=at+N-(X?1:0);G[j]=(G[j]+mm(val,ene))%P;
      }
    }
    if(X)DX--;else DY--;
    [H,G]=[G,H];
   }
   for(let l=0;l<rows.length;l++){
     const [ra,x,X,Y]=rows[l],ell=ra-r;
     if(ell>=0&&ell<=R)table[l][h]=mm(mm(H[ell*N+X],post[X]),post[Y]);
   }
 }
 return {rows,cols,table};
}
function pivotMinor(table,n){
 // Pivot by rows, tracking the chosen original row indices and determinant.
 let det=1;const indices=table.map((_,i)=>i);
 for(let j=0;j<n;j++){
  let r=j;while(r<table.length&&!table[r][j])r++;
  if(r===table.length)return {rank:j,det:0,rows:indices.slice(0,j)};
  [table[r],table[j]]=[table[j],table[r]];[indices[r],indices[j]]=[indices[j],indices[r]];
  // Output is determinant in the recorded pivot order, not sorted original order.
  const v=table[j][j],den=inv(v),pivot=table[j];det=mm(det,v);
  for(let r=j+1;r<table.length;r++){
    const row=table[r],a=mm(row[j],den);if(!a)continue;
    for(let k=j;k<n;k++)row[k]=mod(row[k]-a*pivot[k]);
  }
 }
 return {rank:n,det,rows:indices.slice(0,n)};
}
const blocks=[];let rowCount=0,columnCount=0,entryCount=0,denominatorCheck=0;
for(let q=1;q<14;q++)for(let z=0;z<8;z++)for(let d=0;d<=q;d++){
 const b=params(q,z,d),{n,s,A,p,top}=b;
 if(n<Math.max(7*q+6-2*d,6*q+d+4))continue;
 for(let w=p-2*A;w<top+2*q;w++){
   const a=w+2*A-p+1;if(n>=7*q+2*a+4)continue;
   const B=matrix(b,w),v=pivotMinor(B.table,B.cols.length);
   need(v.rank===B.cols.length&&v.det>0,"new prime rank failure");
   need(new Set(v.rows).size===B.cols.length,"row witness not square");
   blocks.push({q,z,d,w,a,cols:B.cols.length,rows:B.rows.length,det:v.det,pivotRows:v.rows});
   rowCount+=B.rows.length;columnCount+=B.cols.length;entryCount+=B.rows.length*B.cols.length;
 }
}
// Algebraic enumeration of the strip and degree conditions on the full range of
// indexing, independently of the 42-block run. Zero exceptions beyond q=13.
for(let q=1;q<=200;q++)for(let z=0;z<8;z++)for(const d of new Set([0,1,2,q].filter(x=>x<=q))){
 const {n,s,A,m,p,lo,top,S}=params(q,z,d);
 if(n<Math.max(7*q+6-2*d,6*q+d+4))continue;
 const h=Math.max(0,top+2*q-(p-2*A));
 need(h===Math.max(0,5-z-4*d),"unpaid weight arithmetic");
 for(let a=1;a<=h;a++){
   if(q>=14)need(n>=7*q+2*a+4,"missing large-q strip");
   if(n<7*q+2*a+4)continue;
   const w=p-2*A+a-1;
   for(let ell=a;ell<=2*q+a;ell++){
    const r=w+2*A-ell,L=m-2*s-2*A+ell,x0=Math.max(0,L-S),x1=Math.min(S,L);
    need(r>=top&&r<p&&x1-x0+1>=ell+1,"not a full genuine row strip");
    need(x0+s>=1&&x1+s+A<=n,"outside differentiation floor");
    denominatorCheck++;
   }
 }
}
need(blocks.length===42&&rowCount===20402&&columnCount===2993,"different physical exceptions");
return {status:"PASS",prime:P,blocks,rowCount,columnCount,entryCount,denominatorCheck};
}

console.log(JSON.stringify(verify()));
