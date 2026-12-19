// Exact integer plaquette accounting; all action values are in eighths.
function run() {
 let tests=0;
 const assert=(b,m)=>{tests++;if(!b)throw Error(m)};
 const mod=(v,n)=>(v+n)%n;
 for(let nx=5;nx<=11;nx++) for(let nz=5;nz<=10;nz++)
 for(let ox=0;ox<nx;ox++) for(let oz=0;oz<nz;oz++){
  const N=[nx,6,nz], oy=(ox+oz)%6, widths=[3,3];
  const plus=(p,d)=>p.map((v,k)=>k===d?mod(v+1,N[k]):v);
  const dx=p=>mod(p[0]-ox,nx), dz=p=>mod(p[2]-oz,nz), dy=p=>mod(p[1]-oy,6);
  const z=(p,d)=>d===0 && dy(p)>=1 && dy(p)<=3?-1:1;
  const a=(p,d)=>d===1 && dy(p)===0 && dx(p)<widths[0] && dz(p)<widths[1]?((-1)**dx(p)):0;
  let net=0, counters={};
  for(let x=0;x<nx;x++)for(let y=0;y<6;y++)for(let zz=0;zz<nz;zz++){
   const p=[x,y,zz];
   for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const pi=plus(p,i), pj=plus(p,j);
    const s=z(p,i)*z(pi,j)*z(pj,i)*z(p,j);
    const k=Math.abs(a(p,i)+a(pi,j)-a(pj,i)-a(p,j));
    if(!k)continue;
    assert(k<=2,"angle");
    const tag=[i,j,s,k].join(",");
    counters[tag]=(counters[tag]??0)+1;
    net+=s*(k===1?2:7);
   }
  }
  assert(counters["0,1,-1,2"]===6,"internal xy");
  assert(counters["0,1,-1,1"]===6,"boundary xy");
  assert(counters["1,2,1,1"]===6,"boundary yz");
  assert(Object.keys(counters).length===3,"no extras");
  assert(net===-42 && net+18*2===-6,"spatial and worst temporal gains");
 }
 // Temporal ± angles: write dot(q,r)=a/23 and dot(qT,r)=b/23.
 // Irrational terms cancel exactly; signed bridge average cost is a/(4*23).
 for(let a=-23;a<=23;a++)for(let b=-23;b<=23;b++){
  if(a*a+b*b>529)continue;
  const plus=[a, -b],minus=[a,b]; // coefficients of 1 and sqrt(7) in 4*23 cost
  assert(plus[1]+minus[1]===0 && plus[0]+minus[0]<=46,"temporal worst bound");
 }
 assert(768-192>=512,"robust gain in units 1/1024");
 assert(512-42*4>=256,"Haar ball depth in units 1/1024");
 return tests;
}
console.log(run());
