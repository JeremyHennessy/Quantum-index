// Exact graph/repair margin checks; numerical packing and rotation checks.
let t=0;const ok=x=>{if(!x)throw Error('check '+t);t++};
const graph=['Xa','Xb','Xc','Xd','Ya','Yb','Yc','Yd','ab','ac','XY'];
const repair=graph.filter(e=>!e.includes('X')&&!e.includes('b'));
ok(repair.sort().join(',')==='Ya,Yc,Yd,ac');
for(let n=8;n<=512;n+=2){
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
  // axial contributions in units n/192; weighted alpha_i n.
  let Y=64+3*a,A=64+3*b,D=192-Y-A;
  for(let val of [Y+A,Y-192,Y+D,A-192])ok(Math.abs(val)*n-384*Math.floor(n/8)>=72*n);
  for(let na of [n,n+2*Math.floor(n/8)])for(let nd of [n,n+2*Math.floor(n/8)]){
   const ell=(l,ax)=>Math.sqrt((l/n)**2-(ax/192)**2);
   let x=ell(n,Y),y=ell(na,A),z=ell(nd,D);
   ok(x+y>z&&x+z>y&&y+z>x);
   let c=(z*z-x*x-y*y)/(2*x*y);
   ok(Math.abs(c)<0.9);
  }
 }
}
for(let A of [2,3,4,5]){
 let sum=0;
 for(let i=-40;i<=40;i++)for(let j=-40;j<=40;j++)if(i||j)sum+=Math.exp(-A*A*(i*i+j*j));
 ok(sum<=Math.pow(1+2*Math.exp(-A*A)/(1-Math.exp(-A*A)),2)-1+1e-14);
}
let s=43,rd=()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/2**32;
let dot=(a,b)=>a.reduce((x,y,i)=>x+y*b[i],0),norm=a=>Math.sqrt(dot(a,a)), minus=(a,b)=>a.map((x,i)=>x-b[i]);
let cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(let i=0;i<1200;i++){
 let angle=6*rd(),axis=[rd(),rd(),rd()];axis=axis.map(x=>x/norm(axis));
 let R=x=>x.map((k,i)=>k*Math.cos(angle)+cross(axis,x)[i]*Math.sin(angle)+axis[i]*dot(axis,x)*(1-Math.cos(angle)));
 const t0=1/3+(rd()-.5)/32,t1=1/3+(rd()-.5)/32;
 const x=[0,0,1],y=[Math.sqrt(1-t0*t0),0,t0],z=[Math.sqrt(1-t1*t1),0,t1];
 const loss=norm(minus(x,R(x)))**2+norm(minus(y,R(z)))**2;
 ok(loss+1e-15>=(t0-t1)**2/2);
 // The two tested directions also metrize rotations uniformly, independently of shape recall.
 const loss2=norm(minus(x,R(x)))**2+norm(minus(y,R(y)))**2;
 ok(loss2+1e-14>=(1-Math.abs(t0))*4*Math.sin(angle/2)**2);
}
console.log(t+' checks passed');
