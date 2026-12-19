import assert from 'node:assert/strict';
const add=([a,b],[c,d])=>[a+c,b+d], prod=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], cj=([a,b])=>[a,-b], neg=([a,b])=>[-a,-b], e=t=>[Math.cos(t),Math.sin(t)], sq=([a,b])=>a*a+b*b;
const zero=[0,0],mat=(a,b)=>[a,b,neg(cj(b)),cj(a)], D=t=>mat(e(t),zero);
const mx=(a,b)=>[0,1,2,3].map(i=>add(prod(a[i&2],b[i&1]),prod(a[(i&2)+1],b[(i&1)+2])));
const dagger=a=>[cj(a[0]),cj(a[2]),cj(a[1]),cj(a[3])], exp=(u,t)=>mat([Math.cos(t*Math.sqrt(sq(u))),0],prod([sq(u)?Math.sin(t*Math.sqrt(sq(u)))/Math.sqrt(sq(u)):t,0],u));
let checks=0;const check=(v)=>{assert(v);checks++;};
const ratios=[];
for(const L of [384,768,1536,3072,6144])for(const n of [1,2,4,7]){
 const phi=2*Math.PI*n/(L*L), b=Math.sqrt(phi), F=x=>Math.max(0,1-Math.abs(b*x)); 
 for(const sign of [-1,1]){
  let h=0,norm=0,fd=0;
  for(let x=-Math.ceil(1/b)-2;x<=Math.ceil(1/b)+2;x++){
   const f=F(x),g=F(x+1),u=[f,0],v=[0,sign*f],w=[0,sign*g];
   const vv=[u,w,neg(prod(e(2*phi*(x+1)),u)),neg(prod(e(2*phi),v))];
   const sum=vv.reduce(add,zero);let cross=0;
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=prod(vv[i],cj(vv[j]))[1];
   const h0=Math.cos(phi)*sq(sum)-2*Math.sin(phi)*cross;
   const d2=step=>{
    const P=t=>mx(mx(mx(exp(u,t),mx(exp(w,t),D(phi*(x+1)))),dagger(exp(u,t))),dagger(mx(exp(v,t),D(phi*x))));
    return (2*Math.cos(phi)-P(step)[0][0]-P(-step)[0][0])/(step*step);
   };
   const h1=(4*d2(0.002)-d2(0.004))/3;check(Math.abs(h0-h1)<4e-9);
   norm+=2*f*f;h+=h0;fd+=h1;
  }
  const lim=sign===-1?-1.3:4.7,ratio=h/(phi*norm);
  check(Math.abs(ratio-lim)<20*b);check(Math.abs(h-fd)<1e-7*norm);
  if(L===6144)ratios.push([n,sign,ratio]);
 }
}
console.log(JSON.stringify({checks,ratios}));
