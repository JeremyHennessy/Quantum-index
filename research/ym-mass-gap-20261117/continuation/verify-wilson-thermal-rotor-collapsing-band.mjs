function main(){

const ok=(x,m)=>{if(!x)throw Error(m)};
let ratios=0, windows=0, gaps=0, norms=0, controls=0;
const samples=[];
for (const N of [2,4,9,20,48,100]){
 for(const scale of [16,36,81,196]){
  const b=N*scale,m=Math.sqrt(b/N),L=1.2,a=L/N;
  const horizon=Math.ceil(b+64),B=Math.ceil(b*1.5+128),R=new Float64Array(B+2);
  for(let k=B;k>=1;k--)R[k]=b/(2*(k+1)+b*R[k+1]);
  let z=1,log=0,all=0,inwin=0,vac=0;
  for(let k=1;k<=horizon;k++){
   const lo=Math.asinh((k+0.5)/b), hi=Math.asinh((k+1)/b);
   const ell=-Math.log(R[k]);
   ok(ell>=lo-5e-11&&ell<=hi+5e-11,"Amos comparison "+[b,k,ell,lo,hi]);ratios++;
   if(k-1>=Math.ceil(m/2)&&k-1<=Math.floor(m)){
    const w=4*ell/a;
    ok(w>=1/(2*L*m)&&w<=8/(L*m),"physical shrinking window");gaps++;
    inwin+=Math.exp(N*log)/4;
   }
   if(k<=Math.floor(m))ok(Math.exp(N*(log-4*ell))>=Math.exp(-4),"partial Gibbs lower norm");
   all+=Math.exp(N*log)/4;vac=k===1?Math.exp(N*log)/4:vac;
   log-=4*ell;z+=Math.exp(N*log);
  }
  ok(z<=3*m,"partition upper");
  ok(z>=Math.exp(-4)*Math.floor(m),"partition lower");norms++;
  ok(inwin/z>=Math.exp(-5)/192,"nonvacuum positive-band mass");windows++;
  if(N===100)samples.push({N,b,m,Z:z,band:inwin/z,all:all/z,vac:vac/z});
  ok(vac/z<=Math.exp(4)/(4*Math.floor(m)),"upper bound for normalized vacuum transition");controls++;
 }
}
return {ratios,windows,gaps,norms,controls,samples};
}
console.log(JSON.stringify(main(),null,2));
