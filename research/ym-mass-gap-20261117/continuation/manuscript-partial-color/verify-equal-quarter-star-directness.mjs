// Exact modular bracket-basis checks of the star rank and examples.
const p=1009, chk=(ok,m)=>{if(!ok)throw Error(m);}, b=[1,20,400,8000,160000,3200000];
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const cuts=[[0,5],[1,5],[2,5],[3,5],[4,5]];
function monomials(w) {
 const out=[];
 function rec(i,r,es) {
  if(i===15){
   if(r.some(Boolean))return;
   let f=new Map([[0,1]]);
   for(const [x,y] of es){
    if(y===5)continue; // [i6]=1 after fixing the central spinor.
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

let total=0;
const R=(n,k)=>(n+1)*(k+1)**2-k*(k+1)*(k+2)/2;
for(let n=1;n<=180;n++)for(let k=0;k<=Math.floor(n/2);k++){
 chk(R(n,k)===(k?R(n,k-1):0)+(n+1)*(2*k+1)-3*k*(k+1)/2,"Clebsch sum");total++;
}
for(const [n,k,want] of [[4,0,25],[9,1,185]]){
 const out=[];for(let i=0;i<5;i++){const w=Array(6).fill(n);w[i]=w[5]=k;out.push(...monomials(w));}
 chk(rank(out,want+1)===want,"direct sum in actual invariant polynomial coordinates");total++;
}
const out=[];
for(let i=0;i<3;i++){const w=Array(6).fill(1);w[i]=w[5]=0;out.push(...monomials(w));}
chk(rank(out,7)===5,"Plücker non-direct sum");total++;
let seed=3712;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);
for(let j=0;j<800;j++){
 const s=1+rnd(17),ell=1+rnd(5),q=Array.from({length:ell},()=>rnd(s+1)),cols=[];
 for(let i=0;i<ell;i++){
  const a=1+i*13+rnd(12);let pen=[1];
  for(let u=0;u<q[i];u++){const w=Array(pen.length+1).fill(0);pen.forEach((b,k)=>{w[k]=(w[k]+b*a)%p;w[k+1]=(w[k+1]+b)%p;});pen=w;}
  for(let a=0;a<=s-q[i];a++)cols.push([new Map(pen.map((b,k)=>[k+a,b]))]);
 }
 chk(rank(cols,s+2)===Math.min(s+1,q.reduce((t,k)=>t+s-k+1,0)),"binary interpolation rank");total++;
}
console.log(JSON.stringify({total,n9Rank:185,n9Survive:320,quarterLimit:[437,512]}));
