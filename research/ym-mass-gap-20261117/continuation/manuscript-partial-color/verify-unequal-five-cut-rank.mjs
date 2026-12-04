// Node.js: independent six-spinor bracket ranks over F_1009.
const p=1009, chk=(ok,m)=>{if(!ok)throw Error(m);}, b=[1,5,25,125,625,3125];
const cg=(x,y)=>Array.from({length:Math.min(x,y)+1},(_,i)=>Math.abs(x-y)+2*i);
const mult=(x,y,z,w,K)=>cg(x,y).filter(q=>q<=K&&cg(z,w).includes(q)).length;
function exact(w,K){
 let D=0,W=0,over=0;
 for(const A of cg(w[0],w[1]))for(const B of cg(w[2],w[3])){
  const v=w[4],s=w[5],d=mult(A,B,v,s,Infinity);D+=d;
  if(!d||A<=K[0]||B<=K[1])continue;
  const t=mult(A,B,v,s,K[2])+mult(A,v,B,s,K[3])+mult(A,s,B,v,K[4]);
  W+=Math.max(0,d-t);over+=+(t>d);
 }return [D,D-W,over];
}
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const cuts=[[0,1],[2,3],[4,5],[0,1,4],[0,1,5]];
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
let shapes=0,checks=0,graphs=0,oversubscribed=0,empty=0;
const samples=[[0,0,0,0,0,0],[1,0,0,0,0,0],[4,0,0,0,0,0],[1,1,1,1,1,1],[2,2,2,2,2,2],[3,3,3,3,3,3],[4,4,4,4,4,4],[4,1,4,1,0,0],[3,1,4,2,0,2],[3,2,1,4,1,3]];
let seed=552;
const draw=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>20)%m;};
for(let i=0;i<30;i++)samples.push(Array.from({length:6},()=>draw(5)));
for(const w of samples){
 const cs=monomials(w);graphs+=cs.length;shapes++;
 const sampleCuts=[[0,0,0,0,0],[-1,-1,4,4,4],[2,0,1,4,2],[8,0,0,0,0],[0,2,0,1,3]];
 for(let i=0;i<9;i++)sampleCuts.push(Array.from({length:5},()=>draw(7)-1));
 for(const K of sampleCuts){
  const [D,R,O]=exact(w,K), selected=cs.filter(([,v])=>v.some((x,i)=>x<=K[i]));
  chk(rank(cs,D)===D&&rank(selected,R)===R,"missing modular minor "+w+" / "+K+" "+D+" "+R);
  checks++;oversubscribed+=O;empty+=+(D===0);
 }
}
console.log({shapes,checks,graphs,oversubscribed,empty});
