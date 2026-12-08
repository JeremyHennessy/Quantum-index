const ax=[0,1,2,3];
const planes=ax.flatMap(a=>ax.filter(b=>a<b).map(b=>[a,b]));
let checks=0;const ok=b=>{if(!b)throw Error("assertion "+checks);checks++};
// Direct equal-kernel Wick pairing with labelled slots and independent colors.
function four(i,j,k,l){let s=0;
 const v=[i,j,k,l];
 for(const a of ax)for(const b of ax)if(a<b){
  const [c,d]=ax.filter(e=>e!==a&&e!==b);
  if(v[a]===v[b]&&v[c]===v[d])s+=4;
 }
 return s;
}
for(const m of ax){
 const u=planes.flatMap(([a,b],i)=>(a===m||b===m)?[3*i,3*i+1,3*i+2]:[]);
 ok(u.length===9);let check=0;
 for(const i of u)for(const j of u)check+=four(i,i,j,j);
 ok(check===792);
}
for(const a of ax)for(const b of ax)if(a!==b)
for(let k=-4;k<=4;k++)for(let l=-4;l<=4;l++)for(let n=-4;n<=4;n++){
 const c=ax.filter(t=>t!==a&&t!==b);
 const vals={[b]:k,[c[0]]:l,[c[1]]:n};
 for(const s of [-1,1]){
  const far=2*s*vals[b];
  const transverse=c.flatMap(j=>[s*vals[b]+vals[j],s*vals[b]-vals[j]]);
  ok(far+transverse.reduce((x,y)=>x+y,0)===6*s*k);
 }
 const a6=[k,-k,l,-l,n,-n];let d=0;
 for(const i of [0,1,2,3,4,5])for(let j=i+1;j<6;j++)d+=(a6[i]-a6[j])**2;
 ok(d===12*(k*k+l*l+n*n));
}
console.log(checks+" exact assertions");
