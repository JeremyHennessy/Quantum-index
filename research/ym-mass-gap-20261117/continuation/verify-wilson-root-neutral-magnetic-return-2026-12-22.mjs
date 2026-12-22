// Exact periodic geometry and independent integer SU(2) checks.
let count=0;
function eq(a,b){if(a!==b)throw Error("Mismatch: "+a+" vs "+b);count++}
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const axes=[[1,0,0],[0,1,0],[0,0,1]];
for(const L of [5,6,7,9]){
 const wrap=r=>r.map(v=>(v%L+L)%L).join(",");
 const edge=(a,b)=>[wrap(a),wrap(b)].sort().join("/");
 const square=(p,e,f)=>{let q=add(p,e),r=add(q,f),s=add(p,f);return [edge(p,q),edge(q,r),edge(r,s),edge(s,p)]};
 for(const root of [[0,0,0],[L-1,L-1,L-1],[0,L-1,1]]){
 const e=axes[0],f=axes[1],neg=v=>v.map(x=>-x);
 const active=new Set([...square(root,e,f),...square(root,neg(e),neg(f))]);
 eq(active.size,8);const counts=new Array(5).fill(0),seen=new Set();
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const es=square([x,y,z],axes[i],axes[j]),k=es.filter(e=>active.has(e)).length;
 const key=es.slice().sort().join("|");eq(seen.has(key),false);seen.add(key);counts[k]++;
 }
 eq(counts[4],2);eq(counts[3],0);eq(counts[2],2);
 }
}
function dot4(n,a,b){
 const out=[[a,b,BigInt((n-2*a)*(n-2*b))]];
 if(a>0&&b<n)out.push([a-1,b+1,BigInt(2*a*(n-b))]);
 if(a<n&&b>0)out.push([a+1,b-1,BigInt(2*(n-a)*b)]);
 return out
}
function xp(n,k,s,sgn){
 const alpha=sgn===1?n+2:n;
 const out=[[k,s,BigInt(alpha+sgn*(n-2*k)*(1-2*s))]];
 if(s===0&&k>0)out.push([k-1,1,BigInt(sgn*2*k)]);
 if(s===1&&k<n)out.push([k+1,0,BigInt(sgn*2*(n-k))]);
 return out
}
function push(m,k,x){m.set(k,(m.get(k)||0n)+x)}
for(let n=0;n<=28;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)
for(const e of [1,-1])for(const f of [1,-1]){
 const A=new Map(),B=new Map();
 for(let s=0;s<2;s++) for(const [k,u,c] of xp(n,a,s,e)) for(const [l,v,d] of xp(n,b,1-s,f)){
 if(u+v!==1)continue;
 push(A,k+":"+l,c*d*BigInt((u===s)?1:-1));
 }
 const ae=e===1?n+2:n,af=f===1?n+2:n;
 push(B,a+":"+b,BigInt(2*ae*af));
 for(const [k,l,c] of dot4(n,a,b))push(B,k+":"+l,-BigInt(2*e*f)*c);
 for(const k of new Set([...A.keys(),...B.keys()]))eq(A.get(k)||0n,B.get(k)||0n);
}
for(let n=5;n<=512;n++){
 const d=BigInt(n+1),a=8n+4n*d,b=8n-4n*d;
 for(const k of [0,1,2,4])for(let r=0;r<=k;r++)
   eq((12-2*k+2*(n+1)*(2*r-k))!==0,true);
 // (1/a+1/b-1/4)/d² = 1/[4(4-d²)]
 eq((4n*(a+b)-a*b)*(4n-d*d),a*b*d*d);
}
for(let n=1;n<=70;n++){
 const choose=[1n];let fac=1n;
 for(let k=1;k<=n;k++){choose.push(choose.at(-1)*BigInt(n-k+1)/BigInt(k));fac*=BigInt(k)}
 const del=new Map(),alt=new Map(),root=new Map();
 for(let a=0;a<=n;a++)for(let c=0;c<=n;c++){
 const b=n-a,d=n-c,coef=choose[a]*choose[c]*BigInt((a+c)%2?-1:1);
 push(root,[a,b,c,d].join(":"),coef);
 for(const [x,y,z] of dot4(n,a,d))push(del,[x,b,c,y].join(":"),coef*z);
 for(const [x,y,z] of dot4(n,b,c))push(alt,[a,x,y,d].join(":"),coef*z);
 }
 let norm=0n,vnorm=0n,inner=0n;
 const wt=k=>fac**4n/k.split(":").reduce((p,a)=>p*choose[Number(a)],1n);
 for(const [k,c] of root)vnorm+=c*c*wt(k);
 for(const k of new Set([...del.keys(),...alt.keys()])){
 const a=del.get(k)||0n,b=alt.get(k)||0n,w=wt(k);eq(a,b);norm+=a*a*w;inner+=a*(root.get(k)||0n)*w;
 }
 eq(inner,0n);
 const d=BigInt(n+1);eq(3n*norm,(d*d-1n)**2n*vnorm);
}
console.log(count+" exact geometry, fusion and four-carrier checks passed.");
