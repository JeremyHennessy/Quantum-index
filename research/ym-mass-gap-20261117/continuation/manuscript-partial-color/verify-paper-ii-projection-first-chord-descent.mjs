// Read-only Paper II arithmetic: run by Node with this and the pinned earlier verifier.
import {readFileSync} from "node:fs";
if (process.argv.includes("--physical")) {
 const earlier=readFileSync(new URL("./verify-unequal-leaf-chord-merged-pole-referee.mjs",import.meta.url),"utf8");
 const cut=earlier.indexOf("const fixtures=[");if (cut<0)throw Error("missing exact predecessor's driver");
 const pre=earlier.slice(0,cut).replace("for(const edge of [...S,L,C])","for(const edge of [...S,L])").replace("return [ranks[7],ranks[8],ranks[9]];","return [ranks[7],ranks[8]];");
 new Function("console",pre+"\nconst fixtures=[\n {tag:\"double-c equality, minimal residual\",deg:[14,14,14,14,6,14],x:[1,1,10,1],y:[1,1,10,1],chord:14,center:14},\n {tag:\"double-c equality, nontrivial residual\",deg:[14,14,14,14,8,14],x:[1,1,9,1],y:[1,1,9,1],chord:13,center:14},\n {tag:\"double-c strict failure, nontrivial residual\",deg:[16,16,16,16,8,16],x:[1,1,11,1],y:[1,1,11,1],chord:15,center:16}\n];\nconst reports=[];\nfor(let i=0;i<fixtures.length;i++){\n const t=fixtures[i],g=gate(t);\n A(g&&g.h<=g.fresh&&g.strips[0]<=0&&g.strips[1]>0&&!g.centerOk,\"true outside strip and qualified pole\");\n const exp=theoretical(t), bound=exp.upper.slice(0,2);\n const r=numeric(t,bound[1]+13,162331+i),ref=numeric(t,bound[1]+13,163743+i);\n A(r.every((x,j)=>x===bound[j]&&x===ref[j]),\"separate original full coordinates and two seeds\");\n const item={tag:t.tag,deg:t.deg,oldStrips:g.strips,polar:[g.h,g.fresh],ambient:dim(t.deg),lower:r,second:ref,upper:bound,overlap:exp.overlap,chord:exp.chord,centralGate:g.centerOk};\n reports.push(item);\n console.log(JSON.stringify(item));\n}\n")(console);
}

const Assert=(c,m)=>{if(!c)throw Error(m);};
const P=65521, mod=x=>((x%P)+P)%P;
const choose=[];
for(let n=0;n<=45;n++){choose[n]=Array(n+1).fill(1);for(let k=1;k<n;k++)choose[n][k]=mod(choose[n-1][k-1]+choose[n-1][k]);}
const cb=(n,k)=>k<0||k>n||n<0?0:choose[n][k];
function pow(x,n){let y=1;while(n){if(n&1)y=mod(y*x);x=mod(x*x);n>>=1;}return y;}
const inv=x=>{Assert(x!==0,"singular pivot");return pow(x,P-2);};
function invert(A){
 const n=A.length,M=A.map((a,i)=>[...a,...A.map((b,j)=>+(i===j))]);
 for(let i=0;i<n;i++){
  const j=M.findIndex((r,k)=>k>=i&&r[i]);Assert(j>=i,"block lacks pivot");
  [M[i],M[j]]=[M[j],M[i]];const u=inv(M[i][i]);
  for(let k=0;k<2*n;k++)M[i][k]=mod(M[i][k]*u);
  for(let k=0;k<n;k++)if(k!==i){const w=M[k][i];for(let l=0;l<2*n;l++)M[k][l]=mod(M[k][l]-w*M[i][l]);}
 }
 return M.map(x=>x.slice(n));
}
let blocks=0, identity=0, coeffs=0, middle=0, lowerOrderRows=0;
for(let D=3;D<=42;D++)for(let s=1;s<=Math.min(D,12);s++)for(let t=1;t<=Math.min(D-s,7);t++){
 const S=s+t, rows=Array.from({length:t},(_,j)=>s+j);
 const matrix=rows.map(r=>rows.map((_,j)=>cb(D-j,r-j)));const iv=invert(matrix);blocks++;
 const coeff=(r,j)=>mod(iv.reduce((a,row,k)=>a+cb(D-k,r-k)*row[j],0));
 for(let j=0;j<t;j++)for(let k=0;k<t;k++){
  Assert(coeff(rows[k],j)===+(j===k),"confluent pivot");identity++;
 }
 const b=rows.map((_,j)=>coeff(S,j));let Sfac=1;for(let u=1;u<=S;u++)Sfac=mod(Sfac*u);
 const norm=inv(Sfac);
 for(let i=0;i<=D;i++){
  const got=mod(cb(i,S)-rows.reduce((v,r,j)=>v+cb(i,r)*b[j],0));let want=norm;
  for(let j=0;j<s;j++)want=mod(want*(i-j));
  for(let j=D-t+1;j<=D;j++)want=mod(want*(i-j));
  Assert(got===want,"root product differs from actual eliminated coefficient");coeffs++;
  if(i>=s&&i<=D-t){Assert(got!==0,"middle has spurious zero");middle++;}
  else Assert(got===0,"actual family monomial nonzero");
  for(let k=0;k<t;k++){
   const removed=rows.reduce((v,r,j)=>v+cb(i,r)*coeff(rows[k],j),0);
   Assert(mod(cb(i,rows[k])-removed)===0,"residual below first transverse degree");lowerOrderRows++;
  }
 }
}
let family=0,fusedTotal=0,doubleCorner=0;
for(let D=14;D<=120;D+=2) {
 const A=D-5,k=2,h=(D-6)/2,T=D+h;
 Assert(h<=A+1&&2*(D-6)>=T-k,"pole gate or old failed separation");
 let corner=0;
 for(let i=0;i<=A-1;i++)for(let j=0;j<=A-1;j++)if(T-i-j>=0&&T-i-j<=k)corner++;
 Assert(corner>0,"both c strips are never simultaneously attainable");
 doubleCorner+=corner;
 const counts=[];
 for(let r=(D-8)/2;r<=(D-4)/2;r++){
  let sum=0;
  for(let u=0;u<=D;u++)for(let v=0;v<=D;v++)if(Math.abs(u-v)<=r&&r<=u+v)sum++;
  counts.push(sum);
 }
 const rank=2*counts.reduce((a,z)=>a+z,0)+6*9-6*3;
 Assert(rank===(15*D*D-6*D-216)/4,"family rank formula");
 Assert((rank+12)===(15*D*D-6*D-168)/4,"family chord formula");
 // Enumerate the actual coupling to the remaining two matched pairs.
 let c0=0,c1=0,p0=0,p1=0;
 for(let k=0;k<=1;k++)for(let v=(D-8)/2;v<=(D+8)/2;v++)for(let u=0;u<=D;u++)if(Math.abs(u-v)<=k&&k<=u+v){if(k===0)c0++;else c1++;}
 for(let k=0;k<=1;k++)for(let v=(D-8)/2;v<=(D-4)/2;v++)for(let u=0;u<=D;u++)if(Math.abs(u-v)<=k&&k<=u+v){if(k===0)p0++;else p1++;}
 Assert(c0===9&&c1===27&&p0===3&&p1===9,"single/chord and double/chord count");fusedTotal+=c0+c1+p0+p1;
 family++;
}
console.log(JSON.stringify({blocks,identity,coeffs,middle,lowerOrderRows,family,fusedTotal,doubleCorner}));
