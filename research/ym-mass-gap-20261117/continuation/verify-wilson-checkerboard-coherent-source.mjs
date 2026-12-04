// Node 18+. Exact shell quadratic and checkerboard nonalias checks; source derivative numerics separate.
const check=(p,m)=>{if(!p)throw Error(m)};
const S=(n)=>n.reduce((a,b)=>a+b,0n);
let varCases=0, geom=0, num=0;
for(let k=0;k<400;k++){
 const x=Array.from({length:6},(_,j)=>BigInt((k*(j+4)*(j+1)+j*j*19) % 97-48)), s=S(x);
 const ss=S(x.map(e=>e*e));
 let pair=0n;for(let i=0;i<6;i++)for(let j=0;j<i;j++)pair+=(x[i]-x[j])**2n;
 check(pair===6n*ss-s*s,"complete star/Schur");
 check(S(x.map(z=>(6n*z-s)**2n))===6n*pair,"centered source radii");
 varCases++;
}
for(let W=4;W<=12;W+=2)for(let H=4;H<=12;H+=2)for(let D=4;D<=12;D+=2){
 for(let x=0;x<W;x++)for(let y=0;y<H;y++)for(let z=0;z<D;z++){
  if((x+y+z)%2)continue;
  const n=[[x+1,y,z],[x-1,y,z],[x,y+1,z],[x,y-1,z],[x,y,z+1],[x,y,z-1]].map(([a,b,c])=>[(a+W)%W,(b+H)%H,(c+D)%D]);
  check(n.every(([a,b,c])=>(a+b+c)%2===1)&&new Set(n.map(e=>e.join(","))).size===6,"one black link per face");
  geom++;
 }
}
function radial(x){
 let m=0,b=0,ss=0; const n=4096;
 for(let i=0;i<n;i++){
  const t=(i+.5)*Math.PI/n, c=Math.cos(t), p=Math.sin(t)**2*Math.exp(x*(c-1));
  m+=p;b+=p*c;ss+=p*c*c;
 }
 return [b/m,ss/m-(b/m)**2];
}
for(const be of [.1,.5,1,2,10,50,100])for(let k=0;k<10;k++){
  const u=[1+k/9,-1-k/9, 2-k/8,-2+k/8,0,0],t=1e-4;
  const R=u.reduce((s,x)=>s+Math.cos(x*t),0);
  const [L,V]=radial(6*be);
  const diff=(L-radial(be*R)[0]*Math.cos(t*u[0]))/t**2;
  const theory=(L*u[0]**2+be*V*u.reduce((s,x)=>s+x*x,0))/2;
  check(Math.abs(diff-theory)<1e-5,"actual Haar conditional coefficient");num++;
}
console.log(`${varCases} exact star identities, ${geom} checkerboard sites, ${num} numerical Haar coefficients passed`);
