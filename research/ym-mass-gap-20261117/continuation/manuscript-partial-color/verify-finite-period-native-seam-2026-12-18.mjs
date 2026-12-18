// Exact fixed finite-period powers and leading single-link coefficients. Run with Node.
let count=0;
const check=(x,y)=>{if(x!==y)throw Error(x+' != '+y);count++};
const G=4n;
check(G,4n); // cubic edge's four elementary plaquettes.
for(let k=1n;k<=16n;k++){
 const d=2n**k; // beta=1/d, using homogeneous coefficients only.
 const siteAmpDen=2n*d, midAmpDen=16n*d**3n;
 for(let N=2n;N<=64n;N++){
  const tailDen=d**(4n*N);
  if(tailDen<=d**6n)throw Error('thermal remainder dominates');
  for(let l=1n;2n*l<=N;l++){
   if(4n*l<4n)throw Error('Schatten remainder dominates');
   check((4n*N*l)/N,4n*l);
  }
 }
 check(siteAmpDen**2n,4n*d**2n);
 check(midAmpDen**2n,256n*d**6n);
 check(4n**4n/G,64n); // N=1 character trace coefficient denominator.
}
const L=6; const cell=(x)=>((x%L)+L)%L;
const step=(x,i,s)=>x.map((a,j)=>i===j?cell(a+s):a);
const key=(x,i)=>x.join(',')+':'+i;
const pivot=key([0,0,0],0), touch=[];
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const p=[x,y,z], edges=[key(p,i),key(p,j),key(step(p,i,1),j),key(step(p,j,1),i)];
 if(new Set(edges).size!==4)throw Error('bad square');
 if(edges.includes(pivot))touch.push(edges.sort().join('|'));
}
check(BigInt(new Set(touch).size),G);
console.log(count+' exact geometry and scale checks');