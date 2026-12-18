let checks=0;
const ok=b=>{if(!b)throw Error('check '+checks);checks++;};
// Saturating two-state comparison with rational parameters. Store c^2 numerator
// over bPlus+bMinus to avoid square roots, and compute each 2x2 determinant.
for(let e=1n;e<=12n;e++)for(let bp=1n;bp<=8n;bp++)for(let bm=1n;bm<=8n;bm++){
 const den=bp+bm, c2=bp*bm*(2n*e+den);
 const d=(bm-bp)*(e+den);
 ok(bp*(den*(e+bp)+d)===c2);
 ok(bm*(den*(e+bm)-d)===c2);
 ok((den*(e+bp)+d)>0n&&(den*(e+bm)-d)>0n);
}
const p=1009, mod=x=>(x%p+p)%p;
function mons(d,m){return m===1?[[d]]:Array.from({length:d+1},(_,j)=>mons(d-j,m-1).map(x=>[j,...x])).flat();}
function rank(rows){
 const R=[];let k=0;
 for(const row of rows)for(let j=0;j<row.length;j++){
  const v=mod(row[j]);if(!v)continue;
  if(!R[j]){let inv=1;while(mod(v*inv)!==1)inv++;for(let i=j;i<row.length;i++)row[i]=mod(inv*row[i]);R[j]=row;k++;break;}
  for(let i=j;i<row.length;i++)row[i]=mod(row[i]-v*R[j][i]);
 }
 return k;
}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const mons3=mons(3,7), idx=new Map(mons3.map((e,i)=>[e.join(),i])), M=[];
for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){
 const cols=[a,b,c], row=new Int32Array(mons3.length);
 for(const per of perms){
  const e=Array(7).fill(0);let sign=1;
  for(let j=0;j<3;j++){e[j+cols[per[j]]]++;for(let i=0;i<j;i++)if(per[i]>per[j])sign=-sign;}
  row[idx.get(e.join())]+=sign;
 }
 M.push(row);
}
ok(rank(M)===10);
// Coefficients of x_i * (sum_j z_j t^j)^2 give independent equations for the dual cubic.
const rows=[];
for(let i=0;i<7;i++)for(let w=0;w<13;w++){
 const row=new Int32Array(mons3.length);
 for(let j=0;j<7;j++){
 const k=w-j;if(k<0||k>6)continue;
 const e=Array(7).fill(0);e[i]++;e[j]++;e[k]++;
 row[idx.get(e.join())]++;
 }
 rows.push(row);
}
ok(mons3.length-rank(rows)===10);
console.log('PASS '+checks+' rational positivity and exact modular cubic-rank checks');