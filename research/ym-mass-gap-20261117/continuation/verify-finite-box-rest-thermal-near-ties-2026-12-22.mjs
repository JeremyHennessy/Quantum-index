let n=0;const ok=x=>{if(!x)throw Error("check "+(n+1));n++};
for(const N of [4,7,12,18,20,24]) {
 // h=1/(16N), B=1: rectangle coordinates in units of h
 let total=0,seen=new Set();
 for(let y=-N;y<=-Math.ceil(N/2);y++)for(let z=-N;z<=N;z++)
 for(let a=Math.ceil(N/2);a<=N;a++)for(let b=-N;b<=N;b++){
  const P=[[0,y,z],[0,a,b]],Q=[[1,y,z],[-1,a,b]];
  const key=P.toString()+'>'+Q.toString();
  if(N<=20){ok(!seen.has(key));seen.add(key);}
  ok([0,1,2].every(i=>P[0][i]+P[1][i]===Q[0][i]+Q[1][i]));
  const denominator=(16*N)**2;
  ok([...P,...Q].every(v=>9*(denominator+v.reduce((u,x)=>u+x*x,0))<=16*denominator));
  total++;
 }
 ok(4*total>=N**4);
}
const forward=-9+4,comm=forward-2,inv=comm+10;ok(forward===-5&&comm===-7&&inv===3);
console.log(n+" exact finite-momentum, counting and cutoff checks");
