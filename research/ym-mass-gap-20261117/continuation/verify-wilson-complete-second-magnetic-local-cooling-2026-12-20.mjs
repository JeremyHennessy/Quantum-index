import assert from 'node:assert/strict';
let checks=0,sawExcited=false;const ok=x=>{assert.ok(x);checks++};
const diag=(a,b,c)=>[[a,0n,0n],[0n,b,0n],[0n,0n,c]];
const I=diag(1n,1n,1n),Z=diag(0n,0n,0n),P=diag(1n,0n,0n),Q=diag(0n,1n,1n);
const scale=(a,c)=>a.map(r=>r.map(x=>x*c)), add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const mul=(a,b)=>a.map(r=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0n)));
const mult=(...p)=>p.reduce(mul,I), tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
const pow=n=>diag(8n**BigInt(n),5n**BigInt(n),3n**BigInt(n));
const V=[[0n,1n,2n],[1n,2n,3n],[2n,3n,1n]];
const W=add(mul(V,V),scale(I,-5n));
const A=[[0n,2n,-3n],[2n,3n,-1n],[-3n,-1n,-2n]];
const exp=w=>[I,scale(V,w),scale(W,w),scale(mul(V,W),w*w)];
const two=(x,y)=>[0,1,2,3].map(k=>[0,1,2,3].filter(i=>(i&k)===i).reduce((s,i)=>add(s,mul(x[i],y[k-i])),Z));
const K=[pow(1),Z,Z,Z], longest=(d)=>d.indexOf(Math.max(...d)), tag=(d,o)=>o+':'+longest(d)+':'+d.filter((_,i)=>i!==longest(d)).join(',');
for(let N=3;N<=23;N++){
 const loop=[I,Z,Z,Z];let p=loop;const w=j=>j===0||j===N?1n:2n;
 for(let j=0;j<=N;j++){p=two(p,exp(w(j)));if(j<N)p=two(p,K);}
 let direct=0n,norm=0n;const tags=new Set();
 for(let j=0;j<=N;j++)for(let k=0;k<=N;k++){
   const a=Math.min(j,k),b=Math.abs(j-k),c=N-Math.max(j,k),dur=[a,b,c],h=longest(dur),pa=dur.map(pow);
   const B=j<=k?V:W,C=j<=k?W:V;
   const run=(g)=>tr(mult(g[0],B,g[1],C,g[2],A));
   const all=run(pa);direct+=w(j)*w(k)*all;norm+=w(j)*w(k);
   const v=pa.slice(),u=pa.slice();v[h]=mul(v[h],P);u[h]=mul(u[h],Q);ok(run(v)+run(u)===all);sawExcited||=run(u)!==0n;
   const left=[A,B,C][h],mid=[B,C,A][h],right=[C,A,B][h],first=dur[(h+1)%3],second=dur[(h+2)%3];
   const exact=mult(mid,pow(first),right,pow(second),left)[0][0];
   ok(run(v)===8n**BigInt(dur[h])*exact);
   ok(mult(mid,mul(pow(first),Q),right,mul(pow(second),Q),left)[0][0]===exact);
   const o=j<k?'-':j>k?'+':'=';
   if(first+second<Math.floor(N/3)){const id=tag(dur,o);ok(!tags.has(id));tags.add(id);}
 }
 ok(direct===tr(mul(p[3],A)));
 ok(norm===4n*BigInt(N)**2n);
 for(let a=0;a<Math.floor(N/3);a++)for(let b=0;b<Math.floor(N/3)-a;b++)for(let h=0;h<3;h++){
   const d=[];d[h]=N-a-b;d[(h+1)%3]=a;d[(h+2)%3]=b;
   if(d[1]===0)ok(tags.has(tag(d,'=')));
   else ok(tags.has(tag(d,'-'))&&tags.has(tag(d,'+')));
 }
}
for(const r of [.1,.25,.5,.75,.9,.97])for(let L=0;L<=60;L++){
 let partial=0;for(let n=L;n<L+1000;n++)partial+=(n+1)*r**n;
 const formula=r**L*((L+1)/(1-r)+r/(1-r)**2);ok(Math.abs(formula-partial)<2e-10*Math.max(1,formula));
}
// Toy hybrid weight deletion with six mutually exclusive vertices and induced incompatibilities.
// Preserve spectators or append independent components; keep the full-period original denominator.
const C=[[0,1,2,3],[2,3,4,5],[1,6,7,8],[8,9,10,11],[12,13,14,15],[14,15,16,17]];
const clash=(x,y)=>x.some(q=>y.includes(q));
const families=[];
for(let m=0;m<64;m++){
 const f=C.map((_,j)=>j).filter(j=>m>>j&1);
 if(!f.some((i,n)=>f.slice(n+1).some(j=>clash(C[i],C[j]))))families.push(f);
}
for(const N of [9,12,15,20])for(let mask=1;mask<128;mask++){
 const U=Array.from({length:7},(_,i)=>i).filter(i=>mask>>i&1),H=C.map(a=>a.some(v=>U.includes(v)));
 const tau=.7,l=Math.ceil(N/3);
 const z=families.reduce((s,f)=>s+tau**(N*4*f.length),0);
 let exact=0;
 for(const f of families)if(f.some(i=>H[i]))exact+=f.reduce((s,i)=>s*tau**C[i].reduce((d,e)=>d+(U.includes(e)?l:N),0),1);
 const bound=H.filter(Boolean).reduce(s=>s*(1+tau**(4*l)),1)-1;
 ok(exact/z<=bound+1e-13);
 for(const [i,j] of [[0,1],[1,10],[10,30]]){const t=(1+tau**(4*N))**j;ok(Math.abs((exact*t)/(z*t)-exact/z)<1e-14);}
}
ok(sawExcited); console.log(JSON.stringify({checks,sawExcited}));
