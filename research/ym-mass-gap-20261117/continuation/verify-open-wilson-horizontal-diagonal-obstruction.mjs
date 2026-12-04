const run=()=>{
let exact=0,numerical=0;
function ok(x){if(!x)throw Error("check "+exact);exact++}
function near(x,y,tol=5e-12){if(Math.abs(x-y)>tol*Math.max(1,Math.abs(x),Math.abs(y)))throw Error("numeric "+[x,y]);numerical++}
const results=[];
for(const L of [1,2,3,4,5,6,8,12,16,24,32,48,64]){
 const N=L+1,lambda1=4*Math.sin(Math.PI/(2*N))**2,lambda=2*lambda1;
 const phi=Array.from({length:N},(_,i)=>Math.sqrt(2/N)*Math.cos(Math.PI*(i+.5)/N));
 const psi=Array.from({length:L},(_,i)=>(phi[i+1]-phi[i])/Math.sqrt(lambda1));
 const d=x=>Array.from({length:L},(_,i)=>x[i+1]-x[i]);
 const dt=x=>Array.from({length:N},(_,i)=>(x[i-1]||0)-(x[i]||0));
 const w=x=>x.reduce((s,a)=>s+a*a,0);
 near(w(phi),1);near(w(psi),1);
 d(dt(psi)).forEach((z,i)=>near(z,lambda1*psi[i]));
 const c=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>psi[i]*psi[j]/Math.sqrt(lambda)));
 const f=(a,i,j)=>a[i]?.[j]||0;
 function star(c){
  return [
   Array.from({length:L},(_,i)=>Array.from({length:N},(_,j)=>f(c,i,j)-f(c,i,j-1))),
   Array.from({length:N},(_,i)=>Array.from({length:L},(_,j)=>f(c,i-1,j)-f(c,i,j)))
  ];
 }
 const [x,y]=star(c);
 const curl=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>x[i][j]+y[i+1][j]-x[i][j+1]-y[i][j]));
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)near(f(x,i-1,j)-f(x,i,j)+f(y,i,j-1)-f(y,i,j),0);
 const [u,v]=star(curl);
 let mass=0,inc=0;
 const deg=i=>i===0||i===L?1:2;
 for(let i=0;i<L;i++)for(let j=0;j<N;j++){
  near(u[i][j],lambda*x[i][j]);near(v[j][i],lambda*y[j][i]);
  const b=x[i][j]**2+y[j][i]**2;mass+=b;inc+=b*(deg(j)+4-4/N);
 }
 near(mass,1);near(inc,6-4/N-4/N*Math.cos(Math.PI/(2*N))**2);
 ok(inc>=3-1e-12&&inc<=6+1e-12);
 results.push([L,lambda,inc,2*lambda/(lambda+inc)]);
}
function pairing(a){
 if(!a.length)return 1;let z=0;
 for(let i=1;i<a.length;i++)if(a[0]===a[i])z+=pairing(a.slice(1,i).concat(a.slice(i+1)));
 return z;
}
let m2=0,m4=0;
for(let i=0;i<3;i++){m2+=pairing([i,i]);for(let j=0;j<3;j++)m4+=pairing([i,i,j,j]);}
ok(m2===3&&m4===15);ok(36-24*m2+4*m4===24);ok(4*m2===12);
return {exact,numerical,results};
};
console.log(run());
