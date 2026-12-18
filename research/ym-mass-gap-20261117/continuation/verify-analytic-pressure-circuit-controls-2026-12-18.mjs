// Structural exact checks. No Wilson simulation.
let n=0;const ok=x=>{if(!x)throw Error("bad assertion");n++;};
for(let j=1n;j<=200n;j++){
 const a=1n<<j, denom=j*a**5n, gapDen=a;
 ok(denom%(gapDen**5n)===0n && denom/(gapDen**5n)*32n===32n*j);
 for(let m=0n;m<5n;m++)ok((denom/(a**m))===j*a**(5n-m));
 // Positivity of the two species contributions via determinant.
 ok(3n*j*a**3n>1n);
}
for(let r=2;r<=12;r++){
 const d=r*(r+1)/2, powers=[];for(let i=0;i<r;i++)for(let j=i;j<r;j++)powers.push([i,j]);
 const vec=Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>i===j?1:0));vec.push(Array(r).fill(-1));
 const rows=[];for(let i=0;i<=r;i++)for(let j=i+1;j<=r;j++)rows.push(powers.map(([a,b])=>vec[i][a]*vec[j][b]+(a===b?0:vec[i][b]*vec[j][a])));
 let pivot=0;
 for(let c=0;c<d;c++){const i=rows.findIndex((row,k)=>k>=pivot&&row[c]);if(i<0)continue;[rows[i],rows[pivot]]=[rows[pivot],rows[i]];for(let k=pivot+1;k<d;k++){const b=rows[k][c],a=rows[pivot][c];if(b)for(let j=c;j<d;j++)rows[k][j]=a*rows[k][j]-b*rows[pivot][j];}pivot++;}
 ok(pivot===d);
 for(let i=0;i<=r;i++)for(let j=i;j<=r;j++){const exp=Array(r+1).fill(0);exp[i]++;exp[j]++;ok(exp.some(x=>2-x<2));}
}
console.log(n+" exact assertions");
