function verify(){
 const require=(p,label)=>{if(!p)throw new Error(label)};
 const next=(range)=>{state=(state*1664525+1013904223)>>>0;return state%range};let state=472921;
 function path(from,to,perm){
  const p=[];for(const a of perm){const n=to[a]-from[a];for(let i=0;i<Math.abs(n);i++)p.push([a,Math.sign(n)]);}return p;
 }
 function check(u,p,R){
  const pos=u.slice();for(const [a,s] of p){pos[a]+=s;require(pos.every(n=>Math.abs(n)<=R),"route leaves original box");}return pos;
 }
 function normalize(p,R,ord){
  const w=p.map(x=>x.slice());let swaps=0;
  for(let j=1;j<w.length;j++)for(let k=j;k>0&&ord.indexOf(w[k-1][0])>ord.indexOf(w[k][0]);k--){
    [w[k],w[k-1]]=[w[k-1],w[k]];swaps++;check([0,0,0,0],w,R);
  }
  return swaps;
 }
 let routes=0,steps=0,calendars=0,seeds=0;
 for(let i=0;i<500;i++){
  const R=1+next(11),o=[0,0,0,0],x=o.map(()=>next(2*R+1)-R),y=o.map(()=>next(2*R+1)-R);
  const chooseOrder=()=>{const xs=[0,1,2,3],o=[];while(xs.length)o.push(xs.splice(next(xs.length),1)[0]);return o;};
  const a=chooseOrder(),b=chooseOrder(),c=chooseOrder();
  const u=path(o,x,a).concat(path(x,y,b)),v=path(o,y,a);
  require(check(o,u,R).join()===y.join()&&check(o,v,R).join()===y.join(),"route endpoints");
  const k=normalize(u,R,c)+normalize(v,R,c);require(k<=80*R*R,"route swap cap");routes++;steps+=k;
 }
 // Scale radii in units of the terminal spacing; compare exactly to
 // four times the claimed uniform physical bound.
 for(let i=0;i<2100;i++){
  const n=1+next(20),J0=4+next(50);
  const L=Array.from({length:n},()=>BigInt(3+2*next(12)));
  const den=L.reduce((a,b)=>a*b,1n);
  let J=J0,physical=0n,a=den;
  for(let j=0;j<n;j++){if(j>0)J+=next(2);physical+=BigInt(J+4)*a;a/=L[j]}
  require(4n*physical<=den*(6n*BigInt(J0+4)+3n),"exact schedule tail");calendars++;
 }
 // Distinct bond seeds, one actually shared site seed. Exact arithmetic
 // verifies the covariance equals that of shared-branch conditional means;
 // if either tag does not enter its map, covariance is strictly zero.
 for(let mask=0;mask<256;mask++){
  const fs=[0,0],gs=[0,0];let f=0,g=0,fg=0;
  for(let t=0;t<2;t++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
    const l=(mask>>(2*t+a))&1,r=(mask>>(4+2*t+b))&1;
    f+=l;g+=r;fg+=l*r;if(b===0)fs[t]+=l;if(a===0)gs[t]+=r;
  }
  require(8*fg-f*g===8*(fs[0]*gs[0]+fs[1]*gs[1])-4*(fs[0]+fs[1])*(gs[0]+gs[1]),"conditional covariance");
  if(fs[0]===fs[1]||gs[0]===gs[1])require(8*fg-f*g===0,"dormant shared tag");seeds++;
 }
 return {paired_route_fixtures:routes,verified_adjacent_swaps:steps,exact_geometric_calendars:calendars,shared_seed_controls:seeds};
}
console.log(JSON.stringify(verify()));
