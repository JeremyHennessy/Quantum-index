const A=(x,m)=>{if(!x)throw Error(m)},id=Array.from({length:6},(_,i)=>i);
const f=(a,n)=>n===0?[[]]:a.flatMap((x,i)=>f(a.slice(i+1),n-1).map(t=>[x,...t]));
const comps=f(id,3), reps=comps.filter(q=>q.includes(0)), mask=q=>q.reduce((s,i)=>s|(1<<i),0),ix=new Map(reps.map((q,i)=>[mask(q),i]));
const match=S=>S.length===0?[[]]:S.slice(1).flatMap(i=>match(S.slice(1).filter(j=>j!==i)).map(p=>[[S[0],i],...p]));
const matches=match(id);
const p=1000003n, mod=x=>(x%p+p)%p, pow=(x,d)=>{let y=1n;x=mod(x);for(;d>0;d>>=1){if(d&1)y=y*x%p;x=x*x%p}return y;};
const inv=x=>pow(x,Number(p-2n)); const dif=(x,y)=>mod(x-y);
const qr=(q,x)=>{const a=new Set(q),z=id.filter(i=>!a.has(i));const Q=q.reduce((v,i)=>v+x[i]*x[i],0n)-z.reduce((v,i)=>v+x[i]*x[i],0n);
 const T=i=>{const mine=q.includes(i)?q:z,other=q.includes(i)?z:q,l=mine.filter(j=>j!==i);return mod((x[l[0]]-x[l[1]])*other.reduce((s,j)=>mod(s*(x[i]+x[j])),1n));};
 const U=[q[0],q[1],z[0],z[1]].map(T);
 const C=q.slice(1).flatMap(i=>z.map(j=>x[i]+x[j])).reduce((v,y)=>mod(v*y),1n);
 return {Q:mod(Q),U,C};
};
const coef=(q,x,t)=>{const {Q,U,C}=qr(q,x);
 if(t===0)return [1n]; if(t===1)return [Q];
 const v=[Q*Q,...U].map(mod);if(t===2)return v;
 const g=[...v.map(x=>mod(Q*x)),C];if(t===3)return g;
 const uu=U.flatMap((v,i)=>U.slice(i).map((w,j)=>mod(v*w))).slice(1);return [...g.map(x=>mod(Q*x)),...uu];
};
const widths={0:1,1:1,2:5,3:6,4:15};
const rank=(rows,n)=>{let rr=0,found=[],b=rows.map(x=>x.slice());for(let j=0;j<n;j++){let l=rr;while(l<b.length&&!b[l][j])l++;if(l===b.length)continue;[b[l],b[rr]]=[b[rr],b[l]];let u=inv(b[rr][j]);for(let k=j;k<n;k++)b[rr][k]=b[rr][k]*u%p;for(let q=rr+1;q<b.length;q++){let e=b[q][j];if(e)for(let k=j;k<n;k++)b[q][k]=mod(b[q][k]-e*b[rr][k])}found.push(j);if(++rr===n)break;}return {rr,found};};
const make=(t,odd)=>{const d=widths[t],out=[];for(const M of matches)for(let split=0;split<3;split++){
 const a=M[split],j=(split+1)%3;
 const [q,r]=a.map(i=>[i,...M[j]].sort((x,y)=>x-y));
 for(let x=0;x<=2*t;x++)for(let y=0;y<=2*t-x;y++){
  const cfg=Array(6),ps=[1n,BigInt(x+2),BigInt(y+3)];M.forEach(([i,j],h)=>{cfg[i]=ps[h];cfg[j]=-ps[h]});
  const row=Array(10*d).fill(0n);
  for(const z of [q,r]){
    const m=mask(z),c=z.includes(0)?m:63^m,sg=z.includes(0)||!odd?1n:p-1n,i=ix.get(c);
    const val=coef(reps[i],cfg,t);A(val.length===d,"basis size");
    val.forEach((v,j)=>{row[i*d+j]=mod(sg*v)});
  }
  out.push(row);
 }
}return out};
const sig=(q,x,xd)=>{const z=id.filter(i=>!q.includes(i)), vp=i=>[x[i],xd[i]], add=(a,b)=>[mod(a[0]+b[0]),mod(a[1]+b[1])], sub=(a,b)=>add(a,[-b[0],-b[1]]), mul=(a,b)=>[mod(a[0]*b[0]),mod(a[0]*b[1]+a[1]*b[0])], pr=A=>A.reduce(mul,[1n,0n]);
 const Q=sub(q.map(i=>mul(vp(i),vp(i))).reduce(add,[0n,0n]),z.map(i=>mul(vp(i),vp(i))).reduce(add,[0n,0n]));
 const U=[q[0],q[1],z[0],z[1]].map(i=>{const same=q.includes(i)?q:z,other=q.includes(i)?z:q,[j,k]=same.filter(y=>y!==i);return pr([sub(vp(j),vp(k)),...other.map(j=>add(vp(i),vp(j)))]);});
 const C=pr(q.slice(1).flatMap(i=>z.map(j=>add(vp(i),vp(j)))));
 return [pr([Q,Q,Q,Q]),...U.map(v=>pr([Q,Q,v])),mul(Q,C),...U.flatMap((v,i)=>U.slice(i).map(w=>mul(v,w))).slice(1)];
};
const make2=(odd,D)=>{const out=[];for(const M of matches)for(let split=0;split<3;split++){
 const a=M[split],j=(split+1)%3,[q,r]=a.map(i=>[i,...M[j]].sort((x,y)=>x-y));
 for(let x=0;x<=9;x++)for(let y=0;y<=9-x;y++){
  const cfg=Array(6),xd=Array(6),ps=[1n,BigInt(x+2),BigInt(y+3)],as=ps.map(a=>a*a),ell=as.map((_,i)=>as[(i+1)%3]-as[(i+2)%3]);
  M.forEach(([i,j],h)=>{cfg[i]=ps[h];cfg[j]=-ps[h];xd[i]=xd[j]=ell[h]});
  const row=Array(150).fill(0n);
  for(const [a0,z] of [q,r].entries()){
    const m=mask(z),c=z.includes(0)?m:63^m,sg=z.includes(0)||!odd?1n:p-1n,i=ix.get(c);
    const val=sig(reps[i],cfg,xd);
    val.forEach(([v,d],j)=>{row[i*15+j]=mod(sg*(d+(!a0?4n*D*ps[split]*v:0n)))});
  }
  out.push(row);
 }
}return out};

