import assert from 'node:assert/strict';
let checks=0;
const ok=(cond)=>{assert.ok(cond);checks++;};
const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a);};
for(let n=1;n<=9;n++){
  const table=new Map();
  for(let j=0;j<3**n;j++){
    let q=j,k=0,m=0;
    for(let h=0;h<n;h++){const r=q%3;q=(q-r)/3;k+=+(r!==0);m+=+(r===2);}
    table.set(k+':'+m, (table.get(k+':'+m)??0)+1);
  }
  for(let k=0;k<=n;k++)for(let m=0;m<=k;m++)ok(table.get(k+':'+m)===choose(n,k)*choose(k,m));
}
for(let t=1;t<=99;t++){
  const e=t/10000,c=1-e,E=c*(6+3*e),delta=1/64;
  ok(E<6&&9*c>E&&18*c>9.5);ok(delta*Math.log(2*Math.E/delta)<.25);
  for(let k=1;k<=25;k++){
    const m=Math.ceil(e*k);
    ok(c*(6*k+3*m)>=E*k-1e-12&&c*(6*k+3*m)<=E*k+3*c+1e-12);
  }
  for(let B=1;B<=24;B++){
    const z=Math.exp(-B*E), cap=delta*z;
    const h= -cap*Math.log(cap)-(1-cap)*Math.log1p(-cap);
    ok(h+cap*Math.log(2*z)<z/4);
    ok(Math.log1p(z)>z/2);
  }
}
console.log(JSON.stringify({checks}));
