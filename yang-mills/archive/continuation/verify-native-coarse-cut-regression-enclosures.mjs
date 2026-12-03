import assert from 'node:assert/strict';
function norm(p,x){return Math.sqrt(p.reduce((s,v,i)=>s+v*x[i]**2,0));}
function cond(p,x,key){
 const m=new Map();
 for(let i=0;i<p.length;i++){const k=key(i),r=m.get(k)??[0,0];r[0]+=p[i];r[1]+=p[i]*x[i];m.set(k,r);}
 return p.map((_,i)=>{const r=m.get(key(i));return r[1]/r[0];});
}
let n=0;
for(let seed=1;seed<=256;seed++){
 const rows=Array.from({length:64},(_,i)=>({b:i>>3,bc:i>>4,c:(i>>1)&3,k:i&1}));
 const f=rows.map(({b,c,k})=>((b*7+c*3+k*seed)%19-9)/10);
 const ff=rows.map(({bc,c})=>((bc*7+c*3)%19-9)/10);
 let p=rows.map((r,i)=>1+(r.bc+r.c)/5+.001*((i*seed)%11));
 let v=rows.map(({bc,c})=>1+(bc+c)/5);
 const normp=p.reduce((a,b)=>a+b),normv=v.reduce((a,b)=>a+b);
 p=p.map(x=>x/normp);v=v.map(x=>x/normv);
 const b=i=>rows[i].b,bc=i=>rows[i].bc,S=i=>((rows[i].b*3)%7)<3?0:1;
 const hb=cond(p,f,b),hs=cond(p,f,S),kb=cond(v,ff,b),kc=cond(v,ff,bc),ks=cond(v,ff,S);
 assert.ok(kb.every((x,i)=>Math.abs(x-kc[i])<1e-12));
 const A=norm(p,hb.map((x,i)=>x-hs[i])),B=norm(v,kc.map((x,i)=>x-ks[i]));
 const delta=Math.max(...p.map((x,i)=>Math.abs(v[i]/x-1)));
 const e=Math.max(...f.map((x,i)=>Math.abs(x-ff[i])));
 assert.ok(Math.abs(A-B)<=8*delta+2*e+1e-12);
 n++;
}
console.log(JSON.stringify({conditionalFixtures:n}));