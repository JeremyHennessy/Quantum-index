import assert from 'node:assert/strict';
// Six commuting standard Gaussian coordinates; integer coefficients throughout.
const base=16,p=Array.from({length:6},(_,i)=>base**i);
const m=(...xs)=>new Map(xs);
const add=(...l)=>{const o=new Map();for(const a of l)for(const [k,v]of a)o.set(k,(o.get(k)||0n)+v);return o};
const sc=(a,s)=>new Map([...a].map(([k,v])=>[k,v*BigInt(s)]));
const mul=(a,b)=>add(...[...a].map(([k,v])=>new Map([...b].map(([u,w])=>[k+u,v*w]))));
const sq=a=>mul(a,a), one=m([0,1n]), X=p.map(y=>m([y,1n]));
const sum=(a)=>add(...a), xx=sum(X.slice(0,3).map(sq)),yy=sum(X.slice(3).map(sq));
const uv=sum([0,1,2].map(i=>mul(X[i],X[3+i])));
const s=mul(add(xx,sc(one,-3)),add(yy,sc(one,-3)));
const t=add(sc(add(sq(uv),sc(xx,-1),sc(yy,-1),sc(one,3)),3),sc(s,-1));
const fac=(n)=>{if(n%2)return 0n;let b=1n;for(let i=1;i<n;i+=2)b*=BigInt(i);return b;};
const E=(a)=>[...a].reduce((z,[k,v])=>z+v*p.reduce((q,y)=>q*fac(Math.floor(k/y)%base),1n),0n);
const moment=a=>[sq(s),mul(s,t),sq(t)].map(h=>E(mul(a,h)));
const expected=[[36n,0n,180n],[2700n,0n,11340n],[588n,960n,4620n],[1764n,0n,8820n]];
for(const [i,a]of [one,sq(xx),sq(uv),mul(xx,yy)].entries())assert.deepEqual(moment(a),expected[i]);
assert.equal(9*(49-77)+3*7*(75-63),0);
let pairs=0;
for(let i=-40;i<=40;i++)for(let j=-40;j<=40;j++){
 if(!i&&!j)continue;
 const p=BigInt(i*i-j*j),q=BigInt(2*i*j),h=BigInt(i*i+j*j);
 assert.equal(p*p+q*q,h*h);
 pairs++;
}
console.log({moment_checks:12,rotation_checks:pairs,expected:expected.map(x=>x.map(String))});
