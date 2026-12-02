import assert from 'node:assert/strict';
let k=0;const ok=v=>{assert.ok(v);k++};
for(let d=1;d<=16;d++){
 // Singlet array on identical carriers: a signed antidiagonal, normalized.
 const p=(a,b)=>a+b===d-1?(a%2?-1:1)/Math.sqrt(d):0;
 for(let b=0;b<d;b++)for(let c=0;c<d;c++){
  let v=0;for(let a=0;a<d;a++)v+=p(a,b)*p(a,c);
  ok(Math.abs(v-(b===c?1/d:0))<1e-14);
 }
 for(let b=0;b<d;b++){
  let v=0;for(let a=0;a<d;a++)v+=p(a,b)**2;
  ok(Math.abs(v-1/d)<2e-15);
 }
}
for(let m=1;m<=7;m++)for(let x=0;x<(1<<m);x++)for(let y=0;y<(1<<m);y++){
 let u=0,v=0,good=0;
 for(let j=0;j<m;j++){
  const a=!!(x&(1<<j)),b=!!(y&(1<<j));
  u+=Number(a);v+=Number(b);good+=Number(!a&&!b);
 }
 if(good<m/2)ok(u>=m/4||v>=m/4);
}
console.log(k+' singlet-overlap and occupation-cover checks passed');
