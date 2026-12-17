import assert from 'node:assert/strict';
let n=0; const check=x=>{assert.ok(x);++n};
for(const L of [[3,3,3],[3,4,5],[4,4,4],[5,5,5],[6,4,3]]) {
 const sites=[]; for(let x=0;x<L[0];x++)for(let y=0;y<L[1];y++)for(let z=0;z<L[2];z++) sites.push([x,y,z]);
 const N=3*sites.length, key=(x,i)=>3*((x[0]*L[1]+x[1])*L[2]+x[2])+i;
 const inc=(x,j)=>x.map((v,i)=>i===j?(v+1)%L[i]:v);
 const adj=Array.from({length:N},()=>new Set()), p=[];
 for(const x of sites)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const s=[key(x,i),key(inc(x,i),j),key(inc(x,j),i),key(x,j)];
   p.push(s);check(new Set(s).size===4);
   for(const e of s)for(const h of s)if(e!==h)adj[e].add(h);
 }
 const col=[];
 for(const e of adj.keys()){check(adj[e].size<=12); const ban=new Set([...adj[e]].map(h=>col[h])); let k=0;while(ban.has(k))++k;col[e]=k;check(k<=12);}
 for(const s of p)check(new Set(s.map(e=>col[e])).size===4);
 for(const e of adj.keys())for(let j=0;j<=12;j++)check([...adj[e]].filter(x=>col[x]===j).length<=12);
 // Z/4 phases for an actual uniform pi/2 embedded Abelian field on a periodic even-area-compatible box.
 if(L[0]*L[1]%4===0){
  const phases=[];for(const x of sites){phases[key(x,0)]=-x[1];phases[key(x,1)]=x[1]===L[1]-1?L[1]*x[0]:0;phases[key(x,2)]=0;}
  const angle=Array.from({length:N},()=>[0,0]);let W=0;
  for(const s of p){
   const t=(phases[s[0]]+phases[s[1]]-phases[s[2]]-phases[s[3]])*Math.PI/2;
   W+=1-Math.cos(t); for(let a=0;a<4;a++){angle[s[a]][0]+=Math.cos(t);angle[s[a]][1]+=(a<2?-1:1)*Math.sin(t);}
  }
  check(Math.abs(W-sites.length)<1e-9);
  for(const [real,im] of angle){check(real>0);check(Math.abs(Math.hypot(real,im)-real)<1e-12);}
 }
}
for(let n=1;n<=80;n++)for(let seed=0;seed<37;seed++){
 const d=Array.from({length:n},(_,i)=>((53*i+seed*7+i*seed)%81)/10);
 const k=1+seed%13, tau=0.1+(seed%8)*0.9;
 const l=Array(k).fill(0);
 d.forEach((v,i)=>l[i%k]+=Math.max(v-tau/2,0));
 check(l.reduce((a,b)=>a+b,0)+1e-9>=d.reduce((a,b)=>a+b,0)-n*tau/2);
 if(d.reduce((a,b)=>a+b,0)>=n*tau)check(Math.max(...l)+1e-9>=n*tau/(2*k));
 const B=4+4*12*576/tau,t=1/Math.sqrt(B),th=t*Math.tanh(1),cap=Math.tanh(1)*n*tau/(4*k);
 check(-th*n*tau/(2*k)+t*cap <= -th*n*tau/(4*k)+1e-12);
}
console.log(n+' checks: periodic conflict geometry, Abelian flux, collective clip and heat exponent');
