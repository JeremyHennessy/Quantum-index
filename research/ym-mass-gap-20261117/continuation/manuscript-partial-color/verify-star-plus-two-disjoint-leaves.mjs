// Exact modular bracket-basis checks for the seven-cut calculation.
const p=1009, chk=(ok,m)=>{if(!ok)throw Error(m);}, b=[1,20,400,8000,160000,3200000];
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const cuts=[[0,5],[1,5],[2,5],[3,5],[4,5]];
function monomials(w,prepend=[]) {
 const out=[];
 function rec(i,r,es) {
  if(i===15){
   if(r.some(Boolean))return;
   let f=new Map([[0,1]]);
   for(const [x,y] of [...es,...prepend]){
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

const edges=[...cuts,[0,1],[2,3]];
let rankChecks=0,jChecks=0;
for(const [n,k] of [[4,0],[5,0],[6,0],[9,1]]){
 const R=(n+1)*(k+1)**2-k*(k+1)*(k+2)/2;
 const J2=(k+1)*(2*k*k+4*k+3)/3;
 const J3=(k+1)**3-k*(k+1)*(k+2)/2;
 const expected=7*R-7*J2+J3;
 const columns=edges.flatMap(edge=>monomials(Array(6).fill(n).map((v,i)=>edge.includes(i)?k:v),Array(n-k).fill(edge)));
 chk(rank(columns,expected+1)===expected,"seven-cut rank "+n+","+k);rankChecks++;
 if(n===9)chk(expected===222,"n9 rank");
}
for(let k=0;k<=34;k++){
 let total=0;
 for(let x=0;x<=k;x++)for(let y=0;y<=k;y++)for(let z=0;z<=k;z++)if(Math.abs(x-y)<=z&&z<=x+y)total++;
 chk(total===(k+1)**3-k*(k+1)*(k+2)/2,"J3 formula");jChecks++;
}
console.log(JSON.stringify({rankChecks,jChecks}));
