import assert from 'node:assert/strict';
const q=[];
for(let i=0;i<4;i++) for(const s of [-2,2]) q.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let k=0;k<16;k++) q.push(Array.from({length:4},(_,j)=>(k>>j)&1?1:-1));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
let checks=0;
function eq(a,b){assert.equal(a,b);checks++;}
function moments(a,b,c,d){return q.reduce((s,x)=>s+x[0]**a*x[1]**b*x[2]**c*x[3]**d,0);}
for(let a=0;a<=4;a++)for(let b=0;b+a<=4;b++)for(let c=0;c+b+a<=4;c++)for(let d=0;d+c+b+a<=4;d++){
 const v=[a,b,c,d],n=a+b+c+d;
 eq(moments(...v),v.some(i=>i%2)?0:n===0||n===2?24:v.includes(4)?48:16);
}
let off=0, norm=0; const rect=[0,0,0];
for(const a of q)for(const b of q)for(const c of q){
 const x=mul(mul(a,b),c)[0];
 off+=a[0]*b[0]*c[0]*x;
 norm+=x*x;
 [a,b,c].forEach((v,i)=>rect[i]+=(v[0]**2-1)*x*x);
}
eq(off,24**3); // tr(ABC)=x/4, normalized magnetic coefficient 1/4
eq(norm,16*24**3);
for(const n of rect)eq(n,0);
eq(moments(4,0,0,0)-moments(2,0,0,0),24);
for(let m=3;m<=40;m++){
 const band=[];const idx=new Map();
 const add=s=>{idx.set(s,band.length);band.push(s);};
 for(let i=0;i<m;i++)for(let j=i+2;j<m;j++) add((1n<<BigInt(i))|(1n<<BigInt(j)));
 for(let i=0;i<m-2;i++)add(7n<<BigInt(i));
 let edges=0;
 band.forEach((v,k)=>{let degree=0;for(let j=0;j<m;j++){
 const w=idx.get(v^(1n<<BigInt(j)));if(w!==undefined){degree++;if(w>k)edges++;}
 }
 const isRect=k>=(m-1)*(m-2)/2;
 eq(degree,isRect||idx.has(v|((v&( -v))<<1n))&&((v&( -v))*5n===v)?1:0);
 });
 eq(edges,m-2);
}
console.log(checks+' exact checks');
