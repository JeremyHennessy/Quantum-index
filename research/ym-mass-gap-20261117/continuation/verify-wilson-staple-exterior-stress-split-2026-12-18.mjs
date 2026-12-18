// Exact quaternion and spectral polynomial checks, Node.
let count=0;const ok=(x,m)=>{if(!x)throw Error(m);count++};
const dot=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0n);
const sub=(x,y)=>x.map((v,i)=>v-y[i]);
const a=[];
for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)for(const s of [-1n,1n])for(const t of [-1n,1n]){
 const x=[0n,0n,0n,0n];x[i]=3n*s;x[j]=4n*t;a.push(x);
}
let z=78123;
function next(){z=(Math.imul(z,1664525)+1013904223)>>>0;return a[(z>>>13)%a.length];}
let cancelled=0;
for(let i=0;i<17000;i++){
 const u=next(),v=next(),w=next(),x=next(),y=next(),p=[v,i%19===0?v.map(t=>-t):w,x,i%19===0?x.map(t=>-t):y];
 const S=[0,1,2,3].map(j=>p.reduce((s,v)=>s+v[j],0n));
 const db=dot(u,S),W=100n-db,r2=dot(S,S);
 const f=25n*r2-db*db, V=25n*p.reduce((t,a,i)=>t+p.slice(i+1).reduce((r,b)=>r+dot(sub(a,b),sub(a,b)),0n),0n);
 ok(dot(u,u)===25n,'round quaternion');
 ok(f>=0n&&V>=0n,'nonnegative force and exterior');
 ok(8n*25n*W===f+V+W*W,'nonlinear split');
 ok(V===10000n-25n*r2,'central link cancels');
 if(r2===0n){cancelled++;ok(f===0n,'zero staple floor');}
}
for(let q=1n;q<=400n;q++)for(let i=1n;i<=48n;i++){
 const l= i*q/4n,w2=4n*l;
 ok(16n*q-l>=4n*q,'Brillouin multiplier does not vanish');
 ok(w2*(64n*q-w2)===16n*l*(16n*q-l),'paired energy identity');
 ok((l+16n*q-l)**2n===(16n*q)**2n,'sum and cross must be retained');
}
console.log({count,cancelled});
