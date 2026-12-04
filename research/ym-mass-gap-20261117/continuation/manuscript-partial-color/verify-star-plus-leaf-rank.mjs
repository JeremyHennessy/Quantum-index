// Exact modular bracket-basis checks of the star rank and examples.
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

function coeff(c,k){
 if(k<0)return 0;
 let P=[1];for(const n of c){const Q=[];for(let a=0;a<P.length;a++)for(let j=0;j<=n;j++)Q[a+j]=(Q[a+j]||0)+P[a];P=Q;}
 return P[k]||0;
}


const cg=(a,b)=>Array.from({length:Math.min(a,b)+1},(_,j)=>Math.abs(a-b)+2*j);
function dim(w){const s=w.slice(0,5).reduce((a,b)=>a+b,0),d=(s-w[5])/2;return d<0||d%1?0:coeff(w.slice(0,5),d)-coeff(w.slice(0,5),d-1);}
const all=[...cuts,[0,1]],sub=(w,e)=>w.map((n,j)=>n-(e.edge.includes(j)?e.q:0));
function compute(w,K){
 const e=all.map((edge,i)=>({edge,q:Math.max(0,Math.ceil((w[edge[0]]+w[edge[1]]-K[i])/2)),k:K[i]}));
 const ok=x=>x.k>=0&&x.q<=Math.min(...x.edge.map(i=>w[i]))&&dim(sub(w,x))>0;
 const good=e.map(ok),d=e.map((v,j)=>good[j]?dim(sub(w,v)):0);
 if(e.slice(0,5).reduce((s,v,j)=>s+(good[j]?w[5]-v.q+1:0),0)>w[5]+1)return null;
 let disjoint=0,saturation=0;
 if(good[5]){
  for(let j=2;j<5;j++)if(good[j])disjoint+=dim(sub(sub(w,e[j]),e[5]));
  for(const J of cg(w[2],w[3]))for(const L of cg(J,w[4])){
   const m=(a,b,c,k)=>cg(a,b).filter(x=>x<=k&&cg(c,L).includes(x)).length;
   const D=m(w[0],w[1],w[5],Infinity);
   const da=m(w[0],w[5],w[1],K[0]),db=m(w[1],w[5],w[0],K[1]),de=m(w[0],w[1],w[5],K[5]);
   chk(da+db<=D,"star direct on cluster");
   saturation+=Math.max(0,da+db+de-D);
  }
 }
 return {rank:d.reduce((a,b)=>a+b,0)-disjoint-saturation,disjoint,saturation,good,e};
}
let sd=7419,checked=0,nonzero=0,sat=0;
const rng=n=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)%n);
function check(w,K){
 const ans=compute(w,K);if(!ans)return null;
 const out=[];
 for(let j=0;j<6;j++)if(ans.good[j])out.push(...monomials(sub(w,ans.e[j]),Array(ans.e[j].q).fill(ans.e[j].edge)));
 chk(rank(out,ans.rank+1)===ans.rank,JSON.stringify({w,K,ans}));checked++;if(ans.rank)nonzero++;if(ans.saturation)sat++;
 return ans;
}
const n9=check(Array(6).fill(9),Array(6).fill(2));
chk(n9.rank===204&&n9.disjoint===18&&n9.saturation===0,"equal quarter six-cut rank");
const n4=check(Array(6).fill(4),[0,0,0,0,0,6]);
chk(n4.saturation===5,"nonzero triangle saturation");
for(let n=2;n<=4;n++)for(let k=0;k<10;k++)check(Array(6).fill(n),[0,0,0,0,0,k-1]);
for(let j=0;j<110;j++)check(Array.from({length:6},()=>rng(4)),Array.from({length:6},()=>rng(6)-1));
for(let k=0;k<=180;k++){let s=0;for(let i=0;i<=k;i++)for(let j=0;j<=k;j++)s+=2*Math.min(i,j)+1;chk(s===(k+1)*(2*k*k+4*k+3)/3,"J2 closed form");}
console.log(JSON.stringify({checked,nonzero,sat,n9:{D:505,survives:301},n4:{rank:n4.rank,saturation:n4.saturation},J2Checks:181}));
