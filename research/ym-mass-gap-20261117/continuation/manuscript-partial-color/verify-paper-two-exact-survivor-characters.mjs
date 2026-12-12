// Node 24; exact signed characters and independent original-polynomial parity projections.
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

const I=arr(6), G=arr(8).map(g=>I.map(i=>g&(1<<(i>>1))?i^1:i));
const key=(a,b)=>Math.min(a,b)*6+Math.max(a,b);
const wt=(z,p)=>{let c=new Map([[0,1]]); const seen=new Set();
 for(const i of I)if(!seen.has(i)){let a=i,k=0;
  do{seen.add(a);a=p[a];k++}while(a!==i);
  const v=new Map();for(const [w,n]of c)for(let j=0;j<=z[i];j++){
    const b=w+k*(z[i]-2*j);v.set(b,(v.get(b)||0)+n);
  }c=v;
 }return (c.get(0)||0)-(c.get(2)||0);
};
const disjointFaces=E=>arr(1<<E.length).flatMap(M=>{
 const l=arr(E.length).filter(i=>M&(1<<i));
 if(l.length>3||!l.every((i,j)=>l.slice(j+1).every(k=>disj(E[i],E[k]))))return[];
 return[l];
});
const notes={cells:0,chars:0,originalRank:0,wrongOrientation:0,wrongChain:0,checks:[]};
function character(d,E,g,mode){
 const p=G[g];const lk=new Map(E.map(([i,j,m],k)=>[key(i,j)+":"+m,k]));
 const pe=E.map(([i,j,m])=>lk.get(key(p[i],p[j])+":"+m));
 A(pe.every(x=>x!==undefined)&&I.every(i=>d[i]===d[p[i]]),"non-invariant check");
 let total=0,amb=0;
 for(const M of disjointFaces(E)){
  const tgt=M.map(i=>pe[i]);if(!tgt.every(j=>M.includes(j)))continue;
  let orient=1,edgeSign=1;
  for(const i of M){const[a,b,m]=E[i];if(p[a]>p[b]&&m%2)orient=-orient;}
  for(let i=0;i<tgt.length;i++)for(let j=i+1;j<tgt.length;j++)if(tgt[i]>tgt[j])edgeSign=-edgeSign;
  const w=wt(reduce(d,M.map(i=>E[i])),p);
  if(!g&&mode==="correct"){const cgD=cg(d,M,E);A(w===cgD,"character identity and CG disagree");notes.cells++}
  if(!M.length)amb=w;
  total+=(M.length%2?-1:1)*w*(mode==="no-orient"?1:orient)*(mode==="no-chain"?1:edgeSign);
 }
 return{win:total,amb,sum:amb-total};
}
function rank(cols,wanted,label){
 const lim=wanted+9,piv=new Array(lim);let n=0;
 for(const raw of cols){const v=raw.slice();
  for(let i=0;i<lim;i++)if(v[i]){const z=v[i],row=piv[i];
   if(!row){const inv=inverse(z);for(let j=i;j<lim;j++)v[j]=mod(v[j]*inv);piv[i]=v;n++;break;}
   for(let j=i;j<lim;j++)v[j]=mod(v[j]-z*row[j]);
  }
 }
 A(n===wanted,label+": "+n+" vs "+wanted);notes.originalRank++;return n;
}
function evaluate(t,E,H,salt,name){
 const d=t.deg,N=H.length,chi=(k,g)=>I.slice(0,3).reduce((x,i)=>x*((k&g)&(1<<i)?-1:1),1);
 const keys=arr(8).filter((v,i,k)=>k.findIndex(q=>H.every(g=>chi(q,g)===chi(v,g)))===i);
 const char=H.map(g=>character(d,E,g,"correct"));
 for(let k=0;k<H.length;k++){
  const g=H[k],w=char[k].win;
  if(w!==character(d,E,g,"no-orient").win)notes.wrongOrientation++;
  if(w!==character(d,E,g,"no-chain").win)notes.wrongChain++;
  notes.chars++;
 }
 const allT=tableaux(d),cutT=E.flatMap(([i,j,m])=>tableaux(reduce(d,[[i,j,m]])).map(t=>{t[pid(i,j)]+=m;return t;}));
 const sector=[];
 for(const k of keys){const rs=name=>sum(H.map((g,i)=>chi(k,g)*char[i][name]))/N;
  const a=rs("amb"),s=rs("sum"),w=rs("win");
  A([a,s,w].every(x=>x>=0&&Number.isInteger(x))&&a===s+w,"invalid sector");
  const mx=Math.max(...d);let seed=(salt+743*k)>>>0;
  const ran=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>6)%P;};
  const rows=arr(a+9).map(()=>{
   const xx=[];while(xx.length<6){const b=ran();if(!xx.includes(b))xx.push(b);}
   return H.map(g=>pairs.map(([i,j])=>{const z=mod(xx[G[g][j]]-xx[G[g][i]]),v=[1];
    for(let i=1;i<=mx;i++)v[i]=mod(v[i-1]*z);return v;}));
  });
  function * data(tapes,L){
   for(const tv of tapes){const ns=arr(15).filter(i=>tv[i]);yield Int32Array.from(rows.slice(0,L),row=>{
    let val=0;for(let a=0;a<N;a++){let m=1;for(const n of ns)m=mod(m*row[a][n][tv[n]]);val+=chi(k,H[a])*m;}
    return mod(val);
   });}
  }
  rank(data(allT,a+9),a,name+" ambient "+k);
  rank(data(cutT,s+9),s,name+" cut "+k);
  sector.push([k,a,s,w]);
 }
 A(sum(sector.map(([,a])=>a))===allT.length,"ambient restoration");
 A(sum(sector.map(([,a,s,w])=>w))===char[0].win,"survivor restoration");
 notes.checks.push({name,group:H,chars:char.map(x=>x.win),sector});
}
const eq=(n,q)=>({deg:arr(6).map(()=>n),x:arr(4).map(()=>q+1),y:arr(4).map(()=>q+1),chord:n-q,center:n-q});
for(const [n,q]of [[4,0],[5,0],[9,1]]){
 const t=eq(n,q),{S,L,C}=edgeLists(t);
 evaluate(t,[...S,L,C],arr(8),41123+n,"equal complete n"+n);
 if(n===4)evaluate(t,[...S.filter(([x,y])=>y>=4),L],arr(8),41891,"internal four spokes and chord");
 if(n===9)evaluate(t,[...S,L].filter(([x,y])=>!(x===1&&y<=3)),[0,2,4,6],41919,"exception asymmetric selected subfamily");
}
const un={deg:[8,7,7,10,8,8],x:[2,1,1,1],y:[2,1,1,1],chord:6,center:7};
const du=edgeLists(un);
evaluate(un,[...du.S,du.L,du.C],[0,4],43109,"unequal admitted corner equality");
A(notes.wrongOrientation>0&&notes.wrongChain>0,"anti-sign controls not distinguished");
console.log(JSON.stringify(notes));
