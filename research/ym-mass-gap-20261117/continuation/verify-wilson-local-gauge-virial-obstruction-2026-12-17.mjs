// Exact tests of the gauge-ramp stencil obstruction and the compact Wilson Hessian.
let checks=0;
const ok=(a)=>{if(!a)throw Error("exact check "+checks);checks++};
const at=(x,L)=>(x%L+L)%L;
const db=(x,y,L)=>+(at(x,L)===at(y,L));
for(const L of [7,9,12,17,24,35]){
 for(let R=1;R<=Math.floor((L-1)/2);R++){
  const row=Array.from({length:2*R+1},(_,i)=>(i*i+17*i+3*R)%37-18);
  row[R]-=row.reduce((a,b)=>a+b,0);
  ok(row.reduce((a,b)=>a+b,0)===0);
  // Coefficient of phase z^k by direct summation after taking Wilson curls.
  // The factors 1/2 from cos are not included; this works modulo z^L=1.
  for(let k=0;k<L;k++){
   let actual=0, target=0;
   for(let x=0;x<L;x++)for(let r=-R;r<=R;r++){
    actual+=row[r+R]*(db(x+1-x-1-r,k,L)-db(x+1-x-r,k,L)
                     -db(x-x-1-r,k,L)+db(x-x-r,k,L));
   }
   for(let r=-R;r<=R;r++) target+=L*row[r+R]*(2*db(-r,k,L)-db(1-r,k,L)-db(-1-r,k,L));
   ok(actual===target);
  }
  // Compact-action Hessian of this family at zero is the standard first difference.
  for(let x=0;x<L;x++){
   let n=0;
   for(let y=0;y<L;y++)n+=(db(y+1,x,L)-db(y,x,L))*(db(y+1,0,L)-db(y,0,L));
   ok(n===2*db(x,0,L)-db(x,1,L)-db(x,-1,L));
  }
 }
}
for(let m=2n;m<=35n;m++) for(let n=1n;n<m;n++){
 const d=m*m+n*n, x=m*m-n*n, y=2n*n*m;
 let a=1n,b=0n,D=1n;
 for(let r=1n;r<=28n;r++){
  [a,b]=[a*x-b*y,a*y+b*x];D*=d;
  ok(a*a+b*b===D*D);
  ok(0n<=D-a && (D-a)*d<=r*r*(d-x)*D);
 }
}
console.log(checks+" exact checks");
