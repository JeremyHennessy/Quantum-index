import assert from 'node:assert/strict';
let checks=0; const ok=(x)=>{assert.ok(x);checks++};
for (const L of [6,8,10]) {
 const root=[0,0,0], shifts=[[1,0,0],[0,1,0],[0,0,1]];
 const add=(a,b)=>a.map((x,i)=>(x+b[i]+L)%L);
 const key=x=>x.join(',');
 const ek=(a,b)=>[key(a),key(b)].sort().join('%');
 const legs=new Set([shifts[0],shifts[1],[-1,0,0],[0,-1,0]].map(d=>ek(root,add(root,d))));
 const faces=[], inv=new Map();
 for(let u=0;u<L;u++) for(let v=0;v<L;v++) for(let w=0;w<L;w++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const a=[u,v,w],b=add(a,shifts[i]),d=add(a,shifts[j]),c=add(b,shifts[j]);
  const es=[ek(a,b),ek(b,c),ek(c,d),ek(d,a)], idx=faces.length, hits=es.filter(e=>legs.has(e));
  faces.push({es,hits,atRoot:[a,b,c,d].some(x=>key(x)===key(root))});
  for(const e of es){if(!inv.has(e))inv.set(e,[]); inv.get(e).push(idx)}
 }
 let triple=0;
 for(let i=0;i<faces.length;i++){
  const f=faces[i];
  ok(f.hits.length<=2);
  for(const h of new Set(f.es.flatMap(e=>inv.get(e)).filter(k=>k>i))){
   const g=faces[h], common=f.es.filter(e=>g.es.includes(e));
   ok(common.length===1);
   if(f.atRoot&&g.atRoot)ok(common[0].split('%').includes(key(root)));
   const combined=[...new Set([...f.hits,...g.hits])];
   ok(combined.length<=3);
   if(combined.length===3){triple++;ok(combined.map(e=>2*Number(f.hits.includes(e))+2*Number(g.hits.includes(e))).sort().join(',')==='2,2,4')}
  }
 }
 ok(triple>0);
}
const triples=[];
for(let a=1;a<=2;a++)for(let b=1;b<=1;b++)for(let c=1;c<=1;c++)if(Math.abs(b-c)<=a&&a<=b+c)triples.push([a,b,c].join(','));
ok(triples.join(';')==='1,1,1;2,1,1');

for(let D=3;D<=14;D++){
 const mat=f=>Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>f(i,j)));
 const mul=(A,B)=>mat((i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0n));
 const sum=(A,B)=>mat((i,j)=>A[i][j]+B[i][j]);
 const scl=(A,c)=>mat((i,j)=>A[i][j]*c);
 const eq=(A,B)=>A.every((r,i)=>r.every((a,j)=>a===B[i][j]));
 const I=mat((i,j)=>BigInt(i===j)),X=mat((i,j)=>i===j?BigInt(i*(i+1)):0n);
 const Y=mat((i,j)=>BigInt(i===j?5-i*i:Math.abs(i-j)===1?Math.min(i,j)+2:0));
 const X2=mul(X,X),Y2=mul(Y,Y),A=sum(mul(X,Y),mul(Y,X)), F=sum(scl(X,2n),scl(Y,3n)), F2=mul(F,F);
 for(let s=-3;s<=3;s++)for(let t=-2;t<=2;t++)for(let u=-2;u<=2;u++){
  const cs=[3n,BigInt(s),BigInt(t),-2n,4n,BigInt(u)];
  const B=[I,X,Y,X2,A,Y2].map((m,i)=>scl(m,cs[i])).reduce(sum);
  const q=B[0][2]/(Y[0][1]*Y[1][2]);ok(q===cs[5]);
  const C=sum(B,scl(Y2,-q)), p0=C[0][1]/Y[0][1],p1=C[1][2]/Y[1][2];
  const k=(p1-p0)/6n;ok(k===cs[4]);const r=p0-2n*k;ok(r===cs[2]);
  const H=sum(sum(C,scl(A,-k)),scl(Y,-r));
  const d=(H[2][2]-H[0][0]-3n*(H[1][1]-H[0][0]))/24n;
  ok(d===cs[3]);ok((H[1][1]-H[0][0]-4n*d)/2n===cs[1]);ok(H[0][0]===cs[0]);
  for(let l=0;l+2<D;l++)ok(B[l][l+2]===q*Y[l][l+1]*Y[l+1][l+2]);
  // F^2 coefficient matched from 02, F coefficient from residual 01, all scaled to avoid fractions.
  const Fsc=9n, Bp=sum(scl(B,Fsc),scl(F2,-q));
  const rs=Bp[0][1], fs=F[0][1];
  const Z=sum(scl(Bp,fs),scl(F,-rs));
  const constant=eq(Z,scl(I,Z[0][0]));
  ok(eq(mul(B,F),mul(F,B))===constant);
 }
 for(let s=-2;s<=2;s++)for(let t=-2;t<=2;t++){
  const B=sum(sum(scl(I,3n),scl(F,BigInt(s))),scl(F2,BigInt(t)));
  ok(eq(mul(B,F),mul(F,B)));
 }
}
console.log(checks+' exact incidence, invariant-rank and matrix assertions passed');
