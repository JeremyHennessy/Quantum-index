// Node 22+ or any ES2020+ JS runtime. Exact integer fixture for the diagonal comparator.
let checks=0;
const ok=(x)=>{if(!x)throw Error("check "+(checks+1));checks++};
const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const tr=a=>a[0]+a[3];
const pow=(m,n)=>{let a=[1n,0n,0n,1n];while(n){if(n%2)a=mul(a,m);n=Math.floor(n/2);if(n)m=mul(m,m)}return a};
const P=[0n,0n,0n,1n];
function exact(m,j,d) {
 const T=[d,2n,1n,2n*d], D=[d,0n,0n,1n];
 return [tr(mul(mul(mul(D,pow(T,j)),P),pow(T,m-j))),tr(mul(D,pow(T,m)))];
}
for(const d of [2n,3n,4n,7n,16n,31n])for(let m=3;m<=8;m++)for(let j=0;j<m;j++){
 let n=0n,z=0n, ground=0, first=m+2;
 for(let mask=0;mask<(1<<m);mask++){
   let e=mask&1,colors=0;
   for(let i=0;i<m;i++){
     const u=(mask>>i)&1,v=(mask>>((i+1)%m))&1;
     e+=u!==v?1:0; colors+=u;
   }
   if(e===0)ground++; else first=Math.min(first,e);
   const weight=2n**BigInt(colors)*d**BigInt(m+1-e);
   z+=weight;if((mask>>j)&1)n+=weight;
 }
 const [nT,zT]=exact(m,j,d);
 ok(n===nT);ok(z===zT);ok(ground===1);ok(first===1);
}
for(let k=4;k<=40;k++){
 const d=2n**BigInt(k);
 const [n,z]=exact(256,128,d);
 ok(n*100n>z*99n);
 const scaled=2n**128n*d*d;
 const lower=scaled-2n*(2n**128n)-4n*d*d*d;
 ok(n*scaled>=lower*z);
}
console.log(checks+" exact phase-weight, source and diagonal vacuum-gap checks");
