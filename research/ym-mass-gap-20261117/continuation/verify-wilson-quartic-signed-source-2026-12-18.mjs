import assert from "node:assert/strict";
function gcd(a,b){a=a<0n?-a:a;return b?gcd(b,a%b):a;}
const F=(n,d=1)=>{n=BigInt(n);d=BigInt(d);assert(d);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];};
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),neg=a=>F(-a[0],a[1]);
const nil=()=>F(0),size=9,poly=(...entries)=>{const p=Array.from({length:size},nil);for(const [i,x] of entries)p[i]=x;return p;};
function plus(a,b){return a.map((x,i)=>add(x,b[i]));}
function times(a,b){const c=poly();for(let i=0;i<size;i++)for(let j=0;j<size-i;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return c;}
function det(m){if(m.length===1)return m[0][0];return m[0].reduce((a,b,j)=>plus(a,times(j%2?b.map(neg):b,det(m.slice(1).map(r=>r.filter((_,l)=>l!==j))))),poly());}
let checks=0;
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=0;c<=5;c++)for(let d=1;d<=5;d++){
 const lam2=F(-b*b,d),lam4=F(b**4*(a*a+c*c),d**3*a*a),L=poly([2,neg(lam2)],[4,neg(lam4)]),LQ=plus(L,poly([0,F(d)]));
 const U=x=>poly([1,F(-x)]),Z=poly();
 // P0=z, nonzero-slope (e,o), complement q; center signs +,+,-,-.
 const determinant=det([[L,Z,Z,U(b)],[Z,L,U(a),U(c)],[Z,U(a),L,Z],[U(b),U(c),Z,LQ]]);
 for(let n=0;n<8;n++)assert.deepEqual(determinant[n],F(0));checks+=8;
}
console.log(JSON.stringify({checks,scope:"exact rational four-state characteristic determinant and Feshbach quartic coefficient"}));
