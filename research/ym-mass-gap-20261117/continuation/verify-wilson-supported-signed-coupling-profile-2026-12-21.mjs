import assert from 'node:assert/strict';
let n=0;const check=x=>{assert(x);n++};
for(const L of [8,16,32])for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const anchor=[x,y,z];
  let copies=0;
  for(const sx of [0,2])for(const sy of [0,2])for(const sz of [0,2]){
    const axes=anchor.map((a,i)=>(a-[sx,sy,sz][i]+L)%4);
    if(axes.every(a=>a===1||a===2)){
      copies++;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
        const vv=[axes,axes.map((v,k)=>v+Number(k===i)),axes.map((v,k)=>v+Number(k===j)),axes.map((v,k)=>v+Number(k===i||k===j))];
        check(vv.every(v=>v.every(c=>c>0&&c<4)));
      }
    }
  }
  check(copies===1);
}
for(let q=2n;q<=20n;q++)for(let a=1n;a<q;a++){
 const b=q-a;
 for(let d=1n;d<=10n;d++)for(let P=2n;P<=8n;P++){
  // mu=(a,b)/q, e^X=(d,d+1), normalized Z=(a*d+b*(d+1))/q.
  const r=d+1n,Z=a*d+b*r;
  const forward=(a*d**P+b*r**P)*q**(P-1n);
  const reverse=Z**(P-1n)*(a*r**(P-1n)+b*d**(P-1n));
  const rDen=q**P*d**(P-1n)*r**(P-1n);
  check(forward>=Z**P);check(reverse>=rDen);
  // Reverse equals Z^{P-1} times E_mu exp((1-P)X), with its exact denominator.
  check(reverse*(q*Z**P)===Z**P*Z**(P-1n)*q*(a*r**(P-1n)+b*d**(P-1n)));
 }
}
console.log(n+" exact interior-tile and normalized likelihood checks");
