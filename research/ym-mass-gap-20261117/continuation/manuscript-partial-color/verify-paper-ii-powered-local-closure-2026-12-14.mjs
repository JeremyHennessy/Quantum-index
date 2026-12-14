// Exact powered-localization certificate for the 37 added literal-quarter inputs.
// Usage: node verify-paper-ii-powered-local-closure-2026-12-14.mjs 65521 sectors
//        node verify-paper-ii-powered-local-closure-2026-12-14.mjs 10007 unsplit
const [,,pArg="65521",mode="sectors"]=process.argv;
const p=Number(pArg),ok=(x,m)=>{if(!x)throw Error(m);};
ok([10007,65521].includes(p)&&["sectors","unsplit"].includes(mode),"choose a supported prime and rank mode");

function makeP0(p){
const mod=x=>{let a=x%p;return a<0?a+p:a},mul=(a,b)=>(Math.imul(a,b)>>>0)%p;
function inv(x){let n=p-2,z=1;while(n){if(n&1)z=mul(z,x);x=mul(x,x);n>>=1}return z;}
function stats(q,n,delta,eps){
 const s=q+1,A=s-delta,B=s-eps,m=n-q,P=m+delta,d=n-A-2*s-B,da=n+2*delta;
 ok(d>=0&&P>0,"chart parameters");
 const C=Array.from({length:n+1},()=>Array(n+1).fill(0));C[0][0]=1;
 for(let a=1;a<=n;a++){C[a][0]=1;for(let b=1;b<=a;b++)C[a][b]=mod(C[a-1][b-1]+C[a-1][b]);}
 const F=Array.from({length:n+1},()=>Array(n+1).fill(0));
 for(let a=0;a<=n;a++){F[a][0]=1;for(let b=1;b<=a;b++)F[a][b]=mul(F[a][b-1],a+1-b);}
 const blocks=[];
 let total=0,totalRank=0,totalRows=0;
 for(let w=0;w<=da+2*q;w++){
  const Piv=new Map;let nCol=0,raw=new Set;
  for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const r=w-i-j;if(r<0||r>=P||da-r<0||da-r>=P)continue;
   const col=new Map;nCol++;
   for(let k=0;k<=m;k++){
    const ka=i+k,kb=j+m-k,coeff=k&1?p-C[m][k]:C[m][k];
    for(let x=0;x<=A;x++){
     const X=ka-s-x;if(X<0||X>d)continue;
     const ax=mul(C[A][x],mul(F[ka][s+x],F[n-ka][s+B+A-x]));if(!ax)continue;
     for(let y=0;y<=A;y++){
      const Y=kb-s-y,u=r+x+y;if(Y<0||Y>d||u<0||u>=P||da+2*A-u<0||da+2*A-u>=P)continue;
      ok(X+Y+u===w+m-2*s,"output grade drift");
      const by=mul(C[A][y],mul(F[kb][s+y],F[n-kb][s+B+A-y]));if(!by)continue;
      const key=X*(d+1)+Y,z=mod((col.get(key)||0)+mul(mul(coeff,ax),by));if(z)col.set(key,z);else col.delete(key);
     }
    }
   }
   for(const k of col.keys())raw.add(k);
   while(col.size){
    let k=-1;for(const j of col.keys())if(j>k)k=j;
    if(!Piv.has(k)){const a=inv(col.get(k));for(const [j,v] of col)col.set(j,mul(a,v));Piv.set(k,col);break;}
    const f=col.get(k);for(const [j,v] of Piv.get(k)){let c=mod((col.get(j)||0)-mul(f,v));if(c)col.set(j,c);else col.delete(j);}
   }
  }
  if(nCol)blocks.push([w,nCol,raw.size,Piv.size]);
  total+=nCol;totalRank+=Piv.size;totalRows+=raw.size;
 }
 ok(total===(q+1)**2*(2*P-da-1),"input grade count");
 return {q,n,delta,eps,columns:total,rows:totalRows,rank:totalRank,deficit:total-totalRank,badBlocks:blocks.filter(x=>x[1]!==x[3])};
}

