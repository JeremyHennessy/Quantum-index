// Exact dyadic algebra and finite ramp debit checks (Node.js).
const verify=()=>{
 const assert=(p,m)=>{if(!p)throw Error(m)};
 let annuli=0, clocks=0, flux=0;
 // In units g=2^-k, mass bound of unsigned shell [2^j g,2^(j+1)g] <= 2^(j+1)g.
 // g times the weighted sum is bounded by 2 (inner) plus a geometric sum <4.
 for(let k=1n;k<=160n;k++){
  const scale=1n<<k;
  let shells=0n;
  for(let j=0n;j<k;j++){
   shells+= (2n*scale)>>j;annuli++;
  }
  assert(2n*scale+shells<6n*scale,"exact dyadic moment");
  // z=2^-2k, g=2^-k, h=2^-3k; multiply all rates by 2^(6k).
  const zden=1n<<(2n*k), gden=1n<<k, hden=1n<<(3n*k), grid=1n<<(6n*k);
  assert(grid/(zden*zden*gden)==grid*gden/(zden*zden*zden),"balance z^2 g and z^3/g");
  assert(zden*zden/gden===hden && grid*gden/(zden*zden*zden)*hden===grid/zden,"displacement, cubic-time exponent");
  clocks++;
 }
 // Piecewise-linear level-buffer crossings: any full hit from outside uses at least one-width ramp,
 // irrespective of backtracking, early exit and simultaneous return.
 for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++){
  const path=[a,b,c,0], ramp=x=>Math.min(3,Math.max(0,6-Math.abs(x)));
  const total=path.slice(1).reduce((s,x,i)=>s+Math.abs(ramp(x)-ramp(path[i])),0);
  if(Math.abs(a)>=6) assert(total>=3,"lost crossing debit");
  flux++;
 }
 return {annuli,clocks,flux};
};
console.log(JSON.stringify(verify()));
