// Exact quaternion moment fixture on Q8, a second-moment design for this algebra.
// Does not model Wilson path distributions or bound a spectral gap.
const G=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>i%4===j?(i<4?1:-1):0));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const obs=(c,d,u,v)=>mul(mul(mul(c,v),inv(d)),inv(u))[0];
let cases=0;
for(let z=0;z<120;z++){
 const u=G[(z*7+3)%8],v=G[(z*3+1)%8],up=G[(z*z+3*z+2)%8],vp=G[(z*z*3+5)%8];
 const it=1+z%11, base=2+z%7;
 // K = a delta + (1-a) uniform, with integer weights.
 const a=it%base,m=(i,j)=>base-a+(i===j?8*a:0); let num=0;
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)for(let k=0;k<8;k++)for(let l=0;l<8;l++)
  num+=obs(G[i],G[j],u,v)*obs(G[k],G[l],up,vp)*m(i,k)*m(j,l);
 const RL=mul(inv(u),up)[0],RR=mul(inv(vp),v)[0];
 if(4*num!==64*64*a*a*RL*RR)throw Error("rectangles");
 cases++;
}
console.log(cases+" exact quaternion conditional-moment checks");
