const bin3=x=>x*(x-1)*(x-2)/6;
const ok=(c,s)=>{if(!c)throw Error(s);};
const tri=(a,b,c)=>Math.abs(a-b)<=c&&c<=a+b&&(a+b+c)%2===0;
const match=(a)=>a.length===0?[[]]:a.slice(1).flatMap((b,i)=>match(a.filter((_,j)=>j!==0&&j!==i+1)).map(m=>[[a[0],b],...m]));
const D=[0,1,2,3,4,5],Q=D.flatMap((i)=>D.flatMap((j)=>0<i&&i<j?[[0,i,j]]:[]));
let matchings=0,spin=0,caps=0,parities=0;
for(const m of match(D)){
 const ledger=[0,0,0,0];
 for(const J of Q){
  const split=m.map(([u,v])=>J.includes(u)!==J.includes(v));
  const ids=split.map((z,i)=>z?i:-1).filter(i=>i>=0);
  ok(ids.length===1||ids.length===3,"split parity");
  ledger[ids.length===1?ids[0]:3]++;
 }
 ok(ledger.toString()==="2,2,2,4","exact unordered triple census");matchings++;
}
for(let n=29;n<=82;n++)for(let K=0;K<=Math.floor(9*n/29);K++){
  const k=K-((n-K)&1),q=Math.floor(K/2); if(k<0)continue;
  let count=0;
  for(let A=0;A<=2*n;A+=2)for(let B=0;B<=2*n;B+=2){
    let t=0,g=0;
    for(let s=0;s<=K;s++)if(tri(A,n,s)&&tri(B,n,s))t++;
    for(let s=0;s<=K;s++)if(tri(n,n,s)&&tri(A,B,s))g++;
    const inside=A>=n-k&&B>=n-k&&A<=n+k&&B<=n+k;
    if(!inside)ok(t===0,"off-band triple multiplicity");
    else{
      const u=(A-n+k)/2,v=(B-n+k)/2;
      ok(t===1+Math.min(u,v,k-u,k-v),"actual triple multiplicity");
      ok(g===Math.max(0,q+1-Math.abs(u-v)),"actual split-pair multiplicity");
      ok(A>K&&B>K,"one possible soft pair");
      count+=Math.min(2*t,g);spin++;
    }
  }
  ok(count===bin3(2*q+3)+(k-2*q)*(q+1)**2,"full cap closed form");caps++;
  const R=bin3(k+3);
  if(n%2===0)ok(6*R-3*count===3*R,"even exact correction");
  else if(K%2)ok(6*R-3*count===3*R+3*(q+1)*(q+2),"odd upper rung");
  else ok(6*R-3*count===3*R-3*q*(q+1),"odd lower rung");
  parities++;
}
let RM=0;for(let a=0;a<=32;a++)for(let b=0;b<=32;b++)for(let c=0;c<=32;c++)if(Math.min(a,b,c)<=4&&tri(2*a,2*b,2*c))RM++;
ok(RM===2105&&RM+3*bin3(11)===2600,"exact illustrative mixed bound");
console.log({matchings,spin,caps,parities,RM,example:RM+3*bin3(11)});
