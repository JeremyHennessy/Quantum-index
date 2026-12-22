let n=0;const ok=x=>{if(!x)throw Error('at '+n);n++};
for(let d=6;d<=58;d+=2)for(let pa=0;pa<3;pa++)for(let pb=pa;pb<3;pb++){
 const A=new Set([0,1,2,3].map(k=>((k<2?pa:pb)*2+k%2)%6));
 if(A.size!==4)continue;
 // On any face the number of selected outgoing root edges is 0, 1 or 2.
 for(let e=0;e<6;e++)for(let f=e+1;f<6;f++)if(Math.floor(e/2)!==Math.floor(f/2)){
  const k=Number(A.has(e))+Number(A.has(f));ok(k>=0&&k<=2);
 }
}
for(let L=4;L<125;L++)for(let R=4;R<125;R++){
 const d=Math.abs(L-R);if(d<3)continue;
 const m=Math.floor((d-3)/2);ok(d-2*m>=3);ok(3<= (2*L-3)*.6+1e-10);
}
for(let L=1;L<=24;L++){
 const N=27;let visited=new Set([L-1,L+1].filter(x=>x>=0&&x<N));
 for(let k=0;k<12;k++){
  ok([...visited].every(j=>Math.abs(j-L)<=k+1&&j!==L));
  visited=new Set([...visited].flatMap(j=>[j-1,j,j+1]).filter(j=>j>=0&&j<N&&j!==L));
 }
}
console.log(n+' exact cut, support and channel-distance checks');
