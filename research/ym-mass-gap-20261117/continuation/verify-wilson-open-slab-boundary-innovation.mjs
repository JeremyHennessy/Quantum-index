// Run: node verify-wilson-open-slab-boundary-innovation.mjs
const q=2-Math.sqrt(3), target=Math.sqrt(3)-1;
let rectangles=0, comparison=0;
for(const W of [1,2,3,5,8,13,21,34])for(const H of [1,2,3,5,8,13,21,34]){
 const ids=Array.from({length:W*H},(_,i)=>{
   const x=i%W,y=Math.floor(i/W);
   return [x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1];
 });
 let u=ids.map(()=>0);
 for(let t=0;t<125;t++)u=ids.map(j=>j.reduce((a,k)=>a+(k<0?1:u[k]),0)/6);
 const m=2*(W+H);
 const V=2*u.reduce((a,x)=>a+x,0)/m;
 if(!(V>=.2&&V<=1)||Math.abs(V-target)>20*(1/m+q**Math.min(W,H)))throw Error("variance bound");
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const S=q**(x+1)+q**(W-x)+q**(y+1)+q**(H-y);
   if(u[y*W+x]>S+1e-13)throw Error("ghost dominance");
   comparison++;
 }
 rectangles++;
}
console.log(JSON.stringify({rectangles,ghostComparisons:comparison,varianceLimit:target}));
