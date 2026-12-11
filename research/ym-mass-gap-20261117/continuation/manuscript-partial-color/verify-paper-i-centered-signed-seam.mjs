// Simple exact controls for the center-even SU(2) signed seam witness.
function run() {
 const N=4, I=[0,1,2,3], z=()=>[0n,0n,0n,0n], plus=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x);
 const mul=(c,a)=>a.map(x=>c*x), dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0n), unit=(i,s=1n)=>I.map(j=>i===j?s:0n);
 const cross=(s,t,x,y)=>{
   let d=0n;
   for(const i of I)for(const j of I)for(const k of I)for(const l of I){
     const p=[i,j,k,l];if(new Set(p).size!==4)continue;
     let odd=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(p[a]>p[b])odd^=1;
     d+=(odd?-1n:1n)*s[i]*t[j]*x[k]*y[l];
   }
   return d;
 };
 const A=(s,t,x)=>I.map(i=>cross(s,t,x,unit(i)));
 const m=(s,t,q,u)=>8n*dot(u,q)*dot(A(s,t,u),q);
 const basis=I.flatMap(i=>[unit(i),unit(i,-1n)]);
 const sumU=S=>S.reduce(plus,z());
 const eq=(a,b,msg)=>{if(a!==b)throw Error(msg+': '+a+' != '+b)};
 const norm2=a=>dot(a,a);
 function add(P,e,c){const k=e.join(",");P.set(k,(P.get(k)??0n)+c)}
 function insert(P,a){
   const Q=new Map();
   for(const [k,c] of P){const e=k.split(",").map(Number);for(const i of I)if(a[i]){
     const d=e.slice();d[i]++;add(Q,d,c*a[i])
   }}
   return Q;
 }
 function sphereNumerator(P){
   let x=0n;
   for(const [k,c] of P){
     const powers=k.split(",").map(Number);
     if(powers.some(p=>p%2))continue;
     let s=1n;for(const p of powers)for(let j=1;j<p;j+=2)s*=BigInt(j);
     x+=s*c;
   }return x;
 }
 const cnt={skew:0,gaugeAndCenter:0,meanReflection:0,haarMoments:0,spinIncidences:0};
 let nonzero=0;
 for(let n=0;n<146;n++){
   const u=I.map(i=>BigInt((n*(i+3)+i*i*5+2)%11-5));
   const caps=[basis[(3*n+1)%8],basis[(5*n+4)%8],basis[(7*n+2)%8],basis[(11*n+7)%8]];
   const s=sumU(caps), t=plus(caps[0],neg(caps[1])), q=caps[2];
   eq(norm2(A(s,t,s)),0n,"AS=0");eq(dot(A(s,t,u),u),0n,"skew matrix");
   cnt.skew+=2;
   const val=m(s,t,q,u);if(val)nonzero++;
   eq(val,m(neg(s),neg(t),neg(q),neg(u)),"center even");
   for(const sign of [1n,-1n]){
     const rot=x=>[sign*x[1],-sign*x[0],x[2],x[3]]; // determinant +1
     eq(val,m(rot(s),rot(t),rot(q),rot(u)),"SO4 gauge transformation");
   }
   cnt.gaugeAndCenter+=3;
   eq(m(s,neg(t),q,u),-val,"spatial reflection");
   cnt.meanReflection++;
   const ell=I.map(i=>dot(A(s,t,unit(i)),q));
   let p=insert(insert(new Map([["0,0,0,0",8n]]),q),ell);
   for(let j=0;j<=8;j++){eq(sphereNumerator(p),0n,"compact Haar coefficient");p=insert(p,s);cnt.haarMoments++}
 }
 const s=plus(unit(1),unit(2)), t=unit(0,2n), q=unit(1), u=plus(unit(1),unit(3));
 if(m(s,t,q,u)===0n||!nonzero)throw Error("nonzero unit-quaternion witness failed");
 const v=(x,y,z)=>[x,y,z].join(",");
 for(let L=5;L<=17;L++){
   const a=[0,0,0],b=[1,0,0];const edges=new Set();
   for(const d of [1,2])for(const sign of [-1,1]){
     const x=a.slice(),y=b.slice();x[d]=(sign+L)%L;y[d]=(sign+L)%L;
     edges.add(v(...x)+"→"+v(...y));
   }
   if(edges.size!==4)throw Error("distinct parallel links");
   cnt.spinIncidences++;
 }
 return {...cnt,nonzero};
}
console.log(JSON.stringify(run()));