return stats;}
function makeRichP0(p){
const mod=x=>{let a=x%p;return a<0?a+p:a},mul=(a,b)=>(Math.imul(a,b)>>>0)%p;
function inv(x){let n=p-2,z=1;while(n){if(n&1)z=mul(z,x);x=mul(x,x);n>>=1}return z;}
function stats(q,n,delta,eps){
 const s=q+1,A=s-delta,B=s-eps,m=n-q,P=m+delta,d=n-A-2*s-B,da=n+2*delta,kOut=da+2*A;
 const C=Array.from({length:n+1},()=>Array(n+1).fill(0));C[0][0]=1;
 for(let a=1;a<=n;a++){C[a][0]=1;for(let b=1;b<=a;b++)C[a][b]=mod(C[a-1][b-1]+C[a-1][b]);}
 const F=Array.from({length:n+1},()=>Array(n+1).fill(0));
 for(let a=0;a<=n;a++){F[a][0]=1;for(let b=1;b<=a;b++)F[a][b]=mul(F[a][b-1],a+1-b);}
 const compiled=Array.from({length:n+1},(_,k)=>{
  const B=[];
  for(let x=0;x<=A;x++)for(let y=0;y<=s-eps;y++){
   const j=k-s-x-y;if(j<0||j>d)continue;
   const prod=mul(mul(C[A][x],C[s-eps][y]),mul(F[k][s+x+y],F[n-k][s+A+s-eps-x-y]));
   if(prod)B.push([x,j,prod]);
  }
  return B;
 });
 const piv=new Map,rows=new Set;
 let count=0;
 for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
  const master=new Map;
  for(let k=0;k<=m;k++){
   const c=(k&1)?p-C[m][k]:C[m][k];
   for(const [x,X,ax] of compiled[i+k])for(const [y,Y,by] of compiled[j+m-k]){
    const ix=(X*(d+1)+Y)*(2*A+1)+x+y,z=mod((master.get(ix)||0)+mul(c,mul(ax,by)));
    if(z)master.set(ix,z);else master.delete(ix);
   }
  }
  for(let r=Math.max(0,da-P+1);r<=Math.min(P-1,da);r++){
   const col=new Map;count++;
   for(const [key,c] of master){
    const XY=Math.floor(key/(2*A+1)),u=r+(key%(2*A+1));if(u>=P||kOut-u>=P)continue;
    const j=XY*P+u;
    ok(!col.has(j),"charted P0 row collision");col.set(j,c);rows.add(j);
   }
   while(col.size){
    let k=-1;for(const j of col.keys())if(j>k)k=j;
    if(!piv.has(k)){const a=inv(col.get(k));for(const [j,v] of col)col.set(j,mul(a,v));piv.set(k,col);break;}
    const f=col.get(k);for(const [j,v] of piv.get(k)){const c=mod((col.get(j)||0)-mul(f,v));if(c)col.set(j,c);else col.delete(j);}
   }
  }
 }
 ok(count===(q+1)**2*(2*P-da-1),"input grade count");
 return {q,n,delta,eps,columns:count,rows:rows.size,rank:piv.size,deficit:count-piv.size};
}

