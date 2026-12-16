import assert from "node:assert/strict";
let checks=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const cg=(a,b,c)=>c>=Math.abs(a-b)&&c<=a+b&&(a+b-c)%2===0;
for(let n=1;n<=64;n++){
 const q=Math.floor(n/8);
 for(let d=0;d<=q;d++) for(let e=0;e<=q;e++){
   eq(cg(n,n+2*d,2*n)&&cg(n,n+2*e,2*n),true);
   for(const j of [q,q+1,n])eq(cg(n,n,2*j)&&cg(2*n,2*n,2*j),true);
 }
 for(let den of [1,2,3,5,13,101]){
   // Affine interpolant f(x)=a*x+b samples: scaled adjacent outputs diff by a.
   for(const a of [-2,-1,0,1,2]){
     const b=n-3*q, left=a*q+b*n, right=a*(q+1)+b*n, scale=den*n;
     const en=Math.max(Math.abs(scale-left),Math.abs(right));
     eq(2*en+Math.abs(a)>=scale,true);
   }
 }
}
// t=1/m; P+Q on the active two-dimensional fiber, written over (m^2+1)^2.
for(let n=1;n<=80;n++)for(let k=1;k<=5;k++){
 const m=1n<<BigInt(n*k), d=m*m+1n, c=m*m-1n, s=2n*m;
 const a=d*d+c*c, b=c*s, e=s*s;
 eq(c*c+s*s,d*d);eq(a+e,2n*d*d);
 eq(a*e-b*b,s*s*d*d);eq((d-c)*(d+c),s*s);
 eq(d-c,2n);eq(d+c,2n*m*m);
 eq((d-c)*m*m>=d,true);eq((d-c)*m*m<=2n*d,true);
 eq(s>0n&&c>0n,true);
}
console.log(checks+" exact SU(2) adjacency, sample-difference and projection-block checks");
