import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(let mask=1;mask<63;mask++){
 let pairs=0;
 for(let e=0;e<6;e++)for(let g=0;g<6;g++){
  if(!(mask&(1<<e))||(mask&(1<<g))||Math.floor(e/2)===Math.floor(g/2))continue;
  pairs++;let u=[0,0,0],v=[0,0,0];u[Math.floor(e/2)]=e%2?-1:1;v[Math.floor(g/2)]=g%2?-1:1;
  const pp=[u,v,u.map((x,j)=>x+v[j])];
  const rootedges=pp.filter(x=>x.reduce((s,y)=>s+Math.abs(y),0)===1);
  ok(rootedges.length===2);
  ok((mask&(1<<e))&&!(mask&(1<<g)));
 }
 ok(pairs>0);
}
for(const A of [4,8,16])for(let m=1;m<=30;m++)for(let ell=1;ell<=15;ell++){
 const u=A*m;
 const c=Math.exp(-u)*(1+Math.exp(u/2))+Math.exp(-u*ell);
 ok(c<=3*Math.exp(-u/2)+1e-16);
 ok(c<=Math.exp(-(A/2-Math.log(3))*m)+1e-16);
}
console.log(k+' exposed-face and projected corridor checks passed');
