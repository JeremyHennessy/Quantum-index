// Exact finite checks; math proof of the weighted estimate lives in the companion.
const A=(x,m)=>{if(!x)throw Error(m)};
const P=65521,M=x=>((x%P)+P)%P;
const inds=Array.from({length:5},(_,i)=>i);
const co=(a,b)=>add(mul(a,b),mul(b,a),-1);
const add=(a,b,s=1)=>a.map((r,i)=>r.map((x,j)=>M(x+s*b[i][j])));
const mul=(a,b)=>a.map(r=>inds.map(j=>M(r.reduce((s,x,i)=>s+x*b[i][j],0))));
const diag=f=>inds.map(i=>inds.map(j=>i===j?f(i):0));
let seed=28133;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%103};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let jacobi=0;
for(let i=0;i<1024;i++){
 const D=diag(rand),Df=diag(rand),X=inds.map(()=>inds.map(rand));
 const W=add(X,X.map((r,i)=>r.map((_,j)=>X[j][i])));
 const Wf=add(mul(W,W),W,2);
 const H=add(D,W,7),Hf=add(Df,Wf,7);
 A(same(co(Hf,co(H,W)),add(co(H,co(Df,W)),co(W,co(H,Hf)))),"exact matched weighted commutator");
 jacobi++;
}
const basis=Array.from({length:8},(_,i)=>Array.from({length:4},(_,k)=>k===i%4?(i<4?1:-1):0));
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
let hit=0,corr=0,prod=0,cross=0;
for(const x of basis)for(const p of basis)for(const q of basis){
 const wp=dot(x,p),wq=dot(x,q),r=dot(p,q),psi=2*r;
 const dp=p.map((t,i)=>t-wp*x[i]),dq=q.map((t,i)=>t-wq*x[i]);
 A(dot(dp,dq)===r-wp*wq,"quaternion cross-gradient");
 corr+=psi*dot(dp,dq);prod+=psi*wp*wq;cross+=psi*r;hit++;
}
A(8*corr===3*hit&&8*prod===hit&&2*cross===hit,"exact Haar-second-moment bent-loop coefficient");
const L=5,N=[0,1,2,3,4],sites=N.flatMap(x=>N.flatMap(y=>N.map(z=>[x,y,z])));
const key=(x,mu)=>x.join(",")+":"+mu;
const step=(x,mu)=>x.map((v,i)=>i===mu?(v+1)%L:v);
const face=(x,mu,nu)=>[key(x,mu),key(x,nu),key(step(x,mu),nu),key(step(x,nu),mu)];
const P1=face([0,0,0],0,1),P2=face([0,0,0],0,2),fams=sites.flatMap(x=>[[0,1],[0,2],[1,2]].map(([i,j])=>face(x,i,j)));
const xor=(a,b)=>[...a.filter(x=>!b.includes(x)),...b.filter(x=>!a.includes(x))].sort().join("|");
const target=xor(P1,P2);let bent=0;
for(let i=0;i<fams.length;i++)for(let j=i+1;j<fams.length;j++)if(xor(fams[i],fams[j])===target)bent++;
A(bent===1,"unique perpendicular pair at its original six-link perimeter");
let plaquettes=0;
for(let i=0;i<128;i++){
 const z=inds.map(rand),corners=z.slice(0,4);
 const edges=[(z[0]+z[1])/2,(z[1]+z[2])/2,(z[2]+z[3])/2,(z[3]+z[0])/2];
 const center=corners.reduce((x,y)=>x+y,0)/4;
 A(edges.reduce((x,y)=>x+center-y,0)===0,"one-face weighted gradient cancellation");plaquettes++;
}
console.log(JSON.stringify({jacobi,quaternionMomentFixtures:hit,bentBoundaryPairs:bent,oneFaceCancels:plaquettes}));
