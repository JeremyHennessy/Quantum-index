import assert from 'node:assert/strict';
const tri=[[0,1,2],[1,2,3],[2,3,4]].map(a=>new Set(a));
let cases=0,monomials=0;
for(let n=1;n<=13;n++){
 const stat=Array(Math.ceil(n/2)).fill(0);let count=0;
 const walk=(j,stack,edges)=>{
   if(stack.length>(6-j)*n)return;
   if(j===6){
     count++;
     const pairs=Array(6).fill(0);
     const heights=tri.map(c=>edges.filter(([x,y])=>c.has(x)!==c.has(y)).length);
     for(const [x,y] of edges)if(y===x+1)pairs[x]++;else if(x===0&&y===5)pairs[5]++;
     for(let k=0;2*k<n;k++){
       const nP=pairs.filter(m=>m>=n-Math.floor(k/2)).length;
       const nT=heights.filter(h=>h<=k).length;
       assert.ok(nT<=1 && (!nT || !nP));
       if(nP||nT)stat[k]++;
     }
     return;
   }
   for(let c=0;c<=Math.min(n,stack.length);c++)
     walk(j+1,stack.slice(0,stack.length-c).concat(Array(n-c).fill(j)),edges.concat(stack.slice(stack.length-c).map(x=>[x,j])));
 };
 walk(0,[],[]);
 assert.equal(count,((n+1)**3+n+1)/2);monomials+=count;
 for(let k=0;2*k<n;k++){
   const q=Math.floor(k/2),p=n%2;
   const R2=(q+1)**2*(n+1)-q*(q+1)*(q+2)/2;
   const R3=Array.from({length:Math.floor((k-p)/2)+1},(_,j)=>(2*j+p+1)**2).reduce((x,y)=>x+y,0);
   const J2=(q+1)**2+q*(q+1)*(2*q+1)/3,J3=(q+1)**3-q*(q+1)*(q+2)/2;
   assert.equal(stat[k],6*R2-9*J2+2*J3+3*R3);cases++;
 }
}
const P=1009, inv=x=>{let y=1;for(let p=0;p<P-2;p++)y=y*x%P;return y;};
const rank=rows=>{
 let r=0;
 for(let c=0;c<rows[0].length&&r<rows.length;c++){
 const i=rows.findIndex((v,j)=>j>=r&&v[c]!==0);if(i<0)continue;
 [rows[r],rows[i]]=[rows[i],rows[r]];
 const u=inv(rows[r][c]);for(let j=c;j<rows[r].length;j++)rows[r][j]=u*rows[r][j]%P;
 for(let k=r+1;k<rows.length;k++){const a=rows[k][c];if(a)for(let j=c;j<rows[k].length;j++)rows[k][j]=(rows[k][j]-a*rows[r][j]%P+P)%P;}
 r++;
 }return r;
};
let jets=0;
for(let q=0;q<=8;q++)for(let n=3*q+2;n<=3*q+6;n++){
 const a=n-q,b=[1];for(let j=1;j<=a;j++)b.push(b.at(-1)*(a-j+1)%P*inv(j)%P);
 const rows=[];
 for(let k=0;k<=q;k++){
 rows.push(Array.from({length:n+1},(_,j)=>+(j===k)));
 rows.push(Array.from({length:n+1},(_,j)=>+(j===a+k)));
 rows.push(Array.from({length:n+1},(_,j)=>b[j-k]??0));
 }
 assert.equal(rank(rows),3*(q+1));jets++;
}
console.log(cases,monomials,jets);
