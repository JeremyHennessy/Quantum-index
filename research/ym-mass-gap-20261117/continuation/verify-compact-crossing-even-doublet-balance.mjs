// Exact check of the transverse parameter identity using integer-polynomial jets.
const ok=(x,m)=>{if(!x)throw Error(m)};
const det=(a,b)=>a[0]*b[1]-a[1]*b[0];
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const scale=(c,a)=>a.map(v=>c*v);
let checks=0, adverse=0;
for(let d=-4n;d<=4n;d++)for(let e=-4n;e<=4n;e++){
 if(d===0n&&e===0n)continue;
 const f=[d,e];
 for(let u=-4n;u<=4n;u++)for(let v=-4n;v<=4n;v++){
  const g=[u,v];
  const m=g,k=add(scale(-1n,f),scale(-1n,g));
  ok(det(f,add(m,k))===0n,'common is longitudinal');
  ok(det(f,add(m,scale(-1n,k)))===2n*det(f,m),'balanced doubles the transverse entry');
  for(const [a,b] of [[1n,0n],[0n,1n],[1n,1n],[1n,-1n],[-3n,4n]]){
   ok(det(f,add(scale(a,m),scale(b,k)))===(a-b)*det(f,g),'all-profile identity');
   checks++;
  }
  if(det(f,g)!==0n)adverse++;
 }
}
console.log(JSON.stringify({checks,nonzeroTransverseControls:adverse}));