return stats;}
function makeP1Sectors(p){
const mod=x=>{let a=x%p;return a<0?a+p:a},mul=(a,b)=>(Math.imul(a,b)>>>0)%p;
function inv(x){let n=p-2,z=1;while(n){if(n&1)z=mul(z,x);x=mul(x,x);n>>=1}return z;}
function packedElimination(p,size){
 const cap=(size+31)&~31, values=new Uint16Array(cap), flags=new Uint32Array(cap>>>5), piv=new Map();
 return {
  rank:()=>piv.size,
  insert(raw){
   let hi=-1;
   for(const [i,v] of raw){values[i]=v;flags[i>>>5]|=1<<(i&31);hi=Math.max(hi,i>>>5);}
   while(hi>=0){
    const ft=flags[hi];if(!ft){hi--;continue;}
    const k=hi*32+31-Math.clz32(ft),f=values[k],row=piv.get(k);
    if(!row){const is=[],vs=[],iv=inv(f);
     for(let b=hi;b>=0;b--){let mask=flags[b];while(mask){const bit=mask&-mask,i=b*32+31-Math.clz32(bit);is.push(i);vs.push(mul(values[i],iv));values[i]=0;mask^=bit;}
      flags[b]=0;}
     piv.set(k,[Uint16Array.from(is),Uint16Array.from(vs)]);return;
    }
    const [is,vs]=row;
    for(let r=0;r<is.length;r++){const i=is[r],old=values[i],sub=mul(f,vs[r]),u=old-sub+(old<sub?p:0);values[i]=u;if(u)flags[i>>>5]|=1<<(i&31);else flags[i>>>5]&=~(1<<(i&31));}
   }
  }
 };
}
function stats(q,n,delta,eps){
 const s=q+1,A=s-delta,B=s-eps,t=A+2*s,m=n-q,P=m+delta,d=n-t-B;
 ok(d>=0&&P>0,"chart parameters");
 const C=Array.from({length:n+1},()=>Array(n+1).fill(0));C[0][0]=1;
 for(let a=1;a<=n;a++){C[a][0]=1;for(let b=1;b<=a;b++)C[a][b]=mod(C[a-1][b-1]+C[a-1][b]);}
 const F=Array.from({length:n+1},()=>Array(n+1).fill(0));
 for(let a=0;a<=n;a++){F[a][0]=1;for(let b=1;b<=a;b++)F[a][b]=mul(F[a][b-1],a+1-b);}
 const G=Array.from({length:2*s+1},(_,x)=>Array.from({length:2*s+1},(_,y)=>{
  let v=Array(x+y+1).fill(0);
  for(let a=Math.max(0,x-s);a<=Math.min(s,x);a++)for(let b=Math.max(0,y-s);b<=Math.min(s,y);b++)
    v[a+b]=mod(v[a+b]+mul(mul(C[s][a],C[s][x-a]),mul(C[s][b],C[s][y-b])));
  return v;
 }));
 const dOut=2*n+delta-eps-2*B;
 const size=(d+1)**2*P;ok(size<65536,'packed key limit');const Sig=[[1,1],[-1,1],[1,-1],[-1,-1]], Pivs=Sig.map(()=>packedElimination(p,size)),sectorCols=[0,0,0,0];let nCol=0,nz=0,nonzeroRows=new Set;
 const cx=(k,x)=>mul(F[k][B+x],F[n-k][t-x]);
 for(let i=0;i<=q;i++)for(let j=i;j<=q;j++){
  const R=n+q+delta-eps-i-j;
  const kernels=new Map;
  for(let k=0;k<=m;k++){
   let a=i+k,b=j+m-k,z=(k&1)?p-C[m][k]:C[m][k];
   for(let x=0;x<=2*s;x++) {
    const X=a-B-x,ax=cx(a,x);if(X<0||X>d||!ax)continue;
    for(let y=0;y<=2*s;y++){
      const Y=b-B-y,by=cx(b,y);if(Y<0||Y>d||!by)continue;
      ok(X+Y+R+x+y===dOut,"wrong output weight");
      const coef=mul(mul(z,ax),by),v=G[x][y],key=X*(d+1)+Y;
      if(!kernels.has(key))kernels.set(key,Array(4*s+1).fill(0));
      const row=kernels.get(key);
      for(let u=0;u<v.length;u++)row[u]=mod(row[u]+mul(coef,v[u]));
    }
   }
  }
  for(let u=Math.max(0,R-P+1);u<=Math.min(P-1,Math.floor(R/2));u++){
   nCol++;const C=new Map;
   for(const [xy,v] of kernels){const X=Math.floor(xy/(d+1)),Y=xy%(d+1),deg=dOut-X-Y;
    for(let l=0;l<v.length;l++)if(v[l]){
      let U=u+l,V=deg-U;
      if(U<0||V<0||U>=P||V>=P)continue;
      const key=xy*P+U;
      ok(!C.has(key),"duplicate accumulated row");
      C.set(key,v[l]);nonzeroRows.add(key);nz++;
    }
   }
   for(let a=0;a<4;a++){
    const [sx,su]=Sig[a];if(i===j&&sx===-1 || u===R-u&&su===-1)continue;
    sectorCols[a]++;const tx=(m&1)?-sx:sx,row=new Map;
    for(const [ix,v] of C){
     let Q=Math.floor(ix/P),U=ix%P,X=Math.floor(Q/(d+1)),Y=Q%(d+1),V=dOut-X-Y-U,sgn=1;
     if(X===Y&&tx===-1 || U===V&&su===-1)continue;
     if(X>Y){[X,Y]=[Y,X];sgn*=tx;}
     if(U>V){[U,V]=[V,U];sgn*=su;}
     const k=(X*(d+1)+Y)*P+U,w=mod((row.get(k)||0)+sgn*v);
     if(w)row.set(k,w);else row.delete(k);
    }
    Pivs[a].insert(row);
   }
  }
 }
 const h=2*t-m;
 const residues=Array.from({length:2*q+1},(_,u)=>Math.max(0,Math.min(u+1,2*q-u+1)-Math.max(0,2*q-h-u+1))).reduce((a,b)=>a+b,0);
 const ranks=Pivs.map(P=>P.rank()),columns=sectorCols.reduce((a,b)=>a+b,0),rank=ranks.reduce((a,b)=>a+b,0);
 let count=0;for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){const R=n+q+delta-eps-i-j;count+=Math.max(0,Math.min(P-1,R)-Math.max(0,R-P+1)+1);}
 ok(count===columns,"sector column inventory mismatch");
 return {q,n,delta,eps,P,h,residues,columns,rank,deficit:columns-rank,sectorCols,sectorRanks:ranks};
}

