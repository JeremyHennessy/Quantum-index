const F=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let u=a<0n?-a:a,v=b;while(v){let z=u%v;u=v;v=z}return[a/u,b/u]};
const I=F(1n),Z=F(0n),A=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),S=(a,b)=>A(a,[-b[0],b[1]]),M=(a,b)=>F(a[0]*b[0],a[1]*b[1]),D=(a,b)=>F(a[0]*b[1],a[1]*b[0]),le=(a,b)=>a[0]*b[1]<=a[1]*b[0],sq=a=>M(a,a);
let checks=0;function exact(p){if(!p)throw Error("exact");checks++}
const dotQ=(a,d,b)=>a.reduce((s,x,i)=>A(s,M(M(x,d[i]),b[i])),Z);
for(let u=1;u<=8;u++)for(let v=1;v<=8;v++)for(let w=1;w<=8;w++){
 const a=[1,u-4,v-4,w-4].map(n=>F(BigInt(n))),b=[u+1,v-5,w-2,1].map(n=>F(BigInt(n))),H=[I,F(4n,5n),F(3n,5n),F(3n,10n)],L=H.map((x,i)=>i===0?I:M(x,F(BigInt([0,u,v,w][i]),9n)));
 const z=dotQ(a,H,a), z2=dotQ(a,L,a),c=D(dotQ(a,H,b),z),y=b.map((x,i)=>S(x,M(c,a[i]))),q=dotQ(y,H,y);if(q[0]===0n)continue;
 const E=H.map((x,i)=>S(x,L[i])),alpha=S(I,D(z2,z)),eta=D(dotQ(y,E,y),q),g=D(sq(dotQ(a,E,y)),M(z,q));
 const baseline=D(q,z),measured=S(D(dotQ(b,L,b),z2),sq(D(dotQ(a,L,b),z2))),rr=D(measured,baseline);
 const uu=D(S(I,eta),S(I,alpha)),gamma=D(g,sq(S(I,alpha)));
 exact(S(rr,S(uu,gamma))[0]===0n);exact(le(g,M(alpha,eta)));exact(le(Z,rr));exact(le(rr,uu));
}
console.log({exactSchur:checks});
let k=0;const yes=v=>{if(!v)throw Error("Bessel check");k++};
function series(n,x){
 let s=1,m=1,h=0;
 for(let j=1;j<=2000;j++){
  m*=x*x/(4*j*(j+n));s+=m;h+=2*j*m;
  if(j>x&&m<1e-16*s)break;
 }
 return [Math.log(s)+n*Math.log(x/2)-Array.from({length:n},(_,i)=>Math.log(i+1)).reduce((a,b)=>a+b,0),n+h/s];
}
let bessel=0;
for(let n=1;n<=100;n++)for(let x=2;x<=100;x+=2){
 const [v,g]=series(n+1,x),[w,h]=series(1,x),f=g-h;
 yes(f>=-1e-10&&f<=Math.min(n,3*n*(n+2)/x)+1e-9);
 const [v2]=series(n+1,2*x),[w2]=series(1,2*x);const diff=(v2-w2)-(v-w);yes(diff>=-1e-9&&diff<=3*n*(n+2)/(2*x)+1e-9);
 bessel+=2;
}
console.log({checks:k,bessel});
