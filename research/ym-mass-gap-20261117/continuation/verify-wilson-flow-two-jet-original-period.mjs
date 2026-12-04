import assert from 'node:assert/strict';
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)for(let c=-4n;c<=4n;c++){
 const q=a*a+b*b+c*c,den=1n+q,x=1n-q, v=[2n*a,2n*b,2n*c];
 let frob=0n;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const r=i===j?x:v[3-i-j];frob+=r*r;
 }
 eq(frob,2n*den*den+x*x);
 eq(12n*frob+12n*x*x,24n*(den*den+x*x));
}
for(const n of [4,5]){
 const faces=[], byLink=new Map();
 const index=x=>x.reduce((t,k)=>t*n+k,0);
 for(let start=0;start<n**4;start++){
  let z=start,p=Array(4);for(let k=3;k>=0;k--){p[k]=z%n;z=Math.floor(z/n)}
  const step=(i)=>{const u=[...p];u[i]=(u[i]+1)%n;return index(u);};
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const E=[start*4+i,start*4+j,step(i)*4+j,step(j)*4+i];
   const id=faces.length;faces.push(E);
   for(const e of E){if(!byLink.has(e))byLink.set(e,[]);byLink.get(e).push(id);}
  }
 }
 for(let i=0;i<faces.length;i++){
  const hits=faces[i].flatMap(e=>byLink.get(e)).filter(j=>j!==i);
  eq(hits.length,20);eq(new Set(hits).size,20);
 }
}
for(let h=-7n;h<=7n;h++)for(let g=-9n;g<=9n;g++){
 // Let g=sum neighboring deficits, so sum neighbor x is 20−g.
 eq(24n*(1n+(1n-h)**2n)+3n*(1n-h)*(20n-g),
  108n-108n*h-3n*g+24n*h*h+3n*h*g);
}
console.log(checks+" exact Hessian, periodic-incidence, and centered expansion assertions passed.");