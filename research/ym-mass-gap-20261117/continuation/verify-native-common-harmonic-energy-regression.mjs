// Exact staggered-face and affine harmonic witness tests.
const e=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
const plus=(x,y)=>x.map((z,i)=>z+y[i]), neg=x=>x.map(z=>-z);
const p=(x,i)=>i===1?x[0]**2-x[2]**2:0; // actual potential is p/(2H)
const b=(x,i,j)=>p(plus(x,e[i]),j)-p(x,j)-p(plus(x,e[j]),i)+p(x,i);
let n=0;
function chk(x,msg){if(!x)throw Error(msg);n++;}
for(let a=-4;a<=4;a++)for(let c=-4;c<=4;c++){
 const x=[a,1,c,0];
 for(let i=0;i<4;i++){
  let co=0;for(let j=0;j<4;j++)co+=b(x,j,i)-b(plus(x,neg(e[j])),j,i);
  chk(co===0,"coclosed");
 }
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const avg=b(x,i,j)+b(plus(x,neg(e[i])),i,j)+b(plus(x,neg(e[j])),i,j)+b(plus(plus(x,neg(e[i])),neg(e[j])),i,j);
  const expected=i===0&&j===1?8*a:i===1&&j===2?8*c:0;
  chk(avg===expected,"nearest-centre affine average");
  const xr=plus(plus(neg(x),neg(e[i])),neg(e[j]));
  chk(b(xr,i,j)===-b(x,i,j),"oriented pullback");
 }
 chk(b(plus(x,e[0]),0,1)-b(x,0,1)===2,"affine difference persists");
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)
 chk(b(plus(x,e[i]),j,k)-b(x,j,k)-b(plus(x,e[j]),i,k)+b(x,i,k)+b(plus(x,e[k]),i,j)-b(x,i,j)===0,"closed");
}
// Quadratic form Reynolds average under a reflection permutation.
let z=57;const rng=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return (z>>>25)-64;};
for(let i=0;i<4096;i++){
 const a=rng(),b=rng(),v=rng(),w=rng(),r=rng(),s=rng();
 const Q=(x,y)=>r*(x*x+y*y)+2*s*x*y;
 chk(4*Q(a,b)===Q(a+b,a+b)+Q(a-b,b-a),"odd-even cross");
 const mix=(x,y,u,v)=>r*(x*u+y*v)+s*(x*v+y*u);
 chk(mix(v+w,v+w,v-w,w-v)===0,"bilinear even–odd zero");
}
console.log(n+" exact staggered-grid, harmonic and quadratic checks");
