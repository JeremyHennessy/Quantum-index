// Paper II revision B.2: independent interface and weighted-character check.
const A=(x)=>{if(!x)throw Error('failed at '+checks); checks++;};
let checks=0;
const edges=[[0,2],[1,2],[0,3],[1,3],[0,4],[1,4],[0,5],[1,5],[2,3],[2,4],[0,1]];
const gap=(n,q,x,y)=>Math.max(7*q+6-2*x,6*q+Math.max(x,y)+4)-n;
const E=Array(6).fill(0);
for(let q=1;q<=81;q++)for(let r=0;r<8;r++)for(let x=0;x<=q;x++)for(let y=0;y<=q;y++){
 const n=8*q+r,s=q+1,m=n-q,a=s-x,b=s-y,d=m+x,p=m+y,e=n+1-(a+2*s+b),t=q-y;
 if(gap(n,q,x,y)>0){A(q<6);E[q]++;}
 if(gap(n,q,x,y)>0&&q<=2)continue;
 A(e>q+x&&e>q+y&&e>q+t&&n-(2*s+b)>=q+x+2*a&&n-(s+b)>=q-x+2*s&&q+x+2*a<d);
 const j0=x,j1=q;
 A(2*s-2<n+y-j1&&n+y+j1<2*p&&j1-y<=s+b&&j0>=0);
 A(t===0||(n<2*m-b&&n+2*y+q-x+2*t<2*p-s));
 if(gap(n,q,x,y)<=0){A(m>=2*(a+2*s)&&a+2*s>=b);A(n>=6*q+4-2*x);}
}
A(String(E)==='0,16,24,21,10,6');
let middle=0,paritySaved=0;
for(let q=1;q<=100;q++)for(let r=0;r<8;r++)for(let x=0;x<=q;x++){
 const n=8*q+r,s=q+1,m=n-q,a=s-x,p=m+x;
 if(n<Math.max(7*q+6-2*x,6*q+x+4))continue;
 for(let b=1;b<=Math.max(0,5-r-4*x);b++)if(n<7*q+2*b+4){
   middle++;const w=b-2*a+p-1;
   if(n===7*q+2*b+3)paritySaved+=Array.from({length:q+1},(_,i)=>i).flatMap(i=>Array.from({length:q+1},(_,j)=>j).filter(j=>i<j&&s+x<=w-i-j&&w-i-j<p)).length;
 }
}
A(middle===42);A(paritySaved===410);
const M=[];
for(let mask=0;mask<2048;mask++){let seen=new Set(),es=[],ok=true;for(let i=0;i<11;i++)if(mask&(1<<i)){es.push(i);for(const v of edges[i]){if(seen.has(v))ok=false;seen.add(v)}}if(ok)M.push({mask,es});}
A(String([0,1,2,3].map(k=>M.filter(m=>m.es.length===k).length))==='1,11,22,4');
const permutations=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
let subchecks=0;
for(const [n,x,y,expected,expectedSigns] of [[8,0,0],[11,1,1,627,[173,160,153,141]],[16,2,0],[21,0,0,3647,[982,896,925,844]],[23,2,2],[25,1,2],[48,1,5]]){
 const q=Math.floor(n/8),D=[n,n,n+2*x,n,n,n+2*y];
 for(const [gi,p] of permutations.entries()){
  const permMask=(b)=>edges.reduce((m,[a,c],i)=>{if(!(b&(1<<i)))return m;const k=edges.findIndex(v=>v.includes(p[a])&&v.includes(p[c]));return m|(1<<k)},0);
  const fixed=M.filter(m=>permMask(m.mask)===m.mask),trs=new Map(),mult=new Map();
  for(const b of fixed){
   const r=[...D];let reversed=0,images=[];
   for(const i of b.es){const [u,v]=edges[i],pow=(D[u]+D[v])/2-q;r[u]-=pow;r[v]-=pow;
    const k=edges.findIndex(e=>e.includes(p[u])&&e.includes(p[v]));images.push(k);if(edges[k][0]!==p[u])reversed+=pow;}
   let inv=0;for(let i=0;i<images.length;i++)for(let j=i+1;j<images.length;j++)inv+=+(images[i]>images[j]);
   let w=new Map([[0,1]]),seen=new Set();
   for(let a=0;a<6;a++)if(!seen.has(a)){let i=a,l=0;do{seen.add(i);A(r[i]===r[a]);l++;i=p[i]}while(i!==a);
    const z=new Map();for(const [k,c] of w)for(let f=-r[a];f<=r[a];f+=2)z.set(k+l*f,(z.get(k+l*f)||0)+c);w=z;
   }
   const value=(-1)**reversed*((w.get(0)||0)-(w.get(2)||0));trs.set(b.mask,[value,(-1)**(inv+b.es.length)*value]);
  }
  for(const b of [...fixed].reverse()){let v=trs.get(b.mask)[0];for(const [c,d] of mult)if((c&b.mask)===b.mask)v-=d;mult.set(b.mask,v);}
  for(let J=0;J<2048;J++)if(permMask(J)===J){
   const e=fixed.filter(o=>(o.mask&J)===o.mask).reduce((s,m)=>s+trs.get(m.mask)[1],0);
   const m=[...mult].filter(([b])=>!(b&J)).reduce((s,[,v])=>s+v,0);
   A(e===m);subchecks++;
   if(expected&&J===2047){if(gi===0)A(e===expected);if(expectedSigns)A(e===expectedSigns.reduce((s,v,k)=>s+v*(-1)**((gi&1)*(k&1)+((gi>>1)&1)*((k>>1)&1)),0));}
  }
 }
}
console.log(JSON.stringify({checks,subchecks,onset:E,centralMiddle:middle,paritySaved,matchings:M.length}));
