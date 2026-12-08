// Detached checks of conditional radial identities, not samples of the Wilson law.
const ck=(z,s)=>{if(!z)throw Error(s);};
let tails=0,centres=0,heat=0,logitScale=0;
const Z=1+Math.exp(4); // test grid extends well beyond the uniformly controlled core
for(const k of [0,.01,.2,.5,1,2,10,26,50,100,500,1e3,1e4,1e6]){
 const u0=.5*Math.log1p(k);
 const f=u=>{const E=Math.exp(-2*u), y=1/(1+E);return -(2*k*E)/(1+E)+1.5*(Math.log(y)+Math.log(1-y));};
 const fp=u=>{const y=Math.exp(2*u);return 4*k*y/(1+y)**2-3*(y-1)/(y+1);};
 const lp=(s)=>{const x=2/(1+Math.exp(-2*s))-1;return x;};
 for(let i=0;i<=160;i++){
  const t=i/10;
  ck(fp(u0+2+t)<=-.99&&fp(u0-2-t)>=.99,"two uniform tail slopes");tails+=2;
  if(i<=80){const u=u0-2+i/20;ck(Math.abs(f(u)-f(u0))<200,"comparability across the recentered fixed core");centres++;}
  const x=lp(u0-5+t/5);
  ck(Math.abs(fp(u0-5+t/5)-(k*(1-x*x)-3*x))<=1e-8*Math.max(1,k),"logit density derivative");heat++;
 }
 // Stable quadrature around the rate-shifted coordinate, finite numerical diagnostic.
 const N=4000, du=26/N;
 let z=0,mean=0,mean2=0;
 for(let j=0;j<N;j++){
  const s=u0-13+du*(j+.5),r=Math.exp(f(s)-f(u0)), x=2*Math.exp(-2*s)/(1+Math.exp(-2*s));
  z+=r;mean+=r*x;mean2+=r*x*x;
 }
 const scaled=(1+k)**2*(mean2/z-(mean/z)**2);
 ck(scaled>.1&&scaled<5,"radial variance at the thermal scale");logitScale++;
}
const rows=[[-4n,1n],[-3n,5n],[-1n,3n],[0n,11n],[2n,9n],[5n,4n]];
const raw=rows.map(([x,w],j)=>[x,BigInt((j+2)*(j+5)%17-4),w]);
const W=raw.reduce((z,[,,w])=>z+w,0n);
function varNumer(v){const s=v.reduce((z,[x,w])=>z+w*x,0n);return W*v.reduce((z,[x,w])=>z+w*x*x,0n)-s*s;}
let moments=0, bessel=0;
for(let a=-11;a<=11;a++)for(let b=-10;b<=10;b++){
 const A=BigInt(a),B=BigInt(b);
 const average=varNumer(raw.map(([x,y,w])=>[A*x+B*y,w]))+varNumer(raw.map(([x,y,w])=>[A*x-B*y,w]));
 const exact=2n*A*A*varNumer(raw.map(([x,,w])=>[x,w]))+2n*B*B*varNumer(raw.map(([,y,w])=>[y,w]));
 ck(average===exact,"conditional angular sign cancels radial cross-term exactly");moments++;
 for(let t=0;t<4;t++){
  const gg=raw.map(([x,y,w],j)=>[A*x+B*y+BigInt(t*(j*j-10)),w]);
  const mx=raw.reduce((z,[x,,w])=>z+x*w,0n), mh=gg.reduce((z,[g,w])=>z+g*w,0n);
  const cv=W*gg.reduce((z,[g,w],j)=>z+g*w*raw[j][0],0n)-mx*mh;
  ck(cv*cv<= varNumer(gg)*varNumer(raw.map(([x,,w])=>[x,w])),"exact conditional one-mode Bessel projection");
  bessel++;
 }
}
console.log({tails,centres,heat,logitScale,moments,bessel});