return stats;}
function makeP1Unsplit(p){
const mod=x=>{let a=x%p;return a<0?a+p:a},mul=(a,b)=>(Math.imul(a,b)>>>0)%p;
function inv(x){let n=p-2,z=1;while(n){if(n&1)z=mul(z,x);x=mul(x,x);n>>=1}return z;}
function packedElimination(p,size){
 const cap=(size+31)&~31, values=new Uint16Array(cap), flags=new Uint32Array(cap>>>5), piv=new Map();
 return {
  rank:()=>piv.size,
  insert(raw){
   let hi=-1;
   for(const [i,v] of raw){values[i]=v;flags[i>>>5]|=1<<(i&31);hi=Math.max(hi,i>>>5);}
   while(hi>=0){
    const ft=flags[hi];if(!ft){hi--;continue;}
    const k=hi*32+31-Math.clz32(ft),f=values[k],row=piv.get(k);
    if(!row){const is=[],vs=[],iv=inv(f);
     for(let b=hi;b>=0;b--){let mask=flags[b];while(mask){const bit=mask&-mask,i=b*32+31-Math.clz32(bit);is.push(i);vs.push(mul(values[i],iv));values[i]=0;mask^=bit;}
      flags[b]=0;}
     piv.set(k,[Uint16Array.from(is),Uint16Array.from(vs)]);return;
    }
    const [is,vs]=row;
    for(let r=0;r<is.length;r++){const i=is[r],old=values[i],sub=mul(f,vs[r]),u=old-sub+(old<sub?p:0);values[i]=u;if(u)flags[i>>>5]|=1<<(i&31);else flags[i>>>5]&=~(1<<(i&31));}
   }
  }
 };
}
function stats(q,n,delta,eps){
 const s=q+1,A=s-delta,B=s-eps,t=A+2*s,m=n-q,P=m+delta,d=n-t-B;
 ok(d>=0&&P>0,"chart parameters");
 const C=Array.from({length:n+1},()=>Array(n+1).fill(0));C[0][0]=1;
 for(let a=1;a<=n;a++){C[a][0]=1;for(let b=1;b<=a;b++)C[a][b]=mod(C[a-1][b-1]+C[a-1][b]);}
 const F=Array.from({length:n+1},()=>Array(n+1).fill(0));
 for(let a=0;a<=n;a++){F[a][0]=1;for(let b=1;b<=a;b++)F[a][b]=mul(F[a][b-1],a+1-b);}
 const G=Array.from({length:2*s+1},(_,x)=>Array.from({length:2*s+1},(_,y)=>{
  let v=Array(x+y+1).fill(0);
  for(let a=Math.max(0,x-s);a<=Math.min(s,x);a++)for(let b=Math.max(0,y-s);b<=Math.min(s,y);b++)
    v[a+b]=mod(v[a+b]+mul(mul(C[s][a],C[s][x-a]),mul(C[s][b],C[s][y-b])));
  return v;
 }));
 const dOut=2*n+delta-eps-2*B;
 const size=(d+1)**2*P;ok(size<65536,'packed key limit');const Piv=packedElimination(p,size);let nCol=0,nz=0,nonzeroRows=new Set;
 const cx=(k,x)=>mul(F[k][B+x],F[n-k][t-x]);
 for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
  const R=n+q+delta-eps-i-j;
  const kernels=new Map;
  for(let k=0;k<=m;k++){
   let a=i+k,b=j+m-k,z=(k&1)?p-C[m][k]:C[m][k];
   for(let x=0;x<=2*s;x++) {
    const X=a-B-x,ax=cx(a,x);if(X<0||X>d||!ax)continue;
    for(let y=0;y<=2*s;y++){
      const Y=b-B-y,by=cx(b,y);if(Y<0||Y>d||!by)continue;
      ok(X+Y+R+x+y===dOut,"wrong output weight");
      const coef=mul(mul(z,ax),by),v=G[x][y],key=X*(d+1)+Y;
      if(!kernels.has(key))kernels.set(key,Array(4*s+1).fill(0));
      const row=kernels.get(key);
      for(let u=0;u<v.length;u++)row[u]=mod(row[u]+mul(coef,v[u]));
    }
   }
  }
  for(let u=Math.max(0,R-P+1);u<=Math.min(P-1,R);u++){
   nCol++;const C=new Map;
   for(const [xy,v] of kernels){const X=Math.floor(xy/(d+1)),Y=xy%(d+1),deg=dOut-X-Y;
    for(let l=0;l<v.length;l++)if(v[l]){
      let U=u+l,V=deg-U;
      if(U<0||V<0||U>=P||V>=P)continue;
      const key=xy*P+U;
      ok(!C.has(key),"duplicate accumulated row");
      C.set(key,v[l]);nonzeroRows.add(key);nz++;
    }
   }
   Piv.insert(C);
  }
 }
 const h=2*t-m;
 const residues=Array.from({length:2*q+1},(_,u)=>Math.max(0,Math.min(u+1,2*q-u+1)-Math.max(0,2*q-h-u+1))).reduce((a,b)=>a+b,0);
 return {q,n,delta,eps,P,h,residues,columns:nCol,rows:nonzeroRows.size,nonzero:nz,rank:Piv.rank(),deficit:nCol-Piv.rank()};
}

