// Real restriction of the analytic centered score-iteration map.
const add=(a,b)=>a.map((x,i)=>x+b[i]), scale=(a,b)=>a.map(x=>x*b), conj=([a,b,c,d])=>[a,-b,-c,-d];
const qmul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const norm=a=>Math.hypot(...a), unit=a=>scale(a,1/norm(a)), mean=a=>scale(a.reduce(add),1/a.length);
const q=v=>[Math.sqrt(1-norm(v)**2),...v], sup=a=>Math.max(...a.map(norm)), diff=(a,b)=>a.map((x,i)=>add(x,scale(b[i],-1)));
let s=7172,worst=0,checks=0;
const rnd=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/2147483648-1;};
const rand=(n,amp)=>Array.from({length:n},()=>[amp*rnd(),amp*rnd(),amp*rnd()]);
const zero=v=>v.map(x=>add(x,scale(mean(v),-1)));
for(const n of [3,7,29,84])for(let f=0;f<12;f++){
 const T=Array.from({length:n},()=>Array.from({length:n},()=>[1,0,0,0]));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){T[i][j]=q(rand(1,.017)[0]);T[j][i]=conj(T[i][j]);}
 const E=T.map(row=>row.map(z=>add(conj(z),[-1,0,0,0])));
 const step=u=>{
  const h=u.map(q),S=mean(h)[0], raw=E.map(row=>unit(add([1,0,0,0], scale(mean(row.map((z,j)=>qmul(h[j],z))),1/S))));
  const g=conj(unit(mean(raw)));return raw.map(z=>qmul(g,z).slice(1));};
 const a=zero(rand(n,.015)), b=zero(rand(n,.017)), A=step(a),B=step(b);
 const rho=sup(diff(A,B))/sup(diff(a,b));worst=Math.max(worst,rho);
 if(rho>.1||norm(mean(A))>2e-16)throw Error("centered map contractivity");checks+=2;
}
console.log(checks+" centered map checks; largest observed ratio "+worst+".");
