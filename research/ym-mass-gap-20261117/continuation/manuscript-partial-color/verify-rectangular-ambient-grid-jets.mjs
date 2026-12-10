// Exact ambient jet checks; run with Node.js.
function verify(){
const P=1009;
const mod=x=>((x%P)+P)%P;
const assert=(x,m)=>{if(!x) throw Error(m);};
const power=(x,n)=>{let r=1;for(;n;n>>=1,x=mod(x*x))if(n&1)r=mod(r*x);return r;};
const inv=Array.from({length:P},(_,x)=>x?power(x,P-2):0);
function choose(n,k){let c=1;for(let i=1;i<=k;i++)c=c*(n-i+1)/i;return c;}
function triples(d){const a=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)for(let k=0;k<=d-i-j;k++)a.push([i,j,k]);return a;}
function grid(p,q,variant){return Array.from({length:p},(_,i)=>variant?2*i*i+i-3:i).flatMap(a=>Array.from({length:q},(_,j)=>{const b=variant?j*j+2*j-5:j;return [b,a,mod(a*b)];}));}
let entries=0, fixtures=0, inc=0;
function nullity(p,q,m,d,variant){
 if(d<0)return 0;
 const mon=triples(d), jets=triples(m-1), pivots=[];
 let rank=0;
 for(const pt of grid(p,q,variant)){
  const v=pt.map(x=>Array.from({length:d+1},(_,n)=>power(x,n)));
  for(const j of jets){
   const row=Int32Array.from(mon,e=>e.some((x,i)=>x<j[i])?0:mod(j.reduce((c,k,i)=>mod(c*mod(choose(e[i],k)*v[i][e[i]-k])),1)));
   entries+=row.length;
   for(let col=0;col<row.length;col++){
    const x=row[col]; if(!x)continue;
    const old=pivots[col];
    if(old){for(let z=col+1;z<row.length;z++)row[z]=mod(row[z]-x*old[z]);}
    else{const s=inv[x];for(let z=col+1;z<row.length;z++)row[z]=mod(row[z]*s);pivots[col]=row;rank++;break;}
   }
  }
 }
 fixtures++;
 return mon.length-rank;
}
const dims=[]; 
for(const [p,q,M] of [[2,2,5],[2,3,5],[2,4,5],[2,7,7],[3,3,5],[3,4,6],[3,5,4],[4,4,4]])for(let v=0;v<2;v++){
 const pts=grid(p,q,v);
 for(const [b,a] of pts)for(const [B,A,Z] of pts){assert((mod(a*b-a*B-b*A+Z)===0)===(a===A||b===B),"tangent incidence");inc++;}
 for(let m=1;m<=M;m++){
 const d=p===2?2*m-2*Math.floor(m/(q+1))-Number(m%(q+1)===q):q===3?Math.ceil(9*m/5):2*m;
 assert(nullity(p,q,m,d-1,v)===0,`prior degree ${p},${q} ${m} ${v}`);
 if(p===2&&m<=5){ let dim=0; for(let c=0;c<=d;c++)dim+=Math.max(0,c+1-q*Math.max(0,m-d+c))*Math.max(0,d-c+1-q*Math.max(0,m-c)); assert(nullity(p,q,m,d,v)===dim,`two-line block dimension ${q},${m}`); }
 if(p>=3&&(q>=4||m===5)){
  const want=p===3&&q===4?1+Math.floor(m/6):1;
  const got=nullity(p,q,m,d,v);assert(got===want,`threshold ${p},${q}; m=${m}: ${got}`);
  if(v===0&&((p===3&&q===4)||q===3))dims.push([p,q,m,d,got]);
 }
 }
}
return {fixtures,entries,inc,dims,prime:P};
}
console.log(JSON.stringify(verify(),null,2));
