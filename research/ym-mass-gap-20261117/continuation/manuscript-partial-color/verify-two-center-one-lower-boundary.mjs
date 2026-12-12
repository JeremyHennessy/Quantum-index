// Node 24, independently constructed original bracket evaluations and ordinary residue interpolation.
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

const base=(q,j)=>({q,j,M:4*q,D:3*q+j-1,H:5*q-j});
const support=(M,q,j)=>arr(M+1).flatMap(x=>arr(M+1).filter(y=>Math.abs(x+y-M)<=j&&(Math.min(x,y)<=q||Math.max(x,y)>=M-q)).map(y=>[x,y]));
let dir=0,peels=0,hinges=0,bruteParallel=0,tailSums=0;
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v;}
for(let q=3;q<=120;q++){
 const M=4*q,s=q+1;
 for(let j=0;j<q-1;j++){
  const {D}=base(q,j);
  A(2*j+2*q+1<=D,"small diagonal degree");dir++;
 }
 const j=q-1, D=base(q,j).D;
 A(D>=2*q+3,"the new moment fits");
 let z=0n;
 for(let i=j+1;i<=2*j;i++)z+=(-1n)**BigInt(i)*choose(2*j,i)*BigInt(i-j);
 A(z===(-1n)**BigInt(j-1)*choose(2*j-2,j-1),"exact discrete hinge residue");hinges++;
 if(q<=25){
  for(let k=M-j;k<=M+j;k++){
   const vals=arr(M+1).filter(x=>{const y=k-x;return y>=0&&y<=M&&(Math.min(x,y)<=q||Math.max(x,y)>=M-q)});
   const U=Math.max(0,k-M);
   A(vals.length===2*s&&vals.every(x=>x<=q+U||x>=k-q-U),"last strip sets");
   const p2=sum(vals.map(x=>x*x));
   const poly=sum(arr(s).map(i=>i*i+(k-i)**2));
   A(p2-poly===-6*q*s*U,"square sum kink");tailSums++;
  }
 }
 for(let j=q;j<=M+q;j++){
  const H=M+q-j,A0=M-j;
  for(let step=0;step<=H;step++){
   const k=Math.floor((step+1)/2),t=Math.max(0,Math.ceil((A0-k)/2));
   const C=k<=M-2*s?M-k+1-2*Math.max(0,s-t):2*t;
   A(C>H-step,"large diagonal peel");
   if(step%2===0&&q<=15){
    let c=0;
    for(let x=k;x<=M;x++){const y=x-k;
      if(Math.abs(x+y-M)>j||Math.min(x,y)>q&&Math.max(x,y)<M-q)c++;
    }
    A(c===C,"independently enumerated complement");bruteParallel++;
   }
   peels++;
  }
 }
}
// q=2 local isotype classification by exact fraction-free integer ranks.
function bareissRank(rows,n){
 let r=0,p=1n;
 for(let c=0;c<n&&r<rows.length;c++){
  const pivot=rows.findIndex((v,i)=>i>=r&&v[c]!==0n);
  if(pivot<0)continue;
  [rows[r],rows[pivot]]=[rows[pivot],rows[r]];
  const a=rows[r][c];
  for(let i=r+1;i<rows.length;i++){
   const b=rows[i][c];
   for(let j=c+1;j<n;j++){
    const v=rows[i][j]*a-b*rows[r][j];A(v%p===0n,"Bareiss exact division");rows[i][j]=v/p;
   }
   rows[i][c]=0n;
  }
  p=a;r++;
 }
 return r;
}
const q2=[];
for(let j=0;j<=10;j++){
 const {M,D}=base(2,j),s=support(M,2,j),mon=arr(M+1).flatMap(i=>arr(M+1).filter(k=>i+k<=D).map(k=>[i,k]));
 const rows=mon.map(([i,k])=>s.map(([x,y])=>BigInt(x)**BigInt(i)*BigInt(y)**BigInt(k)));
 q2.push(s.length-bareissRank(rows,s.length));
}
A(q2[1]===1,"genuine q=2 middle exception");

