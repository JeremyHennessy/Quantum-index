// Exact adjoint average over the proper signed-permutation subgroup.
function perm(x){return x.length?x.flatMap((a,i)=>perm(x.filter((_,j)=>i!==j)).map(y=>[a,...y])):[[]]}
const gs=[];for(const p of perm([0,1,2]))for(let s=0;s<8;s++){
 const parity=p.reduce((n,a,i)=>n+p.slice(i+1).filter(b=>a>b).length,0);
 const sign=[0,1,2].map(i=>s&(1<<i)?-1:1);
 if((parity%2?-1:1)*sign.reduce((a,b)=>a*b,1)===1)gs.push(v=>p.map((a,j)=>sign[j]*v[a]));
}
let n=0;
for(let k=0;k<256;k++)for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const A=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>(k*(i+1)+(j+4)*(7+i))%53-26));
 const e=i=>[0,1,2].map(j=>i===j?1:0);
 const avg=gs.reduce((s,g)=>{const x=g(e(i)),y=g(e(j));return s+x.reduce((r,xi,i)=>r+xi*A[i].reduce((t,a,j)=>t+a*y[j],0),0)},0);
 if(avg!==(i===j?8*(A[0][0]+A[1][1]+A[2][2]):0))throw Error("rotation");
 n++;
}
let modes=0;for(let N=8;N<=256;N+=4)for(const [u,v] of [[1,0],[0,-2],[.3,.8],[5,-4]]){
 let s=0;for(let x=0;x<N;x++)s+=(u*Math.cos(2*Math.PI*x/N)+v*Math.sin(2*Math.PI*x/N))**2;
 if(Math.abs(2*s/N-u*u-v*v)>1e-11)throw Error("link weights");
 modes++;
}
console.log({orbitAverageChecks:n,modeChecks:modes});
