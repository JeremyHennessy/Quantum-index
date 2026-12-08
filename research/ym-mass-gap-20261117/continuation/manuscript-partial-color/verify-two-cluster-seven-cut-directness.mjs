import assert from 'node:assert/strict';
const plus=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
const minus=(a,b)=>plus(a,b.map(x=>-x));
const mul=(a,b)=>a.reduce((r,x,i)=>plus(r,[...Array(i).fill(0n),...b.map(y=>x*y)]),[]);
const order=a=>a.findIndex(x=>x!==0n);
const eq=(a,b)=>assert.equal(order(minus(a,b)),-1);
let fixtures=0, units=0, supports=0, gradeChecks=0, boundChecks=0;
for(let j=1;j<=480;j++){
 const CA=[0,1,4],CB=[2,3,5], z=BigInt(j+2),w=-BigInt(2*j+1);
 const distinct=[BigInt(j+4),BigInt(-j-5),BigInt(3*j+1),BigInt(2*j+7),BigInt(-4*j-5),BigInt(j-6)];
 const ts=distinct.map((v,i)=>[CA.includes(i)?z:w,v]);const b=(i,k)=>minus(ts[i],ts[k]);
 const dx=mul(b(1,3),b(0,2)),dy=mul(b(1,5),b(0,2)),dl=mul(b(4,5),b(1,3));
 const un=minus(dx,mul(b(1,2),b(0,3))),vn=minus(dy,mul(b(1,2),b(0,5))),ln=plus(dl,mul(b(3,4),b(1,5)));
 const a=distinct[0]-distinct[1], B=distinct[2]-distinct[3],C=distinct[2]-distinct[5],D=distinct[1]-distinct[4];
 eq(un,[0n,0n,a*B]);eq(vn,[0n,0n,a*C]);eq(ln,[0n,0n,D*(C-B)]);fixtures+=3;
 for(const x of [dx,dy,dl])assert.equal(x[0],(z-w)**2n),units++;
 const xyUminusV=mul(un,dy), xyVminusU=mul(vn,dx);
 assert.equal(order(minus(xyUminusV,xyVminusU)),2),units++;
 assert.equal(CA.length+CB.length,6);
}
for(const q of [10,20,30,50,100,300]){
 const m=20*q,s=q/10,n=32*m,K=8*m;
 const base={'01':4*m-q-s,'04':s,'12':3*m,'14':s,'02':28*m+q,'13':17*m+q,'15':8*m,'24':m-q,'34':11*m-s,'35':4*m-q+s,'45':20*m+q-s};
 assert.equal(['01','04','14','23','25','35'].reduce((a,b)=>a+(base[b]??0),0),8*m-2*q+2*s);
 for(let i=0;i<6;i++)assert.equal(Object.entries(base).filter(([e])=>e.includes(String(i))).reduce((a,e)=>a+e[1],0),n),gradeChecks++;
 for(let d=-m;d<=m;d++)for(const t of [0,s])for(const j of [0,s]){
  const a=17*m+q-d,c=8*m+d;
  for(const [u,v] of [[0,0],[q,0],[0,q],[a,c],[a-q,c],[a,c-q]]){
   const extra=2*s, ell=u+v;
   assert(ell+extra<=q+extra||ell>=25*m);
   assert(u<=q||u>=16*m);
   assert(u+extra<=18*m+q+extra);
   assert(m+d+t+s-t+2*s-t-j<=2*m+3*s);supports++;
  }
 }
 const clearOrd=(2*m+3*s)+(2*(q+2*s+1)-1)+(2*m+q+2*s);
 const bound=(8*m-2*q+2*s)+2*clearOrd-6*s;
 assert.equal(bound,16*m+4*q+14*s+2);assert(bound<(2*n-K)/2);boundChecks++;
}
console.log(JSON.stringify({fixtures,units,supports,gradeChecks,boundChecks}));
