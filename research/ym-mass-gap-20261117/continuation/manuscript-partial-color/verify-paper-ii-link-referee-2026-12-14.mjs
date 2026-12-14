// Independent exact finite checks of the sharp rectangular two-jet detector.
// Run: node verify-paper-ii-link-referee-2026-12-14.mjs
const assert=(p,m)=>{if(!p)throw Error(m)};
const p=65521, mod=x=>(x%p+p)%p;
const pow=(x,e)=>{let r=1;for(;e;e=Math.floor(e/2),x=(x*x)%p) if(e%2)r=(r*x)%p;return r;};
function rank(a){
  a=a.map(x=>x.map(mod)); let r=0;
  for(let j=0;j<(a[0]?.length??0)&&r<a.length;j++){
    let i=r;while(i<a.length&&!a[i][j])i++;
    if(i===a.length)continue;
    [a[r],a[i]]=[a[i],a[r]];const inv=pow(a[r][j],p-2);
    for(let k=r+1;k<a.length;k++)if(a[k][j]){
      const f=a[k][j]*inv%p;
      for(let t=j;t<a[k].length;t++)a[k][t]=mod(a[k][t]-f*a[r][t]);
    }r++;
  }return r;
}
const B=[[1]];for(let m=1;m<=36;m++)B.push(Array.from({length:m+1},(_,k)=>((B[m-1][k-1]??0)+(B[m-1][k]??0))%p));
const bin=(m,k)=>B[m][k]??0;
const rng=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const rect=(m,L,U,I,J)=>Math.max(0,Math.min(U-L+1,J-I+1,J+m-L+1,U-I+1));
const ff=(n,k)=>{let r=1;for(let j=0;j<k;j++)r=r*(n-j)%p;return mod(r);};
function weight(qx,qy,m,ax,bx,ay,by,u,literal=false){
  const nx=m+qx,ny=m+qy,total=m+u,
    I=Math.max(0,u-qy),J=Math.min(qx,u),
    L=Math.max(bx,total-(ny-ay)),U=Math.min(nx-ax,total-by);
  const R=rng(L,U),C=rng(I,J);
  const direct=R.map(x=>C.map(i=>{
    const k=x-i, y=total-x;
    const v=(k%2?-1:1)*bin(m,k);
    return literal?mod(mod(v*ff(nx-x,ax))*mod(ff(x,bx)*ff(ny-y,ay))*ff(y,by)):v;
  }));
  return {r:rank(direct),expect:rect(m,L,U,I,J),dim:C.length};
}
let rectangles=0, weighted=0, sharp=0, spoke=0, linear=0;
for(let m=0;m<=8;m++)for(let L=-3;L<=7;L++)for(let U=L;U<=Math.min(L+6,9);U++)
for(let I=-2;I<=5;I++)for(let J=I;J<=Math.min(I+5,8);J++){
  const actual=rank(rng(L,U).map(x=>rng(I,J).map(i=>bin(m,x-i))));
  assert(actual===rect(m,L,U,I,J),"rectangular rank");rectangles++;
}
for(let qx=0;qx<=4;qx++)for(let qy=0;qy<=4;qy++)for(let m=0;m<=9;m++)
for(let k=0;k<9;k++){
  const ax=k%4,bx=(2*k+qx)%5,ay=(3*k+qy)%5,by=(k+qx+qy)%4;
  for(let u=0;u<=qx+qy;u++){const a=weight(qx,qy,m,ax,bx,ay,by,u,true);
    assert(a.r===a.expect,"literal derivative rank");weighted++;}
}
for(let q=1;q<=9;q++)for(let s=1;s<=q+2;s++)for(let b=1;b<=s;b++)
for(let m=2*s-2;m<=2*s+2;m++){
  let injective=true;
  for(let u=0;u<=2*q;u++){const a=weight(q,q,m,s,b,s,b,u);
    assert(a.r===a.expect,"symmetric block rank");
    if(a.r!==a.dim)injective=false;
  }
  assert(injective===(m>=2*s),"sharp injection");sharp++;
}
const E=["Xa","Xb","Xc","Xd","Ya","Yb","Yc","Yd","ab","ac","XY"];
const dis=(a,b)=>[...a].every(c=>!b.includes(c));
let mc=[0,0,0,0];
for(let k=0;k<(1<<11);k++){
  const M=E.filter((_,i)=>(k>>i)&1);
  if(M.every((a,i)=>M.slice(i+1).every(b=>dis(a,b))))mc[M.length]++;
}
assert(mc.join()==="1,11,22,4","actual matchings");
for(const X of ["X","Y"])for(const a of "abcd"){
  const e=X+a, partner=E.filter(f=>dis(e,f)), Y=X==="X"?"Y":"X";
  const chords=partner.filter(f=>f==="ab"||f==="ac"),spokes=partner.filter(f=>f.startsWith(Y));
  assert(spokes.length===3&&chords.length===(a==="a"?0:a==="d"?2:1),"spoke partner inventory");
  for(const f of chords)assert(spokes.filter(g=>dis(f,g)).length===1,"unique opposite partner");
  spoke++;
}
// Two graph-realizable controls for the *logical* local/global inference.
const v=[[1,0],[0,1],[1,1]];
assert(rank(v)===2&&v.every((x,k)=>v.slice(k+1).every(y=>rank([x,y])===2)),"three distinct leaf lines");linear++;
const d3=[[1,0,0],[0,1,0],[0,0,1],[-1,0,-1],[0,-1,-1]];
assert(rank(d3)===3&&rank([[1,0,1,1,0],[0,1,1,0,1]])===2,"star totals and boundary");
assert(d3[0].every((_,j)=>d3[0][j]+d3[2][j]+d3[3][j]===0 && d3[1][j]+d3[2][j]+d3[4][j]===0),"star boundary composes zero");linear++;
console.log(JSON.stringify({rectangles,weighted,sharp,spoke,linear,matchings:mc}));
