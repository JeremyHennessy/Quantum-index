// node verify-wilson-center-pressure-legs-2026-12-14.mjs
const ck=(x,msg)=>{if(!x)throw Error(msg)};
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,i)=>s+x*b[i][j],0)));
const norm=a=>Math.hypot(...a.flat());
const minus=(a,b)=>a.map((r,i)=>r.map((v,j)=>v-b[i][j]));
const eq=(a,b,t=1e-9)=>norm(minus(a,b))<=t*(1+norm(a)+norm(b));
let seed=0x67e2d817;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/2**32;
let block=0,tail=0,bin=0,source=0;
for(let n=0;n<128;n++){
 const N=10,w=.1+rnd(),e0=(n%2===0?1e4:0)+4*rnd(),a=Array.from({length:N},()=>rnd()*18-9);
 a[3]=-w/2;a[4]=(rnd()-.5)*w;a[5]=w/2;
 const R=1.5+.2*(n%5),I=[3,4,5];
 const v=Array.from({length:N},()=>rnd()-.5),q=v.reduce((s,x)=>s+x*x,0);
 const J=v.map((x,i)=>v.map((y,j)=>+(i===j)-2*x*y/q));
 const direct=(i,j,X)=>X.reduce((s,k)=>s+(a[k]-(a[i]+a[j])/2)*J[i][k]*J[k][j],0);
 const js=(i,j)=>J[i][j],B=I.map(i=>I.map(j=>js(i,j)));
 const H=I.map(i=>I.map(j=>i===j?a[i]:0));
 const comm=minus(mul(B,H),mul(H,B));
 const near=I.map(i=>I.map(j=>direct(i,j,I)));
 const via=minus(mul(B,comm),mul(comm,B)).map(r=>r.map(x=>-.5*x));
 ck(eq(near,via),"exact near-center commutator");
 const Q=a.map((_,i)=>i).filter(i=>!I.includes(i));
 const outs=I.map(i=>I.map(j=>direct(i,j,Q)));
 const all=I.map(i=>I.map(j=>direct(i,j,a.map((_,k)=>k))));
 ck(eq(all,near.map((r,i)=>r.map((t,j)=>t+outs[i][j]))),"near and outer reproduce complete source");
 const centered=a.map(x=>x+e0);
 const actual=I.map(i=>I.map(j=>centered.reduce((s,t,k)=>s+t*J[i][k]*J[k][j],0)-(i===j?centered[i]:0)));
 ck(eq(actual,all,4e-9),"common hot energy cancels");
 const eta=norm(Q.map(i=>I.map(j=>J[i][j]))), y=norm(Q.map(i=>I.map(j=>(a[i]-a[j])*J[i][j])));
 ck(norm(outs)<=eta*y+w*eta*eta+1e-11,"outer source control");
 block++;
 const far=a.map((_,i)=>i).filter(i=>Math.abs(a[i])>=R+w/2);
 const η=norm(far.map(i=>I.map(j=>J[i][j]))), Y=norm(far.map(i=>I.map(j=>(a[i]-a[j])*J[i][j])));
 ck(η<=Y/R+1e-11,"separated Sylvester source budget");
 ck(norm(I.map(i=>I.map(j=>direct(i,j,far))))<=Y*Y/R+w*Y*Y/(R*R)+1e-11,"far weighted excursion");
 tail++;
 for(let j=-4;j<5;j++)for(let h=0;h<8;h++){
  const x=(j+rnd())*w,y=x+rnd()*w;
  ck(Math.floor(x/w)===j&&y>=(j*w)&&y<((j+2)*w),"column input and two-bin output");bin++;
 }
 const fs=Array.from({length:4},()=>2*rnd()-1),es=fs.map((f,i)=>(f+fs[(i+1)%4])/2);
 ck(Math.abs(fs.reduce((a,b)=>a+b)-es.reduce((a,b)=>a+b))<1e-12,"actual corner/endpoint measure");source++;
}
console.log(JSON.stringify({block,tail,bin,source}));

