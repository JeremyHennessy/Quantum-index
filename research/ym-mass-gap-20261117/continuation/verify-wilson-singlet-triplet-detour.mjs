// Conditional norm-loss tests and conflict checks for one explicit detour geometry.
// Numeric 2D singular values are consistency tests, not interval certification.
let contraction=0, geom=0;
for(let i=1;i<=24;i++)for(let j=1;j<=24;j++)for(let k=0;k<=50;k++){
 const a=i/25,b=j/25,z=Math.PI*k/50,x=Math.cos(z),d=Math.sin(z),max=Math.max(a,b);
 const K=[x,-d*b,d*a,x*a*b];
 const tr=K.reduce((s,v)=>s+v*v,0),det=K[0]*K[3]-K[1]*K[2];
 const squared=(tr+Math.sqrt(Math.max(0,tr*tr-4*det*det)))/2;
 if(squared>1-(1-max*max)*d*d/16+1e-12)throw Error("loss");
 contraction++;
}
const key=(d,v)=>[d,...v].join(",");
const ps=(dir,v)=>{
 const out=[];
 for(let j=0;j<4;j++)if(j!==dir)for(const t of [-1,0]){
  const u=v.slice();u[j]+=t;out.push(key(4*Math.min(j,dir)+Math.max(j,dir),u));
 }
 return out;
};
for(let m=1;m<=72;m++){
 const hits=[],hinges=[],gap=[];
 for(let i=0;i<2*m;i++)hits.push(ps(0,[4*i,0,0,0]));
 for(let i=0;i<m;i++){
  const x=8*i+1,y=x+3;
  hinges.push(ps(1,[x,0,0,0]));
  gap.push([key(1,[x,0,0,0]),key(1,[y,0,0,0]),...Array.from({length:3},(_,j)=>key(0,[x+j,1,0,0]))]);
 }
 for(const set of [hits,hinges])if(new Set(set.flat()).size!==set.length*6)throw Error("plaquette conflict");
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(gap[j].includes(key(1,[8*i+1,0,0,0]))!==(i===j))throw Error("not private");
 geom++;
}
console.log(JSON.stringify({contraction,geom}));