return stats;}
const p0=makeP0(p),p0rich=makeRichP0(p),p1=mode==='sectors'?makeP1Sectors(p):makeP1Unsplit(p);

const out=[];
for(let q=3;q<=5;q++)for(let n=8*q;n<8*q+8;n++)for(let delta=0;delta<=q;delta++)for(let eps=0;eps<=q;eps++){
 if(n>=Math.max(7*q+6-2*delta,6*q+Math.max(delta,eps)+4))continue;
 const q0=q+1,A=q0-delta,B=q0-eps,m=n-q,P=m+delta,t0=q-eps,e=n+1-(A+2*q0+B);
 ok(2*m>n+2*q&&e>Math.max(q+delta,q+eps,q+t0)&&A+2*q0+B<n+1,"two-star/intersection guards");
 ok(n-(2*q0+B)>=q+delta+2*A&&n-(q0+B)>=q-delta+2*q0&&q+delta+2*A<P,"moving chord guards");
 for(let j=delta;j<=q;j++)ok(2*q0-2<n-j+eps&&2*(m+eps)>n+j+eps&&j-eps<=q0+B,"complementary chart guards");
 for(let j=1;j<=t0;j++)ok(n<2*m-B&&n+2*eps+q-delta+2*j<2*(m+eps)-q0,"collision descent guards");
 ok(n+q+delta-eps<2*P-2,"invariant normal degree would meet free socle");
 const w=p1(q,n,delta,eps),s=p0(q,n,delta,eps),g=s.deficit?p0rich(q,n,delta,eps):null;
 ok(w.columns===w.rank,"weighted P1 not saturated (do not infer a counterexample)");
 ok((g??s).columns===(g??s).rank,"weighted P0 not saturated (do not infer a counterexample)");
 const row={q,n,delta,eps,p1:w,p0special:s,p0rich:g};
 console.log(JSON.stringify(row));out.push(row);
}
ok(out.length===37&&[3,4,5].map(q=>out.filter(x=>x.q===q).length).join(",")==="21,10,6","literal omission inventory");
ok(out.filter(x=>x.p0rich).length===8,"P0 specialization inventory");
console.log(JSON.stringify({certified:out.length,prime:p,mode,p1Columns:out.reduce((n,x)=>n+x.p1.columns,0),p0Columns:out.reduce((n,x)=>n+x.p0special.columns,0),p0Generic:out.filter(x=>x.p0rich).length}));
