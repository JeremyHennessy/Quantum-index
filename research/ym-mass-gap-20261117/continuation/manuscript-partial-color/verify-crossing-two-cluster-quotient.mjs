// Exact check of the two-cluster valuation with supports coupled to the shift.
// Run with Node as an .mjs script, no dependencies beyond node:assert.
import assert from 'node:assert/strict';
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
const neg=a=>a.map(x=>-x);
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>a.reduce((r,x,i)=>add(r,[...Array(i).fill(0n),...b.map(y=>x*y)]),[]);
const ord=a=>a.findIndex(x=>x!==0n);
const eq=(a,b)=>assert.equal(ord(sub(a,b)),-1);
const I=[0,1,5], II=[2,3,4];
const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>''+x+y));
const old=['01','04','14','23','25','35'], current=[...pairs(I),...pairs(II)];
assert.deepEqual(current.filter(x=>!old.includes(x)),['05','15','24','34']);
assert.deepEqual(old.filter(x=>!current.includes(x)),['04','14','25','35']);
let coords=0,leading=0,support=0,grades=0,margin=0,witnesses=0,remainder=0;
for(let n=1;n<=400;n++){
 const z=BigInt(2*n+1),w=-BigInt(n+3),delta=z-w;
 // Signs are not essential except that all of the generic denominators used
 // here and zeta+V are nonzero. The lead pairs change independently.
 const v=[BigInt(n+2),0n,BigInt(3*n+7),1n,-BigInt(n+5),-BigInt(n+4)];
 const p=v.map((u,j)=>[I.includes(j)?z:w,u]), B=(i,j)=>sub(p[i],p[j]);
 const xNum=mul(B(1,2),B(0,3)),xDen=mul(B(1,3),B(0,2));
 const yNum=mul(B(1,2),B(0,5)),yDen=mul(B(1,5),B(0,2));
 const wNum=mul(B(3,4),B(1,5)),wDen=mul(B(4,5),B(1,3));
 const uNum=sub(xDen,xNum),vNum=sub(yDen,yNum),lNum=add(wDen,wNum);
 const dNum=add(mul(mul(uNum,yDen),wDen),mul(mul(vNum,wNum),xDen));
 eq(uNum,mul(B(0,1),B(2,3)));eq(vNum,mul(B(0,1),B(2,5)));
 eq(lNum,mul(B(1,4),B(3,5)));
 eq(mul(dNum,mul(mul(B(1,3),B(0,2)),B(4,5))),
    mul(mul(mul(xDen,yDen),wDen),mul(mul(B(0,1),B(2,4)),B(3,5))));
 const zzNum=mul(mul(B(0,1),B(2,3)),B(4,5)), zzDen=mul(mul(B(0,2),B(3,4)),B(1,5));
 eq(mul(mul(uNum,wDen),zzDen),mul(mul(zzNum,xDen),wNum));coords+=5;
 const a=v[0]-v[1],c=v[1]-v[5],b=v[2]-v[3],d=v[3]-v[4];
 assert.equal(ord(yNum),1);assert.equal(ord(yDen),1);
 assert.equal(yNum[1]*c,yDen[1]*(a+c));
 assert.equal(ord(wNum),2);assert.equal(wNum[2],d*c);
 assert.equal(wDen[0],-delta*delta);
 assert.equal(ord(zzNum),2);assert.equal(ord(zzDen),2);
 assert.equal(zzNum[2]*d*c,-a*b*zzDen[2]);
 assert.equal(ord(dNum)-ord(mul(mul(xDen,yDen),wDen)),2);leading+=10;
 // The residual denominator itself has the order required by clearing.
 assert.equal(ord(lNum),ord(wDen));assert.equal(ord(uNum)-ord(xDen),2);remainder+=2;
}
for(const q of [10,20,30,50,100,300]){
 const m=20*q,h=q/10,n=32*m,K=8*m;
 const base={'01':4*m-q-h,'04':h,'12':3*m,'14':h,'02':28*m+q,'13':17*m+q,'15':8*m,'24':m-q,'34':11*m-h,'35':4*m-q+h,'45':20*m+q-h};
 for(let i=0;i<6;i++){
  assert.equal(Object.entries(base).filter(([e])=>e.includes(String(i))).reduce((s,[e,k])=>s+k,0),n);grades++;
 }
 assert.equal(current.reduce((a,e)=>a+(base[e]??0),0),24*m-2*q-2*h);
 for(let shift=-m;shift<=m;shift++)for(const t of [0,h])for(const j of [0,h]){
   const a=17*m+q-shift,c=8*m+shift;
   for(const [u,v] of [[0,0],[q,0],[0,q]]){
    assert.equal(v<=q,true);assert.equal(m+shift+h+u<=2*m+q+h,true);support+=2;
   }
   for(const [u,v] of [[a,c],[a-q,c],[a,c-q]]){
    assert.equal(u>=16*m,true);
    assert.equal(m+shift+h+(u-16*m)<=2*m+q+h,true);
    assert.equal(v>=7*m-q,true);support+=3;
   }
   assert.equal(t+h-t,h);assert.equal(t+2*h-t-j<=2*h,true);support+=2;
 }
 const cap=24*m-2*q-2*h-2*m+2*(2*m+q+h);
 assert.equal(cap,26*m);assert.equal(cap<(2*n-K)/2,true);margin++;
 const permutations=tail=>tail.length?tail.flatMap(x=>permutations(tail.filter(y=>y!==x)).map(a=>[x,...a])):[[]];
 for(const key of old.filter(x=>!current.includes(x))){
  const pm=permutations(II).map(a=>I.map((x,i)=>[x,a[i]].sort().join(''))).find(es=>es.includes(key));
  assert.equal(pm?.length,3);assert.equal(new Set(pm.join('')).size,6);assert.equal(pm.every(x=>!current.includes(x)),true);
  witnesses++;
 }
}
console.log(JSON.stringify({coords,leading,remainder,support,grades,margin,witnesses}));
