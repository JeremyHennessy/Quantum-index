// Exact modular bracket-basis checks of the star rank and examples.
const p=1009, chk=(ok,m)=>{if(!ok)throw Error(m);}, b=[1,9,81,729,6561,59049];
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const cuts=[[0,5],[1,5],[2,5],[3,5],[4,5]];
function monomials(w) {
 const out=[];
 function rec(i,r,es) {
  if(i===15){
   if(r.some(Boolean))return;
   let f=new Map([[0,1]]);
   for(const [x,y] of es){
    const g=new Map();
    for(const [j,c] of f){const a=j+b[y],z=j+b[x];g.set(a,((g.get(a)||0)+c)%p);g.set(z,((g.get(z)||0)+p-c)%p);}
    f=g;
   }
   out.push([f,cuts.map(A=>es.filter(([x,y])=>A.includes(x)!==A.includes(y)).length)]);return;
  }
  const [x,y]=E[i];if(r.slice(0,x).some(Boolean))return;
  for(let j=0;j<=Math.min(r[x],r[y]);j++){
   const s=r.slice();s[x]-=j;s[y]-=j;
   rec(i+1,s,es.concat(Array(j).fill(E[i])));
  }
 }
 rec(0,w,[]);return out;
}
function inv(x){let r=1,k=p-2;while(k){if(k%2)r=r*x%p;x=x*x%p;k=Math.floor(k/2);}return r;}
function rank(cs,cap){
 if(!cap)return 0;
 const piv=new Map();
 for(const [f] of cs){
  const v=new Map([...f].filter(([,x])=>x));
  while(v.size){
   let i=Infinity;for(const j of v.keys())if(j<i)i=j;
   const a=v.get(i);
   if(!piv.has(i)){const k=inv(a);piv.set(i,[...v].map(([j,x])=>[j,x*k%p]));if(piv.size===cap)return cap;break;}
   for(const [j,z] of piv.get(i)){const x=((v.get(j)||0)-z*a%p+p)%p;if(x)v.set(j,x);else v.delete(j);}
  }
 }
 return piv.size;
}

function coeff(c,k){
 if(k<0)return 0;
 let P=[1];for(const n of c){const Q=[];for(let a=0;a<P.length;a++)for(let j=0;j<=n;j++)Q[a+j]=(Q[a+j]||0)+P[a];P=Q;}
 return P[k]||0;
}
function calc(w,K){
 const d=(w.reduce((a,b)=>a+b,0)-2*w[5])/2,c=w.slice(0,5);
 if(!Number.isInteger(d)||d<0)return [0,0,true,0,false];
 const qr=K.map((k,i)=>Math.max(0,Math.ceil((w[i]+w[5]-k)/2)));
 const active=qr.map((q,i)=>K[i]>=0&&q<=Math.min(w[i],w[5])?q:null);
 let C=0,clipped=0,cond=true,oversub=false;
 for(let I=1;I<32;I++){
  const cap=[...c];let n=0,R=0,ok=true;
  for(let i=0;i<5;i++)if(I>>i&1){const q=active[i];if(q===null){ok=false;break;}n++;cap[i]-=q;R+=q;}
  if(!ok)continue;
  if(n<=2&&R>w[5]+1)cond=false;
  const delta=coeff(cap,d)-coeff(cap,d-1), s=n%2?1:-1;C+=s*delta;
  clipped+=s*Math.max(0,delta);if(n>=3&&delta<0)oversub=true;
 }
 return [coeff(c,d)-coeff(c,d-1),C,cond,clipped,oversub];
}
let seed=776,checks=0,countF=0,graphs=0,clippedFail=0,overBoundWitness=null;
const draw=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>20)%m;};
const ws=[...Array.from({length:5},(_,i)=>Array(6).fill(i)),...Array.from({length:22},()=>Array.from({length:6},()=>draw(5)))];
for(const w of ws){
 const ms=monomials(w);graphs+=ms.length;
 const sampleK=[...Array.from({length:9},(_,i)=>Array(5).fill(i-1)),[4,4,4,-1,-1],...Array.from({length:14},()=>Array.from({length:5},()=>draw(10)-1))];
 for(const K of sampleK){
  const [D,R,ok,cl,isOver]=calc(w,K); const expanded=ms.filter(([,v])=>v.some((x,i)=>x<=K[i]));
  if(ok){const nr=rank(expanded,R);chk(nr===R,JSON.stringify({w,K,nr,R}));checks++;if(isOver)countF++;if(cl!==R){clippedFail++;if(!overBoundWitness)overBoundWitness={w,K,R,cl,D};}}
 }
}
const w=[4,4,4,4,4,8], K=Array(5).fill(4), cases=monomials(w);
const [D,R,good,cl]=calc(w,K);
chk(D===64&&R===60&&cl===70&&good&&rank(cases.filter(([,v])=>v.some(x=>x<=4)),R)===60,"nontrivial unequal star example");
console.log({nontrivial:w,D,R,cl,shapes:ws.length,graphs,checks,countF,clippedFail,overBoundWitness});
