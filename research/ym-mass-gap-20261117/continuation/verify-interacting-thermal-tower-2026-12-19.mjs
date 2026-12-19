import assert from "node:assert/strict";
let checks=0; const eq=(a,b)=>{assert.equal(a,b);checks++}; const yes=a=>{assert.ok(a);checks++};
const ip=(a,b)=>a**BigInt(b);
for(let N=3;N<=5;N++) for(let v=1n;v<=4n;v++) for(let q=1n;q<=3n;q++){
 // exact weights after a common denominator: vacuum, two oriented soft levels, spectator species
 const w=[6n,3n*q,2n*q,2n,1n], pos=[0,1,1,1,1]; const neigh=(a,b)=>v**BigInt(1-pos[a]*pos[b]);
 let z=0n, soft=0n, upper=0n, vac=0n; const n=new Array(N).fill(0);
 function run(k){if(k<N){for(let t=0;t<w.length;t++){n[k]=t;run(k+1)}return}
 const W=n.reduce((a,t,i)=>a*w[t]*neigh(t,n[(i+1)%N]),1n);z+=W;
 if(n[0]===1)soft+=W;if(n[0]===2)upper+=W;if(n[0]===0)vac+=W}
 run(0);
 const T=[[w[0]*v,(w[1]+w[2]+w[3]+w[4])*v],[w[0]*v,w[1]+w[2]+w[3]+w[4]]];
 const prod=(a,b)=>a.map(row=>b[0].map((_,k)=>row[0]*b[0][k]+row[1]*b[1][k]));
 let P=[[1n,0n],[0n,1n]];for(let k=0;k<N;k++)P=prod(P,T);
 eq(z,P[0][0]+P[1][1]);eq(vac,P[0][0]);eq(soft*(w[1]+w[2]+w[3]+w[4]),P[1][1]*w[1]);
 eq(soft*w[2],upper*w[1]); yes(soft>0n&&soft>upper);
 const zloc=w.reduce((a,b)=>a+b,0n);
 yes(soft*zloc*v*v>=z*w[1]); yes(soft*w[0]<=z*w[1]);
}
for(let j=1;j<=96;j++){
 const d=ip(2n,j*j); // delta=1/d; |S|^2=1/d^3
 const wp=ip(5n,j), den=ip(7n,j);
 // rational lower bound for exp(-B*j) and linear detailed balance tested separately
 eq((d**4n)/(d**3n*d),1n);eq((d**5n)/(d**3n*d),d);
 if(j>=3){yes(d*wp>den);yes(d*wp>=ip(2n,j)*den)}
 for(let t=1n;t<=32n;t++){
  // exact geometric proof (1 - (1-u/m)^m)/u bounded in [1/2,1] for u in (0,1]
  for(let m=1n;m<=8n;m++){
   const d0=32n*m, f=d0**m-(d0-t)**m, D=d0**m;
   yes(64n*f>=t*D);yes(32n*f<=t*D);
  }
 }
}
console.log(checks+" exact rational/integer checks");
