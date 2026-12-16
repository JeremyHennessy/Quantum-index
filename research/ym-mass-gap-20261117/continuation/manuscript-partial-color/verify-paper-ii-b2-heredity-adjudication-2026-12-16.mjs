// Node: run this file directly. No dependencies.
const mod=10007, eq=(a,b,label)=>{if(a!==b)throw Error(label+": "+a+" != "+b);};
function inv(x){let r=1;for(let n=mod-2;n;n>>=1,x=x*x%mod)if(n&1)r=r*x%mod;return r;}
function rank(rows){
 const a=rows.map(r=>r.map(x=>(x%mod+mod)%mod));
 let k=0;
 for(let j=0;j<(a[0]?.length||0)&&k<a.length;j++){
  let p=k;while(p<a.length&&!a[p][j])p++;if(p===a.length)continue;
  [a[k],a[p]]=[a[p],a[k]];const b=inv(a[k][j]);
  for(let i=k+1;i<a.length;i++){const c=a[i][j]*b%mod;if(!c)continue;
   for(let l=j;l<a[i].length;l++)a[i][l]=(a[i][l]-c*a[k][l]+mod*mod)%mod;
  }k++;
 }return k;
}
const seq=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,j)=>a+j);
const pascal=[[1]];for(let m=1;m<=12;m++)pascal.push(seq(0,m).map(i=>(pascal[m-1][i-1]||0)+(pascal[m-1][i]||0)));
let rectangle=0, axis=0;
for(let m=0;m<=10;m++)for(let I=-2;I<=2;I++)for(let J=I;J<=I+5;J++)
for(let L=-4;L<=10;L++)for(let U=L;U<=L+6;U++){
 const r=rank(seq(L,U).map(x=>seq(I,J).map(i=>pascal[m][x-i]||0)));
 eq(r,Math.max(0,Math.min(U-L+1,J-I+1,J+m-L+1,U-I+1)),"rectangle");rectangle++;
}
for(let q=1;q<=4;q++)for(let B=1;B<=q+1;B++)for(let m=0;m<=12;m++){
 const s=q+1;let total=0;
 for(let u=0;u<=2*q;u++){
  const [I,J]=[Math.max(0,u-q),Math.min(q,u)];
  const L=Math.max(B,u-q+s),U=Math.min(m+q-s,m+u-B);
  total+=rank(seq(L,U).map(x=>seq(I,J).map(i=>pascal[m][x-i]||0)));
 }
 eq(total===(q+1)**2,m>=2*s,"sharp threshold");axis++;
}
const edges=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
const count=n=>n.toString(2).replace(/0/g,"").length;
const idx=m=>seq(0,10).filter(j=>m&(1<<j));
const M=seq(0,2047).filter(m=>new Set(idx(m).flatMap(i=>edges[i])).size===2*count(m));
eq(M.length,38,"number of matching labels");
eq(M.filter(m=>count(m)===3).length,4,"triple labels");
for(const p of M.filter(m=>count(m)===2))if(M.filter(t=>count(t)===3&&(p&t)===p).length>1)throw Error("pair double completion");
function singlet(degs){
 let a=new Map([[0,1]]);
 for(let d of degs){if(d<0)return 0;const b=new Map();for(const [r,c] of a)
 for(let u=Math.abs(r-d);u<=r+d;u+=2)b.set(u,(b.get(u)||0)+c);a=b;}
 return a.get(0)||0;
}
let cubes=0, facets=0;
for(let n=8;n<=39;n++)for(let d=0;d<=Math.floor(n/8);d++)for(let z=0;z<=Math.floor(n/8);z++){
 const m=n-Math.floor(n/8),deg=[n,n,n+2*d,n,n,n+2*z];
 const dims=new Map(M.map(mask=>{
  const r=[...deg];for(let j of idx(mask)){const x=edges[j],k=m+(x.includes(2)?d:x.includes(5)?z:0);for(let i of x)r[i]-=k;}return [mask,singlet(r)];
 }));
 const atoms=new Map();for(const p of [...M].sort((a,b)=>count(b)-count(a))){
  const w=dims.get(p)-[...atoms].filter(([t])=>(t&p)===p).reduce((s,[,v])=>s+v,0);
  if(w<0)throw Error("negative predicted atom");atoms.set(p,w);
 }
 const euler=j=>M.filter(m=>m&&(m&j)===m).reduce((s,m)=>s+(-1)**(count(m)+1)*dims.get(m),0);
 for(let j=0;j<2048;j++){
   eq(euler(j),[...atoms].filter(([p])=>p&j).reduce((s,[,v])=>s+v,0),"dimension-cube identity");cubes++;
 }
 for(let e=0;e<11;e++){
  const b=1<<e;
  eq(euler(2047)-euler(2047^b),atoms.get(b),"facet private dimension");facets++;
 }
}
// A split rational exact counterexample: three distinct lines and their plane.
// This reduction is over a field in which all minors are ±1; 2x2 ranks are exact in Q.
const spaces=[[[1,0]],[[0,1]],[[1,1]],[[1,0],[0,1]]];
eq(rank(spaces.flat()),5-3,"full Euler");
eq(rank(spaces.slice(0,3).flat()),2,"three-line rank");
eq(3-rank(spaces.slice(0,3).flat()),1,"deletion deficit");
console.log(JSON.stringify({rectangle,axis,cubes,facets,negative_control:"full Euler passes; one facet fails by 1"}));
