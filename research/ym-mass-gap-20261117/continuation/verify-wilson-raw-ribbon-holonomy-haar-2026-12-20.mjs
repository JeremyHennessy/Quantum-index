// Check conditional line geometry, quaternion translation identity, and scalar Haar envelopes.
let checks=0,seriesTerms=0,plaquettes=0;
function check(x){if(!x)throw Error("check "+checks);checks++}
const q=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const m=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d],eq=(a,b)=>a.every((x,i)=>x===b[i]),prod=a=>a.reduce(m,q[0]);
let state=725194;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return q[state>>>29]};
for(let L=2;L<=41;L++)for(let t=0;t<1000;t++){
 const preferred=Array.from({length:L},rand),noise=Array.from({length:L},rand),shuffled=[];
 let tail=q[0]; for(let i=L-1;i>=0;i--){shuffled.unshift(prod([inv(tail),noise[i],tail]));tail=m(preferred[i],tail)}
 check(eq(prod(preferred.map((p,i)=>m(p,noise[i]))),m(tail,prod(shuffled))));
}
for(const sides of [[4,4,4,4],[6,8,10,12],[8,12,16,24],[12,16,12,8]])for(const omit of [0,1,2]){
 const [L0,L1,L2,L3]=sides;
 const select=([t,x,y,z],j)=>j===1&&(t+y+z)%2===0&&t>=omit&&t<L0-omit;
 const plus=(a,j)=>a.map((v,k)=>j===k?(v+1)%sides[k]:v);
 for(let t=0;t<L0;t++)for(let x=0;x<L1;x++)for(let y=0;y<L2;y++)for(let z=0;z<L3;z++){
  const a=[t,x,y,z];for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
   const count=[select(a,j),select(a,k),select(plus(a,j),k),select(plus(a,k),j)].filter(Boolean).length;
   check(count<=1);plaquettes++;
  }
 }
}
function I(k,n){if(!k)return n===0?1:0;let t=1;for(let i=1;i<=n;i++)t*=k/(2*i);let u=t;
 for(let j=1;j<500;j++){t*=k*k/(4*j*(j+n));u+=t;seriesTerms++;if(t<u*1e-16)break}return u;
}
for(const k of [0.001,0.03,0.1,0.5,1,2,4,8,16,24,32,48,64,96,120,192,300]) {
 const is=Array.from({length:100},(_,n)=>I(k,n)),rho=Math.max(is[2],is[3])/is[1];
 check(rho<=1-1/(16*(1+k)));check(is[2]/is[1]<1);
 for(let n=2;n<98;n++){
  check(is[n]/is[1]<=rho+1e-13);
  check(Math.abs((is[n-1]-is[n+1])/is[1]-(2*n/k)*is[n]/is[1])<1e-12);
 }
}
for(let n=1;n<=19;n++)for(let j=1;j<=38;j++){
 const d=j/(100*n),ell=(1-d)**n,high=(1+d)**n,eta=Math.expm1(n*d);
 check(high-1<=eta+1e-14);check(1-ell<=eta+1e-14);
}
console.log(JSON.stringify({checks,plaquettes,seriesTerms}));
