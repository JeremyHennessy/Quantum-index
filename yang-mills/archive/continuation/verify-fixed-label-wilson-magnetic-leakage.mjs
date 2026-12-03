import assert from 'node:assert/strict';
let checks=0;
for(const L of [4,6,8,10]){
  const key=(x,d)=>x.map(k=>(k+L)%L).join(',')+':'+d;
  const delta=(x,d)=>x.map((v,i)=>v+ +(i===d));
  const all=new Set(),chosen=new Set();
  const sign=(x,d)=>x.slice(0,d).reduce((s,n)=>s+n,0)%2;
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
    const X=[x,y,z];
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
      const Xi=delta(X,i),Xj=delta(X,j);
      const edges=[key(X,i),key(X,j),key(Xi,j),key(Xj,i)],mask=edges.slice().sort().join('|');
      assert.ok(!all.has(mask));all.add(mask);
      assert.equal((sign(X,i)+sign(X,j)+sign(Xi,j)+sign(Xj,i))%2,1);
      if(i===0&&j===1&&(x+y)%2===0){
        for(const e of edges){assert.ok(!chosen.has(e));chosen.add(e);checks++;}
      }
      checks+=2;
    }
  }
  assert.equal(all.size,3*L**3);assert.equal(chosen.size,2*L**3);checks+=2;
}
for(let n=0n;n<=100n;n++)for(let j=0n;j<=n;j++){
  const num=(n-j+1n)*(n+j+2n);
  assert.ok(num>=2n*(n+1n));
  if(j===n)assert.equal(num,2n*(n+1n));
  checks++;
}
const masks=[15,240,85,51,195],cosh=x=>(Math.exp(x)+Math.exp(-x))/2;
const parity=(a)=>{let s=0;while(a){s^=1;a&=a-1;}return 1-2*s;};
for(const g of [.02,.2,.9,2.2])for(let k=0;k<13;k++){
  const c=masks.map((_,i)=>Math.sin((i+1)*(k+1)/3));
  let sum=0;
  for(let t=0;t<256;t++){
    sum+=Math.exp(2*g*masks.reduce((s,m,i)=>s+c[i]*parity(t&m),0))/256;
  }
  assert.ok(sum>=cosh(2*g*c[0])*cosh(2*g*c[1])*(1-2e-12));
  for(const x of c)assert.ok(Math.log(cosh(2*g*x))>=x*x*Math.log(cosh(2*g))-2e-12);
  checks+=6;
}
console.log(checks+' finite edge-mask, harmonic and conditional-sign checks passed');
