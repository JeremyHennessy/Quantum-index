
import assert from 'node:assert/strict';
// Exact Hurwitz-unit quaternion fixtures with denominator 2.
const units=[];
for(let j=0;j<4;j++)for(const s of [-2,2])units.push([0,0,0,0].map((z,k)=>j===k?s:z));
for(let j=0;j<16;j++)units.push([0,1,2,3].map(k=>j>>k&1?1:-1));
const mul=([a,b,c,d],[e,f,g,h])=>[(a*e-b*f-c*g-d*h)/2,(a*f+b*e+c*h-d*g)/2,(a*g-b*h+c*e+d*f)/2,(a*h+b*g-c*f+d*e)/2];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const price=q=>2-q[0];
let checks=0;
for(let i=0;i<65536;i++){
 let r=(i+1)*97;const rand=()=>{r=(Math.imul(r,1664525)+1013904223)>>>0;return units[(r>>>12)%24]};
 const w=[rand(),rand(),rand(),rand()], u=[rand(),rand(),rand(),rand()];
 const loop=x=>mul(mul(mul(x[0],x[1]),inv(x[2])),inv(x[3]));
 assert(price(loop(w))<=5*(price(loop(u))+w.reduce((n,e,j)=>n+price(mul(inv(e),u[j])),0)));checks++;
}
for(const L of [4,6,8])for(const N of [4,8,12]){
let mass=0, links=new Map();
const key=(x,a,k)=>[k,a,...x].join(',');
const shift=(x,a)=>x.map((v,j)=>j===a?(v+1)%L:v);
for(let k=0;k<N;k++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
const w=(x*7+y*3+z*5+a+2*b+k*7)%17;
const p=[x,y,z], f=[key(p,a,k),key(p,b,k),key(shift(p,a),b,k),key(shift(p,b),a,k)];
assert.equal(new Set(f).size,4);checks++;
mass+=w;for(const e of f)links.set(e,(links.get(e)||0)+w);
}
assert.equal([...links.values()].reduce((s,x)=>s+x,0),4*mass);checks++;
assert(Math.max(...links.values())<=4*16);checks++;
}
for(let M=1n;M<=80n;M++)for(let k=0n;k<=M;k++){
 const qNum=1n, qDen=16n;
 const lhs=2n**M*qNum**k, rhs=qDen**k;
 if(4n*k>=M)assert(lhs<=rhs);checks++;
}
console.log(checks+" exact geometry, group-price and counting assertions");
