import assert from 'node:assert/strict';
const ads=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(j===i)));
const columns=[...ads,...ads,ads[0],ads[3], ...ads.slice(0,3).map((v,i)=>v.map((z,k)=>z-ads[i+1][k]))];
assert.equal(columns.length,13);
const C=ads.map((_,i)=>ads.map((_,j)=>columns.reduce((z,v)=>z+v[i]*v[j],0)));
assert.deepEqual(C,[[4,-1,0,0],[-1,4,-1,0],[0,-1,4,-1],[0,0,-1,4]]);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const a=Math.sqrt(11)/2,b=Math.sqrt(19)/2,want=149*Math.sqrt(5)/(576*a*b);
function f(l,d,sgn) {
 const high=(4+d*l+Math.hypot(4-d*l,2*Math.sqrt(l)))/2;
 const z=l*(4*d-1)/high, rat=Math.sqrt(l)/(4-z), amp=1/Math.sqrt(2*(1+rat*rat));
 const vec=[rat*amp,Math.sqrt(l)*amp,sgn*Math.sqrt(l)*amp,sgn*rat*amp];
 return columns.map(c=>Math.sqrt(z/(z+4))/z*dot(vec,c)**2);
}
const rows=[];
for(const l of [1e-2,1e-3,1e-4,1e-5,1e-6,1e-7]){
 const x=f(l,3,1), y=f(l,5,-1), q=(8*Math.sqrt(5)/9)*dot(x,y)/l;
 assert(Math.abs(q-want)<5*l);
 rows.push([l,q]);
}
// Integer Laplacian contractions: fourth derivatives of z_i z_j z_k z_l.
let checked=0;
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){
 const e=[0,0,0];for(const i of [a,b,c,d])e[i]++;
 let val=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++){const k=[0,0,0];k[i]+=2;k[j]+=2;if(e.join()==k.join())val+=e.reduce((a,n)=>a*(n===4?24:n===2?2:1),1);}
 assert.equal(val,8*(Number(a===b&&c===d)+Number(a===c&&b===d)+Number(a===d&&b===c)));checked++;
}
console.log({rows,want,checked});
