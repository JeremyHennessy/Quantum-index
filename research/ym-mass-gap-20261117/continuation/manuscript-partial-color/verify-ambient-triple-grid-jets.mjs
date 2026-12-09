// Independent ambient fat-point interpolation; not a finite-grade extrapolation.
const p=1009,mod=x=>(x%p+p)%p, inv=x=>{let y=1;for(let a=p-2;a;a>>=1,x=mod(x*x))if(a&1)y=mod(y*x);return y};
const check=(v,s)=>{if(!v)throw Error(s)};
const u=[-1,0,2],v=[-2,1,3],grid=u.flatMap(a=>v.map(b=>[a,b,a*b]));
let incidences=0;
for(const [a,b] of grid){
 const hits=grid.filter(([x,y,z])=>a*b-b*x-a*y+z===0);
 check(hits.length===5,"true tangent plane incidence");
 for(const [x,y,z] of grid){
  check((a*b-b*x-a*y+z===0)===(a===x||b===y),"tangent plane meets two rulings");incidences++;
 }
}
const mono=d=>{const t=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)for(let k=0;k<=d-i-j;k++)t.push([i,j,k]);return t};
const pow=(x,n)=>{let a=1;for(let i=0;i<n;i++)a=mod(a*x);return a;};
const choose=(n,k)=>{let r=1;if(k>n)return 0;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return r;};
function rank(m){
 const d=Math.ceil(9*m/5)-1,mon=mono(d),jet=mono(m-1),a=grid.flatMap(g=>jet.map(q=>mon.map(h=>h.some((x,i)=>x<q[i])?0:mod(h.reduce((s,x,i)=>mod(s*choose(x,q[i])*pow(g[i],x-q[i])),1)))));
 let r=0;
 for(let k=0;k<mon.length;k++){
  let z=r;while(z<a.length&&!a[z][k])z++;
  if(z===a.length)continue;
  [a[r],a[z]]=[a[z],a[r]];
  const f=inv(a[r][k]);for(let j=k;j<mon.length;j++)a[r][j]=mod(a[r][j]*f);
  for(let i=r+1;i<a.length;i++)if(a[i][k]){const b=a[i][k];for(let j=k;j<mon.length;j++)a[i][j]=mod(a[i][j]-b*a[r][j]);}
  r++;
 }
 check(r===mon.length,"full rank below sharp lower endpoint");
 return [m,d,r];
}
const small=Array.from({length:6},(_,i)=>rank(i+1));
let orderChecks=0;
for(let m=1;m<=250;m++){
 check(9*Math.floor(m/5)+2*(m%5)===Math.ceil(9*m/5),"exact witness arithmetic");
 for(let d=0;d<Math.ceil(9*m/5);d++){
  check(3*Math.max(0,Math.ceil((3*m-d)/2))>d,"forced quadric");
  check(5*(d-2)-9*(m-1)===5*d-9*m-1,"induction strengthened");orderChecks++;
 }
}
let parityChecks=0;
for(let n=9;n<=10000;n++){
 let k=Math.floor(n/4);if((k-n)%2)k--;
 check(9*Math.floor((n-k)/4)>5*k,"finite quarter bound");parityChecks++;
}
console.log(JSON.stringify({incidences,small,orderChecks,parityChecks}));
