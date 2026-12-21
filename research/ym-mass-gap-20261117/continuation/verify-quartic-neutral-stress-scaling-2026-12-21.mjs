// Exact polynomial commutators on Gaussian-polynomial vectors.
// This checks the signs and centered virial identity, not the actual spectrum.
const pos=(x,i,d)=>x.map((y,j)=>i===j?y+d:y);
const X=x=>x.join(",");
const M=()=>new Map();
function put(a,k,c){if(!c)return;const z=X(k),n=(a.get(z)||0n)+c;if(n)a.set(z,n);else a.delete(z)}
function sum(...a){const b=M();for(const p of a)for(const [k,c] of p)put(b,k.split(",").map(Number),c);return b}
const scale=(a,s)=>new Map([...a].map(([k,c])=>[k,s*c]).filter(x=>x[1]));
function K(a){const b=M();for(const [k,c] of a){const x=k.split(",").map(Number);for(let i=0;i<9;i++){const n=x[i];if(n>1)put(b,pos(x,i,-2),-BigInt(n*(n-1))*c);put(b,x,BigInt(2*n+1)*c);put(b,pos(x,i,2),-c)}}return b}
function D2(a){const b=M();for(const [k,c] of a){const x=k.split(",").map(Number);
 put(b,x,BigInt(2*x.reduce((s,n)=>s+n,0)+9)*c);for(let i=0;i<9;i++)put(b,pos(x,i,2),-2n*c);
}return b}
function R(a){const b=M();for(const [k,c] of a){const x=k.split(",").map(Number);for(let i=0;i<9;i++)put(b,pos(x,i,2),c)}return b}
function V(a){const b=M();for(const [k,c] of a){const t=k.split(",").map(Number);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let r=0;r<3;r++)for(let s=r+1;s<3;s++){
 const p=3*i+r,q=3*j+s,u=3*i+s,v=3*j+r;
 put(b,pos(pos(t,p,2),q,2),c);put(b,pos(pos(t,u,2),v,2),c);put(b,pos(pos(pos(pos(t,p,1),q,1),u,1),v,1),-2n*c);
 }}return b}
const H=a=>sum(K(a),V(a));let checks=0,states=0;
function test(p){
 const a=M();put(a,p,1n);
 for(const delta of [sum(H(R(a)),scale(R(H(a)),-1n),scale(D2(a),2n)),
                     sum(H(D2(a)),scale(D2(H(a)),-1n),scale(K(a),-4n),scale(V(a),8n)),
                     sum(H(sum(H(R(a)),scale(R(H(a)),-1n))),scale(sum(H(R(H(a))),scale(R(H(H(a))),-1n)),-1n),scale(K(a),8n),scale(V(a),-16n))]){
  if(delta.size)throw Error("symbolic identity "+X(p));checks++;
 }states++;
}
function gen(i,left,x){if(i===9){test(x);return}for(let j=0;j<=left;j++)gen(i+1,left-j,[...x,j])}
gen(0,3,[]);
console.log(JSON.stringify({states,checks}));

