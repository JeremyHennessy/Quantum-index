import assert from 'node:assert/strict';
// Gauss-Legendre on [0,1], checked against beta-integral monomials.
function gauss(n){
 const pts=[];
 for(let i=1;i<=n;i++){
  let z=Math.cos(Math.PI*(i-.25)/(n+.5)),d=0;
  for(let t=0;t<30;t++){
   let a=1,b=z;for(let j=2;j<=n;j++)[a,b]=[b,((2*j-1)*z*b-(j-1)*a)/j];
   d=n*(z*b-a)/(z*z-1);
   const z1=z-b/d;if(Math.abs(z1-z)<1e-15){z=z1;break;}z=z1;
  }
  pts.push([(1+z)/2,1/((1-z*z)*d*d)]);
 }
 return pts;
}
const f=[1];for(let i=1;i<=30;i++)f.push(i*f.at(-1));
let phase=0,moment=0;
for(const D of [6,9,12,20,26]){
 const M=D+1,n=Math.ceil((Math.floor(D/2)+1)/2),g=gauss(n);
 for(let a=0;a<=D;a++)for(let b=0;a+b<=D;b++)for(let c=0;a+b+c<=D;c++)for(let d=0;a+b+c+d<=D;d++){
   assert.equal((a-b)%M===0,a===b);assert.equal((c-d)%M===0,c===d);phase++;
   if(a===b&&c===d){
    const actual=g.reduce((s,[x,w])=>s+w*x**a*(1-x)**c,0);
    assert.ok(Math.abs(actual-f[a]*f[c]/f[a+c+1])<2e-13);moment++;
   }
 }
}
console.log(JSON.stringify({phase,moment}));