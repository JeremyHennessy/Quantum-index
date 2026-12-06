import assert from 'node:assert/strict';
const key=a=>a.join(','); const put=(m,k,c)=>m.set(k,(m.get(k)||0n)+c);
const ex=(i,j)=>{const a=Array(6).fill(0);a[i]++;a[j]++;return a};
const pp=new Map(),tt=new Map();for(let i=0;i<3;i++)for(let j=3;j<6;j++)put(pp,key(ex(i,i).map((x,k)=>x+ex(j,j)[k])),1n);
for(let i=0;i<3;i++)for(let j=0;j<3;j++){const a=ex(i,j),b=ex(3+i,3+j);put(tt,key(a.map((x,k)=>x+b[k])),3n);}
for(const [k,c] of pp)put(tt,k,-c);
const fact=n=>{let a=1n;for(let k=2;k<=n;k++)a*=BigInt(k);return a};
function inn(a,b){let z=0n;for(const[k,c] of a)z+=c*(b.get(k)||0n)*k.split(',').reduce((f,x)=>f*fact(+x),1n);return z}
function X(m,i){const o=new Map();for(const [k,c] of m){const a=k.split(',').map(Number);a[i]++;put(o,key(a),c);a[i]--;if(a[i]){const q=a[i];a[i]--;put(o,key(a),c*BigInt(q));}}return o}
function both(m){const o=new Map();for(let i=0;i<3;i++)for(const [k,c] of X(X(m,i),3+i))put(o,k,c);return o;}
function r2(m,base){let o=new Map();for(let i=base;i<base+3;i++)for(const [k,c] of X(X(m,i),i))put(o,k,c);return o;}
const A=inn(pp,pp),D=inn(tt,tt),M=[[inn(pp,both(both(pp))),inn(pp,both(both(tt)))],[inn(tt,both(both(pp))),inn(tt,both(both(tt)))]];
assert.equal(A,36n);assert.equal(D,180n);assert.equal(inn(pp,tt),0n);
assert.deepEqual(M,[[588n,960n],[960n,4620n]]);
for(const state of [pp,tt])assert.equal(inn(state,r2(r2(state,0),3)),49n*inn(state,state));
const diag=[];
for(const state of [pp,tt]){
 diag.push(String(inn(state,r2(r2(state,0),0))/inn(state,state)));
 assert.equal(inn(state,r2(r2(state,0),0)),(state===pp?75n:63n)*inn(state,state));
}
const a=Math.sqrt(11)/2,b=Math.sqrt(19)/2;const want=Math.sqrt(5)*a*b/9;
function amplitudes(l,d){
 const high=(4+d*l+Math.hypot(4-d*l,2*Math.sqrt(l)))/2;
 const z=l*(4*d-1)/high;
 const ratio=Math.sqrt(l)/(4-z);
 return [Math.sqrt(z/(z+4))/(2*l*(1+ratio**2)), Math.sqrt(z/(z+4))*ratio**2/(2*(1+ratio**2))];
}
const rows=[];
for(const l of [1e-2,1e-3,1e-4,1e-5,1e-6,1e-7]){
 const [u,c]=amplitudes(l,3),[v,d]=amplitudes(l,5);
 const f=(8*Math.sqrt(5)/9)*2*(l*u*v+c*d);
 assert(Math.abs(f-want)<5*l);
 rows.push([l,f]);
}
console.log({M:M.map(r=>r.map(String)),norms:[String(A),String(D)],diag,want,rows});
