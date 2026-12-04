// Pure integer stereographic quaternion and oriented rectangle checks.
let c=0;const ck=x=>{if(!x)throw Error("fixture "+c);c++;};
const pts=[];for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-2;z<=2;z++){
 const s=BigInt(x*x+y*y+z*z);pts.push([1n-s,BigInt(2*x),BigInt(2*y),BigInt(2*z),1n+s]);}
for(const p of pts)for(const q of pts){
 const [a,x,y,z,k]=p,[b,u,v,w,l]=q,d=k*l;
 const product=a*b-x*u-y*v-z*w;
 const lhs=2n*(k-a)*l+2n*(l-b)*k-(d-product);
 const normHalf=d-(a*b+x*u+y*v+z*w);
 const rhs=normHalf+2n*(k-a)*(l-b);
 ck(lhs===rhs);ck(lhs>=0n);ck(lhs<=2n*(k-a)*l+2n*(l-b)*k);
 ck((b-2n*l)**2n+u*u+v*v+w*w>=l*l);
}
console.log(c+" exact quaternion/affine-coefficient assertions passed");