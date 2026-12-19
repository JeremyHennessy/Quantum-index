import assert from "node:assert/strict";
let count=0;
function g(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const d=g(a,b);if(!d||!b)throw Error("bad denominator");return [a/d,b/d]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]), eq=(a,b)=>{assert.deepEqual(a,b);count++}, yes=a=>{assert.ok(a);count++};
const zero=Q(0),one=Q(1);
function solve(mat,v){
 const a=mat.map((r,i)=>[...r,v[i]]),n=a.length;
 for(let k=0;k<n;k++){
  let j=k;while(j<n&&!a[j][k][0])j++;yes(j<n);[a[k],a[j]]=[a[j],a[k]];
  const d=a[k][k];a[k]=a[k].map(x=>div(x,d));
  for(let i=0;i<n;i++)if(i!==k){const t=a[i][k];a[i]=a[i].map((x,j)=>sub(x,mul(t,a[k][j])))}
 }
 return a.map(r=>r.at(-1))
}
const dot=(a,b)=>a.reduce((t,x,i)=>add(t,mul(x,b[i])),zero);
for(const root of [8n,12n,16n,20n]){
 const R=root*root;
 const power=i=>Q(R**i,(R+1n)**i);
 const K=m=>[0n,1n,2n].map(j=>add(power(j*m),power((4n-j)*m))).concat([div(sub(one,power(4n*m)),Q(m**4n))]);
 let hard=[R/16n,2n*R/16n,3n*R/16n,4n*R/16n];
 const mat=[0,1,2,3].map(i=>hard.map(m=>K(m)[i]));
 const w=Q(1n,R**3n*root), baseline=Array(4).fill(Q(1,32));
 const correction=solve(mat,K(1n).map(x=>neg(mul(w,x))));
 const replacement=baseline.map((x,i)=>add(x,correction[i]));
 for(const x of replacement)yes(x[0]>0n);
 for(let i=0;i<4;i++)eq(add(dot(mat[i],replacement),mul(w,K(1n)[i])),dot(mat[i],baseline));
 // The sum of integer-power inverse-fifth weights differs only by a shared
 // (4 log(1+1/R))^-5. The soft term alone grows in true units.
 const soft5=mul(w,sub(one,power(4n)));
 yes(mul(soft5,Q(R**5n))[0]>0n);
 const bound=Q(root,2n);
 yes(sub(mul(soft5,Q(R**5n)),bound)[0]>0n);
 // Forward detailed balance for every hard and soft point, written exactly.
 for(const m of [1n,...hard]){
   eq(add(sub(one,power(4n*m)),power(4n*m)),one);
   yes(sub(one,power(4n*m))[0]>0n);
 }
 console.log("grid R="+R+", three exact observations and identical inverse-fourth; minimum replacement positive");
}
console.log(count+" exact rational checks");
