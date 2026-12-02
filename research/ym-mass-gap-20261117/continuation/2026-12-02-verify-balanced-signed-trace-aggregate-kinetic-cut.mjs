import assert from "node:assert/strict";
let seed=20261202;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const add=(a,b,c)=>a.map((x,i)=>x+c*b[i]);
const close=(a,b)=>assert.ok(Math.abs(a-b) <= 1e-9*(1+Math.abs(a)+Math.abs(b)));
let trials=0;
for(let z=0;z<1000;z++) {
 const n=2+z%8, m=2+(z>>3)%8, ndata=n*m;
 const row=Array.from({length:n},(_,i)=>i===0||rand()>.3);
 const col=Array.from({length:m},(_,i)=>i===0||rand()>.4);
 const P=Array.from({length:ndata},(_,i)=>row[Math.floor(i/m)]&&col[i%m]);
 const U=P.map((q,i)=>i===0?Math.pow(10,-(z%8)):(rand()-.5)*(q&&z%3===0?.003:1));
 const mk=()=>U.map(()=>8*rand()-4);
 const F=mk(), G=mk();
 const Q=x=>x.map((y,i)=>P[i]?y:0);
 const D=x=>x.map((y,i)=>P[i]?0:y);
 const Z=dot(U,U), Zp=dot(Q(U),Q(U)), t=dot(D(U),D(U))/Z, k=Zp/Z;
 const f=dot(F,U)/Z,g=dot(G,U)/Z;
 const Bf=add(F,U,-f),Bg=add(G,U,-g);
 const c=dot(Bf,Bg)/Z;
 const fp=dot(Q(F),Q(U))/Zp,gp=dot(Q(G),Q(U))/Zp;
 const cp=dot(Q(F),Q(G))/Zp-fp*gp;
 const leak=dot(D(Bf),D(Bg))/Z, df=dot(D(Bf),D(U))/Z, dg=dot(D(Bg),D(U))/Z;
 close(k*cp,c-leak-df*dg/k);
 close(k+t,1);
 const epsfg=Math.sqrt(dot(D(Bf),D(Bf))*dot(D(Bg),D(Bg)))/Z;
 assert.ok(Math.abs(cp-c)<=t*Math.abs(c)/k+epsfg/(k*k)+1e-8*(1+Math.abs(cp)));
 if (P.some(x=>!x)) trials++;
 for(const B of [Bf,Bg,U]) {
   const s=(a)=>B.reduce((x,b,i)=>x+(a(i)?b*b:0),0);
   assert.ok(dot(D(B),D(B))<=s(i=>!row[Math.floor(i/m)])+s(i=>!col[i%m])+1e-10);
 }
}
let enumeration=0;
for(const beta of [1,2,5,10,50,100,500]){
 const cost=n=>n*(n+2)/(beta+n+1);
 const S=Array.from({length:10000},(_,n)=>(n+1)**2*Math.exp(-cost(n))).reduce((a,b)=>a+b);
 assert.ok(S<12*(1+beta)**1.5);
 for(const l of [1,2,4,8,12]) {
   let count=0;
   for(let i=0;cost(i)<=l;i++)for(let j=0;cost(i)+cost(j)<=l;j++) {
     count+=(i+1)**2*(j+1)**2;
     enumeration++;
   }
   assert.ok(count<=Math.exp(l)*S*S);
 }
}
console.log("PASS: 1000 signed covariance checks ("+trials+" nontrivial losses), "+enumeration+" representation-pair checks.");
