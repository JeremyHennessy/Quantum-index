import assert from 'node:assert/strict';
let checked=0; const eq=(a,b)=>{assert.equal(a,b);checked++};
const C=(n,k)=>{ if(k<0 || k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z};
let pre=[1n],cur=[1n,1n];
for(let m=2;m<=120;m++){
 let now=Array(Math.floor((m+1)/2)+1).fill(0n);
 for(let k=0;k<now.length;k++){now[k]=(cur[k]??0n)+(pre[k-1]??0n);eq(now[k],C(m-k+1,k));}
 pre=cur;cur=now;
}
for(let a=1;a<=20;a++){
 // Difference of two independent path spectral values; each centered path
 // moment of even order 2j equals binomial(2j,j). Symmetry turns minus into plus.
 const n=2*a;
 let e=0n;
 for(let j=0;j<=a;j++) e+=C(n,2*j)*C(2*j,j)*C(n-2*j,a-j);
 eq(e,C(n,a)**2n);
}
for(let m=2;m<=12;m++){
 const E=[];
 for(let i=0;i<=m;i++)E.push([2*i,2*i+1]);
 for(let i=0;i<m;i++)E.push([2*i,2*i+2],[2*i+1,2*i+3]);
 const adj=Array(2*(m+1)).fill(0).map(()=>[]);
 for(const [a,b] of E){adj[a].push(b);adj[b].push(a)}
 const cycles=new Set();
 for(let a=0;a<adj.length;a++)for(const b of adj[a])for(const c of adj[b])
 for(const d of adj[c])if(a!==c&&b!==d&&adj[d].includes(a))cycles.add([a,b,c,d].sort((x,y)=>x-y).join(','));
 eq(cycles.size,m);
 eq(Math.max(...adj.map(x=>x.length)),3);
}
console.log(checked+' exact ladder, hard-core and spectral moment checks');