// Physical n=14 check by evaluation of six original-slot standard tableaux,
// instead of the critical proof's sparse chart coefficient expansion.
function physical14(){
 const f={deg:arr(6).map(()=>14),x:arr(4).map(()=>3),y:arr(4).map(()=>3),chord:12,center:12};
 const {S,L,C}=edgeLists(f),E=[...S,C,L],N=952,max=14;
 let seed=416008;
 const ran=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>4)%P;};
 const rows=arr(N).map(()=>{
  const t=[0,1];while(t.length<6){const u=ran();if(!t.includes(u))t.push(u)}
  return pairs.map(([i,j])=>{const z=mod(t[j]-t[i]);const a=[1];for(let k=1;k<=max;k++)a[k]=(a[k-1]*z)%P;return a});
 });
 const piv=new Array(N);let rank=0;const values=[];
 function add(v){
  for(let i=0;i<N;i++) if(v[i]) {
   const z=v[i],a=piv[i];
   if(!a){const inv=inverse(z);for(let j=i;j<N;j++)v[j]=(v[j]*inv)%P;piv[i]=v;rank++;return}
   for(let j=i;j<N;j++){const p=(v[j]-z*a[j])%P;v[j]=p<0?p+P:p}
  }
 }
 for(let k=0;k<E.length;k++){
  const [i,j,m]=E[k],fam=tableaux(reduce(f.deg,[E[k]]));
  A(cg(f.deg,[k],E)===fam.length,"CG and original tableau size");
  for(const v of fam){
   v[pid(i,j)]+=m;const use=arr(15).filter(i=>v[i]);
   add(Int32Array.from(rows,row=>{let y=1;for(const k of use)y=y*row[k][v[k]]%P;return y}));
  }
  if(k>=7)values.push(rank);
 }
 A(JSON.stringify(values)==="[756,879,937]","genuine shifted-boundary ranks: "+values);
 const matches=[];
 for(let m=1;m<1024;m++){const a=arr(10).filter(i=>m&(1<<i));if(a.length<=3&&a.every((u,i)=>a.slice(i+1).every(v=>disj(E[u],E[v]))))matches.push([a.length,cg(f.deg,a,E)]);}
 const model=sum(matches.map(([size,d])=>size===2?-d:d));
 A(model===rank,"full original mod lower equals qualified matching upper");
 return {n:14,q:2,eight:values[0],nine:values[1],ten:values[2],polynomialColumns:sum(E.map((e,k)=>cg(f.deg,[k],E)))};
}
const exact=physical14();
console.log(JSON.stringify({dir,peels,hinges,bruteParallel,tailSums,q2,exact}));

// Additional independent sparse original-coefficient check. Adapted from the preceding critical theorem's verifier.
function compactModular(n,q,leafFirst){
 const B=n+1,D=B**3, shift=[1,B,B**2,0,0,0,D],X=[1,1,1,1,1,0,1],Y=[null,null,null,0,1,1,null];
 const all=[0,1,2,3,4,5],space=new Map();
 const term=i=>Y[i]===null?[shift[i],1]:[0,Y[i]];
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
 const fac=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f;};
 function expand(edges){
   let p=new Map([[0,1n]]);
   for(const [x,y] of edges){
      const t=term(y),s=term(x),q=new Map();
      for(const [k,v] of p){
        if(X[x]*t[1])q.set(k+t[0],(q.get(k+t[0])??0n)+v);
        if(X[y]*s[1])q.set(k+s[0],(q.get(k+s[0])??0n)-v);
      }
      p=q;
   }
   return p;
 }
 function stackBasis(ids,deg,add){
   const left=Array(deg.length+1).fill(0);
   for(let j=deg.length-1;j>=0;j--)left[j]=left[j+1]+deg[j];
   if(left[0]%2)return;
   function walk(j,open,edges){
     if(open.length>left[j])return;
     if(j===ids.length){if(!open.length)add(edges);return;}
     for(let i=0;i<=Math.min(open.length,deg[j]);i++)
       walk(j+1,open.slice(0,open.length-i).concat(Array(deg[j]-i).fill(ids[j])),
         edges.concat(open.slice(open.length-i).map(v=>[v,ids[j]])));
   }
   walk(0,[],[]);
 }
 const M=65521n;function rankAdd(row){let a=new Map([...row].map(([i,v])=>[i,(v%M+M)%M]).filter(x=>x[1]));while(a.size){let k=Infinity;for(const i of a.keys())if(i<k)k=i;const p=space.get(k),b=a.get(k);if(!p){let z=1n,B=b,e=M-2n;for(;e;e>>=1n,B=B*B%M)if(e&1n)z=z*B%M;for(const [i,v]of a)a.set(i,v*z%M);space.set(k,a);return;}a.delete(k);for(const [i,v] of p)if(i!==k){const c=((a.get(i)??0n)-b*v)%M;if(c)a.set(i,c);else a.delete(i);}}}
 const k0=n-q;const left=[],right=[];for(let i=2;i<6;i++){left.push([0,i]);right.push([1,i]);}
 function addPair([i,j]){const deg=all.map(s=>s===i||s===j?n-k0:n);stackBasis(all,deg,ed=>rankAdd(expand(ed.concat(Array(k0).fill([i,j])))));}
 for(const edge of [...left,...right])addPair(edge);const arms=space.size;if(leafFirst)addPair([2,3]);const prior=space.size;addPair([0,1]);return {arms,prior,all:space.size};
}



const cx=compactModular(14,2,true); A(cx.arms===756&&cx.prior===833&&cx.all===937,'independent sparse coefficient rank');console.log(JSON.stringify(cx));