function nullspace(A,n){
 const M=A.map(r=>r.slice());let row=0,P=[];
 for(let j=0;j<n;j++){let k=row;while(k<M.length&&!M[k][j])k++;if(k===M.length)continue;[M[row],M[k]]=[M[k],M[row]];let z=inv(M[row][j]);for(let l=j;l<n;l++)M[row][l]=M[row][l]*z%p;
 for(let r=0;r<M.length;r++){if(r===row)continue;const z=M[r][j];if(z)for(let l=j;l<n;l++)M[r][l]=mod(M[r][l]-z*M[row][l]);}
 P.push(j);row++;}
 const F=Array.from({length:n},(_,i)=>i).filter(i=>!P.includes(i)); 
 return F.map(j=>{const v=Array(n).fill(0n);v[j]=1n;P.forEach((k,i)=>v[k]=mod(-M[i][j]));return v;});
}
function prod(A,K){return A.map(r=>K.map(c=>mod(r.reduce((s,x,i)=>s+x*c[i],0n))));}

for(let i=2n;i*i<=p;i++)A(p%i!==0n,"certificate modulus not prime");
const summary=[];
for(let t=0;t<=4;t++)for(const odd of [false,true]){
 const rows=make(t,odd),R=rank(rows,10*widths[t]).rr,expected=t===4?105:10*widths[t];
 A(R===expected,"initial normal restriction rank");summary.push({s:t,odd,rows:rows.length,rank:R});
}
const pencil=[];
for(const odd of [false,true]){
 const K=nullspace(make(4,odd),150),J0=prod(make2(odd,0n),K),J1=prod(make2(odd,1n),K),C=J1.map((r,i)=>r.map((v,j)=>mod(v-J0[i][j])));
 const cr=rank(C,K.length).rr,joint=rank(C.map((r,i)=>[...r,...J0[i]]),2*K.length).rr;
 A(K.length===45&&cr===45&&joint===90,"uniform integer pencil certificate");
 pencil.push({odd,first_kernel:K.length,derivative_rows:J0.length,rank_C:cr,rank_joint:joint,integer_block_rank:2*(150-K.length)+joint});
}
let checkedTerms=0,checkedArc=0;
const sq=x=>x*x, sm=x=>x.reduce((a,b)=>a+b,0n), mprod=x=>x.reduce((a,b)=>a*b,1n);
for(const M of matches)for(const ps of [[1n,2n,3n],[-3n,1n,5n],[7n,-2n,4n],[2n,4n,-1n]]){
 const as=ps.map(sq),ell=as.map((_,i)=>as[(i+1)%3]-as[(i+2)%3]),DV=mprod(ell);
 const X=Array(6),Y=Array(6),coord=Array(6);
 M.forEach(([j,k],i)=>{X[j]=ps[i];X[k]=-ps[i];Y[j]=Y[k]=ell[i];coord[j]=coord[k]=i;});
 // Exact coefficients through the first nontrivial correction of the formal cubic arc.
 A(sm(X)===0n&&sm(Y)===0n&&sm(X.map(v=>v**3n))===0n,"Segre plane");
 A(sm(X.map((v,i)=>3n*v*v*Y[i]))===0n&&sm(X.map((v,i)=>3n*v*Y[i]*Y[i]))===0n,"cubic linear/quadratic arc terms");
 const w=ell.map(v=>2n*v);A(sm(w)===0n&&sm(w.map(v=>v**3n))===3n*mprod(w),"cubic correction exact");
 checkedArc+=7;
 const qCheck=q=>{
  const c=id.filter(x=>!q.includes(x)),C=q.flatMap(i=>c.map(j=>[X[i]+X[j],Y[i]+Y[j]]));
  const zero=C.filter(a=>a[0]===0n);A(zero.length===1||zero.length===3,"split count");
  const P=mprod(C.map(e=>e[0]||e[1])); const Q=sm(q.map(i=>X[i]*X[i]))-sm(c.map(i=>X[i]*X[i]));
  const Qprime=2n*(sm(q.map(i=>X[i]*Y[i]))-sm(c.map(i=>X[i]*Y[i])));
  return {P,Q,Qprime,C,zero};
 };
 for(let i=0;i<3;i++){
   const j=(i+1)%3, [q,r]=M[i].map(u=>[u,...M[j]]);
   const v=qCheck(q),w=qCheck(r);
   A(v.zero.length===1&&w.zero.length===1&&v.P===w.P&&v.P===-2n*DV*ell[i]**2n,"normal tangent-plane product");
   A(v.Q===w.Q&&v.Q===2n*ell[i],"polar constant");
   A(v.Qprime-w.Qprime===4n*ps[i]*v.Q,"relative polar derivative");
   const nonzeroLead=z=>{const C=z.C.filter(a=>a[0]!==0n);return C.reduce((s,c,k)=>s+c[1]*mprod(C.filter((_,j)=>j!==k).map(a=>a[0])),0n)*z.zero[0][1];};
   A(nonzeroLead(v)-nonzeroLead(w)===8n*ps[i]*v.P,"relative product derivative");checkedTerms+=4;
 }
}
let seed=31n,points=[];
const next=()=>{seed=(1664525n*seed+1013904223n)&4294967295n;return mod(seed^(seed>>13n));};
const origin=reps[0],sg=id.map(i=>origin.includes(i)?1n:-1n);
for(let i=0;i<210;i++){
 const y=id.slice(0,5).map(next);y.push(mod(-sm(y)));
 const Q=mod(sm(y.map((x,i)=>sg[i]*x*x))), F=mod(sm(y.map(x=>x*x*x)));
 const x=y.map((x,i)=>mod(3n*Q*x-F*sg[i]));
 A(mod(sm(x))===0n&&mod(sm(x.map(y=>y*y*y)))===0n,"exact unrelated Segre evaluation");points.push(x);
}
const full=[];
for(const [t,r,b] of [[0,1,10],[0,1,11],[0,5,50],[1,1,12],[2,1,14],[2,1,15],[3,1,16],[3,1,17],[4,1,18],[4,1,19]]){
 const M=points.map(x=>reps.flatMap(q=>{const R=new Set(q),opp=id.filter(i=>!R.has(i)),P=mod(mprod(q.flatMap(i=>opp.map(j=>mod(x[i]+x[j]))))),Q=qr(q,x).Q;return coef(q,x,t).map(h=>mod(pow(P,r)*pow(Q,b)*h));}));
 const rr=rank(M,10*widths[t]).rr;A(rr===10*widths[t],"independent direct Segre check");
 full.push({s:t,r,b,rank:rr});
}
const exceptional=[];
for(let n=29;n<58;n++){let k=Math.floor(9*n/29);if((n-k)%2)k--;const m=Math.floor((n-k)/4),s=5*k-9*m;if(s>0){A(s<=4&&m===5+s&&k===9+2*s,"negative residue");exceptional.push([n%29,s]);}}
A(JSON.stringify(exceptional)===JSON.stringify([[8,1],[14,2],[20,3],[26,4]]),"exact floor table");
console.log(JSON.stringify({normal_restrictions:summary,uniform_pencil:pencil,checkedTerms,checkedArc,unrelatedSegrePoints:points.length,directSegreRanks:full,exceptional}));
