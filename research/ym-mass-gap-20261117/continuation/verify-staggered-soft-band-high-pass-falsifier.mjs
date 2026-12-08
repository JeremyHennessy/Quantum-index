const ck=(p,m)=>{if(!p)throw Error(m)};
let modes=0, integrals=[];
for(const a of [1/4,1/8,1/16,1/32]){
 const M=36,K=3,h=2*K/M;let I=0, J=0;
 for(let i=0;i<M;i++)for(let j=0;j<M;j++)for(let k=0;k<M;k++){
  const xs=[i,j,k].map(u=>-K+(u+.5)*h),w2=xs.reduce((s,x)=>s+4*Math.sin(a*x/2)**2/a**2,0),w=Math.sqrt(w2+w2**6);
  const c=(Math.sin(a*xs[1])/a)**2/(2*w)*Math.exp(-w), p=4*Math.cos(a*xs[0]/2)**2, d=4*Math.sin(a*xs[0]/2)**2;
  ck(Math.abs(p+d-4)<1e-14,"stagger sign"); I+=2*(c*p)**2;J+=2*(c*d)**2;modes++;
 }
 integrals.push([a,I*h**3/(2*Math.PI)**3,J*h**3/(2*Math.PI)**3]);
}
ck(integrals.at(-1)[1]>1e4*integrals.at(-1)[2],"nonzero folded channel");
const factorial=n=>n<=1?1n:BigInt(n)*factorial(n-1);
ck(8n*4n*factorial(4)*5n===3n*8n*5n*32n,"angular and radial prefactor");
console.log({modes,integrals});
