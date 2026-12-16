// Exact branch algebra in dyadic units, plus finite Gibbs enumeration.
let checks=0;
const check=(b,m)=>{if(!b)throw Error(m);checks++;};
for(let j=1;j<=12;j++){
 const u=1n<<BigInt(j**4+1), s=2n*u; // units: g^6/u, omega=2 units
 const a=BigInt(j*(j+2))*u*4096n;
 const H=[[a+1n,1n],[1n,a+1n]], D=[[s,0n],[0n,0n]];
 const R=[[1n-s,1n],[1n,1n]];
 const lo=[1n,-1n],hi=[1n,1n];
 const mv=(A,v)=>A.map(r=>r[0]*v[0]+r[1]*v[1]);
 const dot=(v,w)=>v[0]*w[0]+v[1]*w[1];
 check(H.every((row,r)=>row.every((x,c)=>x===D[r][c]+R[r][c]+(r===c?a:0n))),'exact decomposition');
 check(mv(H,lo).every((x,k)=>x===a*lo[k]),'lower level');
 check(mv(H,hi).every((x,k)=>x===(a+2n)*hi[k]),'upper level');
 check(dot(lo,mv(H,hi))-dot(lo,mv(D,hi))===-s,'exact signed transition');
 check((H[0][0]-s/2n)*(H[1][1])>H[0][1]**2n,'positive A');
 check(a>0n&&s>0n,'positive B and global gap block');
}
for(const V of [2,3,4]) for(const beta of [.5,1,2]) for(const qJ of [.02,.1]){
 const arr=[{j:0,k:0,q:0,e:0,p:0},{j:1,k:0,q:1,e:3,p:0},{j:1,k:0,q:1,e:3+1/64,q1:1,p:1},{j:1,k:1,q:1,e:6,p:0}];
 const H=s=>s.reduce((v,a,i)=>v+a.e+qJ*a.q*s[(i+1)%V].q,0);
 let Z=0, inLower=0, direct=0, noHot=0;
 const walk=s=>{if(s.length<V){for(const a of arr)walk([...s,a]);return;}
  const e=H(s), w=Math.exp(-beta*e);Z+=w;
  for(let i=0;i<V;i++)if(s[i]===arr[1]){
   const f=[...s];f[i]=arr[2];const add=(w-Math.exp(-beta*H(f)))/V;
   inLower+=w/V;direct+=add;if(e<=3)noHot+=add;
  }
 };
 walk([]);
 check(Math.abs((direct-inLower*(-Math.expm1(-beta/64)))/Z)<1e-13,'independent pair count');
 check(direct>0&&noHot<direct,'spectators add common energy without changing Bohr line');
}
for(const beta of [1,3,10])for(const eps of [.01,.1,1]){
 const logRatio=j=>-beta*j*(j+2)+eps*j**4*Math.LN2;
 check(logRatio(100)>logRatio(50)&&logRatio(50)>100,'divergent normalized comparison');
}
console.log({checks,types:'exact BigInt blocks and floating-point finite trace / log-scale witnesses'});
