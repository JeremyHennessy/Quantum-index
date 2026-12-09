// Exact arithmetic checks for endpoint splitting, conditional cancellation and spectral conversion.
import assert from 'node:assert/strict';
const out={pages:0,plaquettes:0,activeIncidence:0,unstaggeredAdjacentRejected:0,centeredPairChecks:0,spectralChecks:0};
const link=(x,y,z,t,d)=>[x,y,z,t,d].join(',');
function page(side,s,length,stagger){
 const marks=new Set();
 for(let x=1;x<=length;x++){
  if(!stagger||s>1||x%2===0)marks.add(link(x,1,1,0,0));
  if(!stagger||s>1||x%2===1)marks.add(link(x,1,1,s,0));
 }
 let max=0;
 function shifted(v,d){
  const b=v.slice();++b[d];
  if(d<3)b[d]%=side;
  return b;
 }
 for(let t=0;t<=s;t++)for(let z=0;z<side;z++)for(let y=0;y<side;y++)for(let x=0;x<side;x++){
  for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
   if(t===s&&e===3)continue;
   const v=[x,y,z,t], w=shifted(v,d),a=shifted(v,e);
   const keys=[link(...v,d),link(...w,e),link(...a,d),link(...v,e)];
   const q=keys.filter(k=>marks.has(k)).length;
   max=Math.max(max,q);
   if(stagger){++out.plaquettes;out.activeIncidence+=q;}
  }
 }
 if(stagger){assert.equal(max,1);++out.pages;}else{assert.equal(s,1);assert.equal(max,2);++out.unstaggeredAdjacentRejected;}
}
for(const n of [6,7,8,10,12])for(const s of [1,2,3])for(const l of [3,n-2]){
 page(n,s,l,true);if(s===1)page(n,s,l,false);
}
// Four Haar bins. Every density is normalized, with relative error <= 1/4.
const square=x=>x*x;
const seq=[];
for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++){
 const d=-a-b-c;if(d>=-2n&&d<=2n)seq.push([a,b,c,d]);
}
const norm=f=>f.reduce((n,z)=>n+z*z,0n);
const dot=(f,g)=>f.reduce((n,z,i)=>n+z*g[i],0n);
for(const f of seq)for(const g of seq){
 if(norm(f)*norm(g)===0n)continue;
 for(let j=0;j<3;j++){
  const p=seq[(out.centeredPairChecks+7*j+8)%seq.length];
  const q=seq[(out.centeredPairChecks*7+3*j+77)%seq.length];
  const r=seq[(out.centeredPairChecks*13+19*j+21)%seq.length];
  const s=seq[(out.centeredPairChecks*17+5*j+2)%seq.length];
  // The exterior mixtures have correlated conditionals, with potentially opposite signs.
  const numerator=dot(f,p)*dot(g,q)+2n*dot(f,r)*dot(g,s);
  // E(fg) = numerator / 3072. Haar variances are norm(f)/4 and norm(g)/4.
  assert(square(numerator)<=square(48n)*norm(f)*norm(g));
  ++out.centeredPairChecks;
 }
}
assert.equal(dot([1n,-1n,1n,-1n],[1n,-1n,1n,-1n])/4n,1n);
// Same Haar mark at both ends: correlated instead of product, so zero means alone pay nothing.
for(let s=1n;s<=12n;s++)for(let u=0n;u<=8n;u++)for(let v=0n;v<=8n;v++)for(let w=0n;w<=8n;w++){
 // A eigenvalues 1,1/2,1/8, keep first two. Multiply by 8^s.
 const lo=u*u+v*v, heat=u*u*(8n**s)+v*v*(4n**s)+w*w;
 assert(lo*(8n**s)<=heat*(2n**s));++out.spectralChecks;
}
console.log(JSON.stringify(out));
