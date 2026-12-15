// Exact ordinary signed coefficient matrices for the two-axis central link.
// Run: node verify-paper-ii-link-referee-2026-12-15.mjs
const C=(n,k)=>{if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
const rank=(A)=>{if(!A.length)return 0;let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let i=A.findIndex((v,k)=>k>=r&&v[j]!==0n);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];for(let k=r+1;k<A.length;k++){let y=A[k][j];if(!y)continue;let x=A[r][j];for(let l=j;l<A[k].length;l++)A[k][l]=x*A[k][l]-y*A[r][l]}r++}return r};
const signed=(m,k)=> C(m,k)*(k%2?-1n:1n);
let rectangle=0, sharp=0, link=0;
for(let h=1;h<=6;h++)for(let m=0;m<=10;m++)for(let a=0;a<h+m;a++)for(let b=a;b<h+m;b++){
 const R=rank(Array.from({length:b-a+1},(_,i)=>Array.from({length:h},(_,j)=>signed(m,a+i-j))));
 if(R!==Math.min(h,b-a+1))throw Error('rectangular');rectangle++
}
for(let q=1;q<=12;q++)for(let n=3*q;n<=3*q+3;n++)for(let B=1;B<=q+1;B++){
 let m=n-q,s=q+1, all=true;
 for(let U=0;U<=2*q;U++){
 const l=Math.max(0,U-q),u=Math.min(q,U),W=m+U;
 const a=Math.max(B,W-(n-s)),b=Math.min(n-s,W-B);
 const R=rank(Array.from({length:Math.max(0,b-a+1)},(_,i)=>Array.from({length:u-l+1},(_,j)=>signed(m,a+i-l-j))));
 if(R!==u-l+1)all=false;
 if(U===q&&R!==Math.min(q+1,n-2*s+1))throw Error('midpoint');
 }
 if(all!==(n>=3*q+2))throw Error('sharp');sharp++
}
// The ten partner patterns plus XY, independently enumerated. Check
// chord partners on the spoke links have exactly one possible third edge.
const E=['Xa','Xb','Xc','Xd','Ya','Yb','Yc','Yd','ab','ac','XY'];
const dis=(x,y)=>[...x].every(c=>!y.includes(c));
let D2=0,D3=0;
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(dis(E[i],E[j])){
 D2++;let count=0;for(let k=0;k<E.length;k++)if(dis(E[i],E[k])&&dis(E[j],E[k])){count++;if(k>j)D3++}
 if(count>1)throw Error('nonunique completion');
 if(i<8&&j>=8&&j<10&&count!==1)throw Error('bad chord link');link++
}
if(D2!==22||D3!==4)throw Error('inventory');
console.log(JSON.stringify({rectangle,sharp,link,D2,D3}));
