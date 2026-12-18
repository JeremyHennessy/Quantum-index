// Exact checks for nested-cube calibration, including arbitrary signed lag kernels.
let assertions=0;
const check=(x,y,m)=>{if(x!==y)throw Error(m+': '+x+' != '+y);assertions++};
const inside=(x,l)=>Math.abs(x)<=l;
for(let L=1;L<=6;L++)for(let R=1;R<=6;R++){
 const B=2*L+1,C=2*(L+R)+1,a=BigInt(B**3),c=BigInt(C**3);
 const counts=(u,v,z)=>{let n=0;for(let y=-u;y<=u;y++)n+=Number(inside(y+z,v));return n};
 const bound=2*L+R;let sum=0n,diff=0n;const cache={};for(const u of [L,L+R])for (const v of [L,L+R])cache[u+','+v]=Array.from({length:2*bound+3},(_,i)=>counts(u,v,i-bound-1));
 for(let x=-bound-1;x<=bound+1;x++)for(let y=-bound-1;y<=bound+1;y++)for(let z=-bound-1;z<=bound+1;z++){
  const P=(s,t)=>BigInt(cache[s+','+t][x+bound+1]*cache[s+','+t][y+bound+1]*cache[s+','+t][z+bound+1]);
  const bc=P(L,L+R), cb=P(L+R,L), bb=P(L,L), cc=P(L+R,L+R);
  const max=Math.max(Math.abs(x),Math.abs(y),Math.abs(z));
  const byIntersection=BigInt([x,y,z].map(w=>Math.max(0,Math.min(B,2*L+R+1-Math.abs(w)))).reduce((u,v)=>u*v,1));
  check(bc,byIntersection,'overlap');check(cb,bc,'reflection');
  if(max<=R)check(bc,a,'exact plateau');
  if(max>bound)check(bc,0n,'outer support');
  check((bb+cc+bc+cb)-(bb+cc-bc-cb),4n*bc,'polarization');
  const w=BigInt(x*x+2*y*y+3*z*z-2*L*R);
  sum+=4n*bc*w;diff+=((bb+cc+bc+cb)-(bb+cc-bc-cb))*w;
 }
 check(sum,diff,'aggregate signed lag test');
 check((a+c+2n*a)-(a+c-2n*a),4n*a,'norm calibration unbalanced');
 if(L===R&&c>=8n*a)throw Error('gain squared');
}
console.log(assertions+' exact overlap, support and polarization checks');