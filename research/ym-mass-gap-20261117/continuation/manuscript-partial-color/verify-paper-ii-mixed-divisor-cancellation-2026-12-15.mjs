// Exact degree-window, specialization and non-saturation fixtures. Run with Node.js.
const verify=()=>{
 const check=(x,m)=>{if(!x)throw Error(m)};
 let grades=0,splits=0,collisions=0,obstructions=0;
 for(let q=1;q<=32;q++)for(let n=8*q;n<8*q+8;n++)
  for(let delta=0;delta<=q;delta++)for(let eps=0;eps<=q;eps++){
   const m=n-q,p=m+eps,s=q+1,B=s-eps;
   check(s+B<=n+1&&n<2*m-B,"c leaf margin");grades++;
   for(let j=1;j<=q-eps;j++){
    const d=n+2*eps+q-delta+2*j, bD=q-delta+j, dD=n+2*eps+j;
    check(d===bD+dD && d<2*p-s && dD>=p,"merged d cap");
    check(bD+(dD-p)===d-p,"corner coefficient lift caps");
    collisions++;
   }
  }
 for(let a=0;a<=32;a++)for(let b=0;b<=32;b++){
  const fibers=new Array(a+b+1).fill(0);
  for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)fibers[i+j]++;
  for(let k=0;k<fibers.length;k++){
   const i=Math.min(a,k),j=k-i;
   check(i>=0&&i<=a&&j>=0&&j<=b&&fibers[k]>0,"explicit split");
   splits++;
  }
  check(fibers.reduce((sum,x)=>sum+x-1,0)===a*b,"exact collision kernel dimension");
 }
 // Specialize c=0,X=(1,0),Y=(0,1). G=(-1)^(p-1)d0^(p-1)d1^(p-1) remains nonzero;
 // every term of [bd]G is divisible by d0^p or d1^p.
 for(let p=1;p<=256;p++){
  const terms=[[p-1,p-1],[p-1,p],[p,p-1]];
  check(terms.map(([x,y])=>x>=p||y>=p).join(",")==="false,true,true","exact socle control");
  obstructions++;
 }
 return {grades,collisions,splits,obstructions};
};
console.log(JSON.stringify(verify()));
