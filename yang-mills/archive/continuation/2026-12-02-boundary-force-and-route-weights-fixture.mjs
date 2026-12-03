// Moment fixtures for the boundary quotient and exact product path weights.
let n=0;
for(const beta of [.5,2,9,30])for(const b of [.1,1.2,2.4]){
 const sum=(x,h)=>{let z=0,f=0,a=0,fa=0,g=0,fg=0;
  for(let i=0;i<6000;i++){
   const u=2*Math.PI*i/6000,w=Math.exp(beta*Math.cos(x-u)+.7*Math.cos(2*u)),f0=Math.sin(u)+Math.cos(3*u),s=-Math.sin(x-u),gate=Math.exp(beta*(Math.cos(x+h-u)-Math.cos(x-u)));
   z+=w;f+=w*f0;a+=w*s;fa+=w*f0*s;g+=w*gate;fg+=w*f0*gate;
  }return [f/z,beta*(fa/z-f*a/z**2),fg/g-f/z];};
 const s=sum(b,.21),e=1e-5,fd=(sum(b+e,0)[0]-sum(b-e,0)[0])/(2*e);
 if(Math.abs(fd-s[1])>2e-8||Math.abs(sum(b+.21,0)[0]-s[0]-s[2])>3e-12)throw Error("bare quotient derivative");n+=2;
}
const conv=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
for(const L of [3,5,9])for(const J of [4,7,12]){
 const H=2*(J+3)*L+1,roll=Array(L).fill(1/L);let a=[1];
 for(let j=0;j<J;j++)a=conv(a,roll);
 const start=Array(H).fill(0),z=(H-a.length)/2;
 if(!Number.isInteger(z))throw Error("odd centered support");
 a.forEach((x,i)=>start[z+i]=x);
 const uni=Array(H).fill(1/H), A=Math.max(...start);
 for(let k=0;k<4;k++){
  // Exact product route occupancy: axes before k use destination; after k source.
  const transFactors=Array.from({length:3},(_,i)=>i<k?uni:start);
  const long=Array.from({length:H-1},(_,x)=>{
   const pa=start.slice(0,x+1).reduce((s,v)=>s+v,0),pb=(x+1)/H;
   return pa*(1-pb)+(1-pa)*pb;
  });
  const mass=long.reduce((s,v)=>s+v,0)*transFactors.reduce((s,a)=>s*a.reduce((s,v)=>s+v,0),1);
  const max=Math.max(...long)*transFactors.reduce((s,t)=>s*Math.max(...t),1);
  const sq=long.reduce((s,v)=>s+v*v,0)*transFactors.reduce((s,t)=>s*t.reduce((u,v)=>u+v*v,0),1);
  if(mass>H||sq>max*mass+1e-13||max>Math.max(A,1/H)**3+1e-13)throw Error("route weights");n+=3;
 }
}
console.log(n+" quotient and weighted path identities passed.");
