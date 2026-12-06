const ok=x=>{if(!x)throw Error("certificate failed"); checks++}; let checks=0;
const mul=(a,b)=>{
 const d=[0n,0n,0n,0n];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)
 d[i^j]+=a[i]*b[j]*BigInt((i&j&1?21:1)*(i&j&2?5:1));
 return d
};
const change=(a,h)=>a.map((v,j)=>h&1&&j&1?v*-1n:v).map((v,j)=>h&2&&j&2?v*-1n:v);
const power=(a,k)=>{let x=[1n,0n,0n,0n];while(k--)x=mul(x,a);return x};
const r=[5n,-1n,0n,0n],s=[7n,0n,-3n,0n];
ok(mul(r,change(r,1)).join()==="4,0,0,0");
ok(mul(s,change(s,2)).join()==="4,0,0,0");
const keys=[];
for(let a=0;a<=18;a++)for(let b=0;a+b<=18;b++)keys.push({a,b,k:a+b,d:mul(power(r,a),power(s,b))});
for(let j=0;j<keys.length;j++)for(let i=0;i<j;i++){
 const x=keys[i],y=keys[j],k=Math.max(x.k,y.k),d=x.d.map((v,l)=>(v<<BigInt(k-x.k))-(y.d[l]<<BigInt(k-y.k)));
 const z=[1,2,3].reduce((q,h)=>mul(q,change(d,h)),d);
 ok(z[0]!==0n&&z.slice(1).every(v=>v===0n));
 ok(z[0]%(1n<<BigInt(4*k))===0n);
}
// Unnormalised Bargmann basis. D_i + x_i has the same occupation shifts.
function position(n,i){const ans=[];const r=n.slice();r[i]++;ans.push([r,1]); if(n[i]){const s=n.slice();s[i]--;ans.push([s,n[i]])}return ans}
const degrees=n=>[n[0]+n[1]+n[2],n[3]+n[4]+n[5]];
for(let i=0;i<4096;i++){
 const n=Array.from({length:6},(_,j)=>(i>>(2*j))&3),deg=degrees(n);
 let diag=[0,0];
 for(let a=0;a<6;a++)for(const [s,v] of position(n,a))for(const [t,w] of position(s,a)){
  if(degrees(t).join()===deg.join()){ok(t.join()===n.join());diag[a/3|0]+=v*w}
 }
 ok(diag[0]===2*deg[0]+3);ok(diag[1]===2*deg[1]+3);
 for(let a=0;a<3;a++)for(const [s] of position(n,a))for(const [t] of position(s,a+3)){
  ok(degrees(t).join()!==deg.join());ok((degrees(t)[0]&1)!==(deg[0]&1));
 }
}
// Low-weight loss exponent: 1/2 − 14/100 = 9/25 > 1/3.
ok(9*3>25);
console.log(checks);
