import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const conj=(a,b)=>mul(mul(a,b),inv(a)), path=(...xs)=>xs.reduce(mul);
const pair=(a,b,c)=>a.slice(1).reduce((s,x,i)=>s+x*conj(b,c)[i+1],0);
const imag=q=>[0,...q.slice(1)], pull=(a,v,b)=>path(a,v,inv(b));
const units=[];
for(let i=0;i<4;i++) for(const s of [-1,1]) units.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let m=0;m<16;m++) units.push(Array.from({length:4},(_,j)=>(m>>j)&1?.5:-.5));
let seed=945306;const rnd=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*m);};
const idx=q=>units.findIndex(u=>u.every((x,i)=>x===q[i]));
const qp=units.map(a=>units.map(b=>idx(mul(a,b))));
const qi=units.map(a=>idx(inv(a)));
let exact=0,bounds=0,signed=0,differentPulseTimes=0;
for(let t=0;t<72;t++){
 const V=8,prt=Array.from({length:V},(_,i)=>i?rnd(i):-1),clock=Array.from({length:V},()=>rnd(16));
 const move=Array.from({length:V},()=>Array.from({length:16},()=>rnd(24)));
 const scale=Array.from({length:V},()=>1+rnd(6)),L=Array.from({length:V},()=>rnd(24)),R=Array.from({length:V},()=>rnd(24));
 const F=Array.from({length:24},()=>BigInt(rnd(17)-8)),background=Array.from({length:24},()=>BigInt(1+rnd(46)));
 const eps=2n,d=24n,M=12n;
 for(const biased of [false,true]){
  const base=Array.from({length:V},()=>{const v=Array(24).fill(M);if(biased)for(let k=0;k<40;k++){let a=rnd(24),b=rnd(24);if(v[a]<M+eps&&v[b]>M-eps){v[a]++;v[b]--;}}return v;});
  const tail=Array.from({length:V},()=>Array(24).fill(1n));
  let c=1n;
  for(let i=V-1;i>=1;i--){
   const p=prt[i],tm=clock[i],a=move[i][tm],b=move[p][tm],w=BigInt(scale[i]);c*=M*d*3n*w;
   if(clock[i]!==clock[p])differentPulseTimes++;
   const k=(x,y)=>3n*w+w*BigInt(2*units[qp[qp[qp[L[i]][qp[x][a]]][qi[R[i]]]][qi[qp[y][b]]]][0]);
   for(let y=0;y<24;y++) tail[p][y]*=tail[i].reduce((s,f,x)=>s+f*base[i][x]*k(x,y),0n);
  }
  let num=0n,den=0n,n0=0n,d0=0n,a0=0n;
  const U=(M+eps)**BigInt(V-1),D=(M-eps)**BigInt(V-1),m=M**BigInt(V-1);
  for(let i=0;i<24;i++){
   if(!biased){assert.equal(tail[0][i],c);exact++;}
   assert(D*c<=m*tail[0][i]&&m*tail[0][i]<=U*c);bounds++;
   num+=background[i]*tail[0][i]*F[i];den+=background[i]*tail[0][i];
   n0+=background[i]*F[i];d0+=background[i];a0+=background[i]*(F[i]<0n?-F[i]:F[i]);
  }
  const z=num*d0-n0*den;
  assert((z<0n?-z:z)*D <= (U-D)*den*a0);signed++;
 }
}
console.log(JSON.stringify({exact,bounds,signed,differentPulseTimes}));
