// Node 24. Exact original-polynomial evaluation adapted from the preceding referee.
const A=(v,m)=>{if(!v)throw Error(m)};
const P=65521,mod=x=>((x%P)+P)%P;
function pow(x,n){let y=1;while(n){if(n&1)y=mod(y*x);x=mod(x*x);n>>=1}return y}
function inverse(x){A(x!==0,"zero inverse");return pow(x,P-2)}
const pairs=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
const pid=(a,b)=>pairs.findIndex(([i,j])=>i===a&&j===b);
const full=d=>sum(d);
function tableaux(d){
 if(d.some(x=>x<0)||full(d)%2)return [];
 const S=full(d)/2, result=[], q=[];
 const tail=arr(7).map(i=>sum(d.slice(i)));
 function v(i,R){
  if(i===6){
   if(R!==0)return;
   const t=q.flatMap((n,j)=>Array(n).fill(j)),u=d.flatMap((n,j)=>Array(n-q[j]).fill(j));
   A(t.length===S&&u.length===S,"tableau size");
   if(t.some((a,j)=>a>=u[j]))return;
   const m=new Uint16Array(15);
   for(let k=0;k<t.length;k++)m[pid(t[k],u[k])]++;
   result.push(m);return;
  }
  for(let r=Math.max(0,R-tail[i+1]);r<=Math.min(d[i],R);r++){q[i]=r;v(i+1,R-r);}
 }
 v(0,S);return result;
}
function reduce(d,list){
 const dd=d.slice();
 for(const [i,j,m]of list){dd[i]-=m;dd[j]-=m;}
 return dd;
}
const dim=(d,E=[])=>tableaux(reduce(d,E)).length;
function edgeLists(t){
 const [X,Y]=t.deg,x=t.x,y=t.y;
 const S=[...x.map((s,i)=>[0,i+2,X+1-s]),...y.map((s,i)=>[1,i+2,Y+1-s])];
 return {S,L:[2,3,t.chord],C:[0,1,t.center]};
}
const disj=(a,b)=>!a.slice(0,2).some(i=>b.slice(0,2).includes(i));
const arr=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((s,x)=>s+x,0);

const gen=(a,b,m)=>arr(Math.max(0,Math.min(a,b)-m+1)).map(i=>a+b-2*(m+i));
function cg(d,M,E){
 const ll=arr(6).filter(i=>!M.some(k=>E[k].slice(0,2).includes(i))), F=M.map(i=>E[i]);
 while(ll.length)F.push([ll.shift(),ll.shift(),0]);
 const [a,b,c]=F.map(([i,j,k])=>gen(d[i],d[j],k));let r=0;
 for(const x of a)for(const y of b)for(const z of c)if(x+y>=z&&x+z>=y&&y+z>=x&&(x+y+z)%2===0)r++;
 return r;
}
const equal=(n,q)=>({deg:arr(6).map(()=>n),x:arr(4).map(()=>q+1),y:arr(4).map(()=>q+1),chord:n-q,center:n-q});
const fixtures=[
 [equal(4,0),1024,31431], [equal(9,1),24,31898], [equal(15,2),0,31918],
 [{deg:[8,7,7,10,8,8],x:[2,1,1,1],y:[2,1,1,1],chord:6,center:7},24,32019],
];
function check(f,num,salt){
 const {S,L,C}=edgeLists(f),E=[...S,L,C],d=f.deg,faces=[];
 for(let mask=1;mask<1024;mask++){
   const i=arr(10).filter(k=>mask&(1<<k));
   if(i.length<=3&&i.every((k,j)=>i.slice(j+1).every(l=>disj(E[k],E[l]))))faces.push({mask,len:i.length,c:cg(d,i,E)});
 }
 const D=arr(4).map(i=>sum(faces.filter(x=>x.len===i).map(x=>x.c)));
 A(faces.filter(x=>x.len===2).length===17&&faces.filter(x=>x.len===3).length===2,"matching count");
 const rank=mask=>sum(faces.filter(x=>(mask&x.mask)===x.mask).map(x=>(x.len===2?-1:1)*x.c));
 const atoms=faces.map(x=>sum(faces.filter(y=>(x.mask&y.mask)===x.mask).map(y=>((y.len-x.len)%2?-1:1)*y.c)));
 const tot=rank(1023);
 A(atoms.every(x=>x>=0)&&sum(atoms)===tot,"atom ledger");
 for(let i=0;i<10;i++)A(sum(atoms.filter((v,j)=>faces[j].mask&(1<<i)))===cg(d,[i],E),"restores each cut rank");
 if(num===0)return {d,tot,D,checks:0,atomOnly:true};
 let seed=salt;
 const ran=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>5)%P};
 const K=tot+5, max=Math.max(...d);
 const rows=arr(K).map(()=>{
   const x=[0,1];while(x.length<6){const t=ran();if(!x.includes(t))x.push(t)}
   return pairs.map(([i,j])=>{const x1=mod(x[j]-x[i]),k=[1]; for(let p=1;p<=max;p++)k[p]=mod(k[p-1]*x1);return k});
 });
 const cols=E.map(([i,j,m],e)=>{
 const b=tableaux(reduce(d,[[i,j,m]]));A(b.length===cg(d,[e],E),"CG equals tableau count");
 return b.map(v=>{v[pid(i,j)]+=m;const use=arr(15).filter(k=>v[k]);return Int32Array.from(rows,row=>{let z=1;for(const k of use)z=mod(z*row[k][v[k]]);return z})});
 });
 const masks=num===1024?arr(num):num<0?[1023,511,767,255,1023^(1<<2),1023^(1<<7),1023^(1<<8),1023^(1<<9)]:[0,1023,255,511,767,...arr(10).map(i=>1023^(1<<i)),...arr(9).map(()=>ran()%1024)];
 for(const mask of masks){
   const want=rank(mask),lim=want+5,piv=new Array(lim);let n=0;
   for(let e=0;e<10;e++)if(mask&(1<<e))for(const raw of cols[e]){
     const v=raw.slice(0,lim);
     for(let i=0;i<lim;i++)if(v[i]){
       const z=v[i],a=piv[i];
       if(!a){const inv=inverse(z);for(let j=i;j<lim;j++)v[j]=mod(v[j]*inv);piv[i]=v;n++;break}
       for(let j=i;j<lim;j++)v[j]=mod(v[j]-z*a[j]);
     }
   }
   A(n===want,"genuine subfamily lower rank "+mask+" "+n+" != "+want);
 }
 return {d,tot,D,checks:masks.length,tripleDimensions:faces.filter(f=>f.len===3).map(f=>f.c)};
}
fixtures.push([{deg:[7,8,8,8,7,8],x:[1,1,1,2],y:[1,1,2,1],chord:6,center:7},-1,32201],[{deg:[11,10,10,12,11,12],x:[3,3,2,1],y:[1,1,2,1],chord:8,center:9},-1,32209]);
const cases=fixtures.map(([f,n,s])=>check(f,n,s));
let overlap=0;
for(let n=1;n<=35;n++){
 let sum=0;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)if(n-i===n-j)sum+=(-1)**(2*i+2*j);
 A(sum===n+1,"nonorthogonal singlet products");overlap++;
}
console.log(JSON.stringify({cases,overlap}));
