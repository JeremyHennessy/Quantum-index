// Node >=18. Independent finite weighted-current and spectator controls.
import assert from 'node:assert/strict';
let state=20261216,next=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2**32);
const expect=(a,b)=>assert.ok(Math.abs(a-b)<=3e-11*(1+Math.abs(a)+Math.abs(b)),a+" != "+b);
let laws=0,spectators=0;
for(let n=3;n<=11;n++)for(let rep=0;rep<24;rep++){
 const w=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x;y<n;y++)w[x][y]=w[y][x]=1+Math.floor(next()*(rep%2?25:3));
 const mu=w.map(r=>r.reduce((a,b)=>a+b)),total=mu.reduce((a,b)=>a+b);
 const Q=w.map((r,i)=>r.map(v=>v/mu[i]));
 const J=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=1;x<n;x++)for(let y=x+1;y<n;y++){
  const a=Math.floor(5*next())+1;
  for(const [i,j] of [[0,x],[x,y],[y,0]]){J[i][j]+=a;J[j][i]-=a;}
 }
 const R=J.map((r,x)=>r.map((v,y)=>v/w[x][y]));
 // Add a nontrivial gradient to ensure closure cancels it.
 const H=R.map((r,x)=>r.map((v,y)=>v+(x*x-y*y)/n));
 let d=0,A=0,B=0,C=0,off=0,on=0,Amax=0,A0=0,D0=0,E0=0;
 const g=Q.map((row,x)=>row.reduce((a,q,z)=>a+q*H[x][z],0));
 for(let x=0;x<n;x++){
  expect(Q[x].reduce((v,q,y)=>v+q*R[x][y],0),0);
  for(let y=0;y<n;y++){
   const r=R[x][y],m=w[x][y]/total; d+=m*r*r;
   let delta=0;
   for(let z=0;z<n;z++){
    const qx=Q[x][z],qy=Q[y][z],sm=Math.min(qx,qy),ux=qx-sm,uy=qy-sm;
    const cr=H[x][y]+H[y][z]+H[z][x];
    expect(cr,r+R[y][z]-R[x][z]);
    C+=m*sm*cr*cr;on+=m*sm*r*cr;
    B+=m*ux*R[x][z]**2;D0+=m*ux*H[x][z]**2;delta+=ux;
    off+=m*r*(ux*(r-R[x][z])+uy*R[y][z]);
   }
   A+=m*delta*r*r;A0+=m*delta*H[x][y]**2;E0+=m*(H[x][y]-g[x]+g[y])**2;Amax=Math.max(Amax,delta);
  }
 }
 expect(d,on+off);
 assert.ok(d<=E0+1e-9 && E0<=C+3*A0+6*D0+1e-9);
 assert.ok(d<=Math.sqrt(d*C)+A+2*Math.sqrt(A*B)+1e-9);
 if(1-Amax-2*Math.sqrt(Amax)>0)
  assert.ok(d*(1-Amax-2*Math.sqrt(Amax))**2<=C+1e-9);
 laws++;
}
const bin=(n,k)=>{let x=1;for(let j=1;j<=k;j++)x*=((n-j+1)/j);return x};
for(const r of [0.15,0.4,0.8])for(const m of [1,2,4,8]){
 const r0=r**m,p=(1-r0)**2/((1-r0)**2+(1+r0)**2),bc=2*Math.sqrt(p*(1-p));
 const overlap=d=>Array.from({length:d+1},(_,k)=>bin(d,k)*Math.min(
   p**k*(1-p)**(d-k),p**(d-k)*(1-p)**k)).reduce((a,b)=>a+b,0);
 for(let n=1;n<=16;n++){
  let e=0;
  for(let d=0;d<=n;d++){
   assert.ok(overlap(d)<=bc**d+1e-11);
   e+=bin(n,d)*p**d*(1-p)**(n-d)*overlap(d);
  }
  assert.ok(e<=(1-p+p*bc)**n+1e-11);spectators++;
 }
}
console.log({weighted_laws:laws,spectator_configurations:spectators});
