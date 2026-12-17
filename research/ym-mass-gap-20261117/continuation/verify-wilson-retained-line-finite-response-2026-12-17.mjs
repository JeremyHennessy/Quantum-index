// Exact lattice incidence and robustness-budget check. Node >=18.
const assert=(q,m)=>{if(!q)throw Error(m)};
let faces=0,scoreLinks=0,tilts=0;
for(const L of [6,8,10])for(let d=0;d<4;d++)for(let v=0;v<4;v++)if(d!==v){
 const w=[0,1,2,3].filter(k=>k!==d&&k!==v);
 const plus=(x,j)=>x.map((b,k)=>k===j?(b+1)%L:b);
 const active=(x,j)=>j===d&&(x[w[0]]+x[w[1]])%2===0&&x[v]>0&&x[v]<L-1;
 const line=x=>x.filter((_,j)=>j!==v).join(",");
 const edges=new Map();
 for(let n=0;n<L**4;n++){
  const x=Array.from({length:4},(_,j)=>Math.floor(n/L**j)%L);
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
   const p=[[x,a],[plus(x,a),b],[plus(x,b),a],[x,b]];
   const l=p.filter(([y,j])=>active(y,j));
   if(l.length>1)assert(l.length===2&&line(l[0][0])===line(l[1][0])&&(a===v||b===v),"factorization");
   if(l.length)faces++;
   for(const [y,j] of p) if(j===d&&!active(y,j)&&(y[w[0]]+y[w[1]])%2===1&&l.length){
    assert(l.length===1&&l[0][0][v]===y[v],"single-site direct score");
    let key=y.join(",");
    if(!edges.has(key))edges.set(key,[]);
    edges.get(key).push(line(l[0][0]));
   }
  }
 }
 for(const arr of edges.values()){assert(arr.length===4&&new Set(arr).size===4,"four distinct touched lines");scoreLinks++;}
}
// For stride r, selected windows at starts 3r apart cannot share a station or internal bond.
// A perturbation of one or two score sites deletes at most two selected windows.
for(let r=2;r<=31;r++)for(let p=0;p<90*r;p+=r-1){
 const windows=Array.from({length:30},(_,j)=>[3*j*r,3*j*r+2*r]);
 for(const q of [p,p+1,p+r,p+17*r]){
  const n=windows.filter(([l,u])=>[p,q].some(x=>l<=x&&x<=u)).length;
  assert(n<=2,"window deletion budget");tilts++;
 }
}
console.log(JSON.stringify({faces,scoreLinks,tilts}));
