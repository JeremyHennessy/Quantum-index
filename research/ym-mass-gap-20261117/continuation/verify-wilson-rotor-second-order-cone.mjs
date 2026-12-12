// Verify compact rotor differential algebra on exact quaternion polynomials.
// Finite algebra/comparison fixtures, not a simulation of gauge-field propagation.
const A=(b,m)=>{if(!b)throw Error(m);};
const N=4, q=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const E=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?1:0));
const k=e=>e.join(""), p=(e,v=1)=>v?new Map([[k(e),v]]):new Map();
function ax(a,b,c=1){const o=new Map(a);for(const [z,v] of b){const r=(o.get(z)||0)+c*v;if(r)o.set(z,r);else o.delete(z);}return o;}
function inc(a,i){return new Map([...a].map(([s,v])=>{const e=s.split("").map(Number);e[i]++;return [k(e),v];}));}
const zero=()=>new Map();
const deriv=(a,r)=>{
 let o=zero();
 for(const [s,c] of a){
  const e=s.split("").map(Number);
  for(let i=0;i<N;i++)if(e[i]){
   const f=e.slice();f[i]--;const d=p(f,c*e[i]);
   for(let j=0;j<N;j++){const v=q(E[r],E[j])[i];if(v)o=ax(o,inc(d,j),v);}
  }
 }
 return o;
};
const cas=a=>[1,2,3].reduce((r,s)=>ax(r,deriv(deriv(a,s),s),-1),zero());
const U=g=>E.reduce((r,ei,i)=>r.map((v,j)=>g.reduce((w,f,l)=>ax(w,inc(f,i),q(ei,E[l])[j]),v)),Array.from({length:N},zero));
const TG=(g,r)=>E.map((_,i)=>g.reduce((z,f,j)=>ax(z,f,q(E[r],E[j])[i]),zero()));
const eq=(a,b)=>ax(a,b,-1).size===0;
let calc=0,cov=0,geometry=0,powerChecks=0,coord=0,rank=0;
for(let i=0;i<=6;i++)for(let j=0;j<=6-i;j++)for(let l=0;l<=6-i-j;l++)for(let m=0;m<=6-i-j-l;m++){
 const scalar=p([i,j,l,m]);
 for(let a=1;a<=3;a++){A(eq(cas(deriv(scalar,a)),deriv(cas(scalar),a)),"Lie invariance of C");cov++;}
 for(let s=0;s<N;s++){
  const f=E.map((_,i)=>i===s?scalar:zero()),v=U(f), uCf=U(f.map(cas));
  const lhs=v.map((y,i)=>ax(cas(y),uCf[i],-1));
  let rhs=v.map(y=>ax(zero(),y,-3));
  for(let a=1;a<=3;a++){const td=TG(v.map(x=>deriv(x,a)),a);rhs=rhs.map((z,i)=>ax(z,td[i],-2));}
  A(lhs.every((x,i)=>eq(x,rhs[i])),"exact rotor equivariant differential identity");calc++;
 }
}
for(const n of [4,5,6,7]){
 const mod=x=>((x%n)+n)%n, key=(x,j)=>[...x.map(mod),j].join(","), sh=(x,i)=>x.map((v,j)=>v+(i===j));
 const near=new Map();
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const x=[a,b,c],kk=[key(x,i),key(x,j),key(sh(x,i),j),key(sh(x,j),i)];
   for(const k of kk){const row=near.get(k)??new Map();for(const z of kk)row.set(z,(row.get(z)||0)+1);near.set(k,row);}
 }
 for(const [key0,r] of near){
   A([...r.values()].reduce((s,k)=>s+k,0)===16,"native two-step row count");
   const center=s=>{const v=s.split(",").map(Number);return v.slice(0,3).map((x,i)=>2*x+(i===v[3]));};
   const x=center(key0);
   for(const k of r.keys()){
     const d=center(k).map((z,i)=>Math.min(Math.abs(z-x[i]),2*n-Math.abs(z-x[i])));
     A(d.reduce((a,b)=>a+b*b,0)<=4,"metric per native dependency");geometry++;
   }
 }
}
// Independent finite-range path series: adjacency I plus nearest-neighbors with positive weights.
// Signed momenta do not appear in this scalar comparison. Four time iterations cost eight powers.
for(const size of [9,13,24])for(const t of [0.01,0.07,0.5,1,3,8])for(const c of [0.1,1,7]){
 let v=Array(size).fill(0),s=Array(size).fill(0);v[0]=s[0]=1;
 let t2=1;const mu=0.5,z=Math.sqrt(3*c*Math.exp(mu));
 for(let a=1;a<=64;a++){
  v=v.map((u,i)=>u+(i?v[i-1]:0)+(i+1<size?v[i+1]:0));
  t2*=c*t*t/((2*a)*(2*a-1));s=s.map((x,i)=>x+t2*v[i]);
 }
 for(let i=0;i<size;i++){
   A(s[i]<=Math.exp(-mu*i)*Math.cosh(z*t)*(1+1e-12),"weighted second-order domination");powerChecks++;
 }
}
for(let R=1n;R<=128n;R++){
 let s=0n;for(let j=0n;j<=R;j++)s+=(j+1n)*j*(j+2n);
 A(4n*s===(R+1n)*(R+2n)*R*(R+3n),"local spectral-kernel polynomial cost");rank++;
}
for(const [l,k,g] of [[1,1000,1],[0.1,100,60],[0.01,2,90],[2,1000,1]]){
 const old=32*Math.E*l*g,newv=Math.E*l*Math.sqrt(12*g/k);
 A(newv<old,"strict new improvement test");coord++;
}
console.log(JSON.stringify({calc,cov,geometry,powerChecks,coord,rank}));