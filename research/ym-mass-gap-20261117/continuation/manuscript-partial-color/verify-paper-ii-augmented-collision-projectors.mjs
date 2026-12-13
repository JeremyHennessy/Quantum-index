// Standalone formal-DVR replay; --physical uses the directory's earlier original-tableau driver.
const P=65521;
const M=x=>((x%P)+P)%P;
const A=(ok,msg)=>{if(!ok)throw Error(msg)};
const ints=n=>Array.from({length:n},(_,i)=>i);
const bin=[[]];
for(let n=0;n<45;n++){
 bin[n]=ints(n+1).map(k=>k===0||k===n?1:M(bin[n-1][k-1]+bin[n-1][k]));
}
const C=(n,k)=>k<0||k>n||n<0?0:bin[n][k];
const pow=(a,b)=>{let c=1;for(;b;b>>=1,a=M(a*a))if(b&1)c=M(c*a);return c};
const iv=x=>{A(x!==0,"non-unit");return pow(x,P-2)};
function inverse(B){
 const n=B.length,B2=B.map((r,i)=>[...r,...ints(n).map(j=>+(j===i))]);
 for(let i=0;i<n;i++){
  const j=B2.findIndex((r,k)=>k>=i&&r[i]!==0);if(j<0)return null;
  [B2[i],B2[j]]=[B2[j],B2[i]];
  const a=iv(B2[i][i]);B2[i]=B2[i].map(x=>M(a*x));
  for(let k=0;k<n;k++)if(k!==i){
   const a=B2[k][i];if(a)B2[k]=B2[k].map((x,j)=>M(x-a*B2[i][j]));
  }
 }
 return B2.map(r=>r.slice(n));
}
const mv=(B,v)=>B.map(r=>M(r.reduce((acc,x,i)=>acc+x*v[i],0)));
function formal(D,s,t,a,b,u){
 const S=s+t,H=S+u;
 const base=ints(t).map(r=>ints(t).map(j=>C(D-j,s+r-j)));
 const I=inverse(base);A(I,"normalized confluent pivots");
 const tail=(r,i)=>M(ints(t).reduce((v,j)=>v+C(D-j,r-j)*I[j][i-s],0));
 const size=D+1, e=size-s-t-a-b;
 // Formal columns at delta^0, with two fixed external jets at 2 and 5.
 const expanded=ints(size).map(r=>[
  ...ints(H).map(i=>+(r===i)),
  ...ints(a).map(j=>M(C(D-j,r-j)*pow(2,Math.max(0,r-j)))),
  ...ints(b).map(j=>M(C(D-j,r-j)*pow(5,Math.max(0,r-j)))),
  ...ints(e-u).map(j=>+(r===H+j)) // not needed in this replay: use u=e below
 ]);
 const J=inverse(expanded);A(J,"expected osculating determinant unit at maximal augmentation");
 const ext=v=>v.slice(H,H+a+b);
 let tested=0,coef=0,witness=0;
 // More than the needed degrees for the local valuation, solving the true formal system.
 for(let r=0;r<size;r++){
  const E=[];
  for(let n=0;n<=H;n++){
   const rhs=ints(size).map(i=>+(n===0&&i===r));
   for(let i=s;i<S;i++)for(let j=S;j<size;j++){
    const d=j-i;if(d<=n)rhs[j]=M(rhs[j]-tail(j,i)*E[n-d][i]);
   }
   const value=mv(J,rhs);
   if(n<Math.max(0,H-r)){A(ext(value).every(x=>x===0),"projected valuation");tested++}
   if(r>=S&&r<H){A(ext(value).every(x=>x===0),"added pure jet not killed");coef++}
   if(n===0&&r===H){A(ext(value).some(Boolean),"overflow jet should be seen");witness++}
   E.push(value);
  }
 }
 // Verify exact equality with the original moving jets at three nonsingular deltas.
 let rebuild=0;
 for(const d of [1,3,7])for(let j=0;j<t;j++)for(let r=0;r<size;r++){
  const orig=M(C(D-j,r-j)*pow(d,Math.max(0,r-j)));
  if(r<s)continue;
  let rec=0;
  for(let i=s;i<S;i++){
   const g=r<S?+(r===i):M(tail(r,i)*pow(d,r-i));
   const factor=M(C(D-j,i-j)*pow(d,Math.max(0,i-j)));
   rec=M(rec+factor*g);
  }
  A(rec===orig,"saturated columns do not recover original moving jets");rebuild++;
 }
 return {tested,coef,witness,rebuild};
}
let packets=0,tests=0,zero=0,maximum=0,rebuilds=0;
for(let D=4;D<=15;D++)for(let s=1;s<=3;s++)for(let t=1;t<=3;t++)
 for(let a=1;a<=2;a++)for(let b=1;b<=2;b++){
  const e=D+1-s-t-a-b;if(e<0)continue;
  const v=formal(D,s,t,a,b,e);
  packets++;tests+=v.tested;zero+=v.coef;maximum+=v.witness;rebuilds+=v.rebuild;
 }
let shifted=0;
for(let j=1;j<=100;j++){
 const X=23*j-1,Y=33*j-1,dc=22*j-1,dd=31*j-1,
       sx=[7*j,11*j,2*j,j],sy=[8*j,j,12*j,3*j],m=26*j,
       da=26*j,db=33*j,px=0,py=7*j;
 const ex=X+1-sx.reduce((a,b)=>a+b,0),ey=Y+1-sy.reduce((a,b)=>a+b,0);
 const h=(X+Y+px+py-dc-dd)/2,H=Math.min(X+1-sx[0]-sx[1],Y+1-sy[0]-sy[1]);
 const d=[da,db,dc,dd];
 A(d.every((v,i)=>v>=Math.max(X+1-sx[i],Y+1-sy[i])),"actual primitive brackets");
 A(d.every((v,i)=>ex>v-(Y+1-sy[i])),"first side of leaf test");
 A(m>0&&ey>=0&&ex>=0&&h===H&&H===5*j&&sx[2]+sx[3]===3*j,"saturated unequal family");
 A(X-sx[1]-sx[2]-sx[3]>=px+sx[0]&&Y-sy[1]-sy[2]-sy[3]>=px+sx[0]+sy[0],"first ordered pair");
 A(Y-sy[2]-sy[3]>=py+sy[1]&&X-sx[2]-sx[3]>=py+sy[1]+sx[1],"second reversed pair");shifted++;
}
console.log(JSON.stringify({formalPackets:packets,forcedVanishing:tests,killedExactCoefficients:zero,sharpNextJet:maximum,originalMovingCoefficients:rebuilds,shiftedGrades:shifted}));

if(typeof process!=="undefined"&&process.argv.includes("--physical")){
 const [fs,path]=await Promise.all([import("node:fs"),import("node:path")]);
 const source=fs.readFileSync(path.join(path.dirname(process.argv[1]),"verify-unequal-leaf-chord-merged-pole-referee.mjs"),"utf8");
 const end=source.indexOf("const fixtures=[");A(end>0,"missing pinned preceding physical evaluator");
 new Function("console",source.slice(0,end)+"\nconst fixtures=[\n {tag:\"previously outside-pole grade\",deg:[7,9,9,10,8,7],x:[1,1,1,1],y:[1,1,2,3],chord:7,center:7},\n {tag:\"asymmetric two-order extension\",deg:[11,12,14,13,12,12],x:[1,1,2,2],y:[1,1,1,1],chord:9,center:11},\n {tag:\"equal n=8, p=3\",deg:Array(6).fill(8),x:[1,1,1,1],y:[1,1,1,1],chord:5,center:8},\n {tag:\"equal n=10, p=5\",deg:Array(6).fill(10),x:[1,1,1,1],y:[1,1,1,1],chord:5,center:10},\n {tag:\"equal n=12, p=7\",deg:Array(6).fill(12),x:[1,1,1,1],y:[1,1,1,1],chord:5,center:12}\n];\nfor(let i=0;i<fixtures.length;i++){\n const t=fixtures[i],g=gate(t);A(g&&g.h>g.fresh&&g.centerOk,\"strict extension with proper central gate\");\n const H=Math.min(t.deg[0]+1-t.x[0]-t.x[1],t.deg[1]+1-t.y[0]-t.y[1]);\n A(g.h<=H,\"new projector gate\");\n const pred=theoretical(t),bound=pred.upper;\n const x=numeric(t,bound[2]+11,924318+i),y=numeric(t,bound[2]+11,186547+i);\n A(x.every((v,j)=>v===y[j]&&v===bound[j]),\"two original-space determinant samples fail\");\n if(i>=2){\n  const n=t.deg[0],p=n-t.chord,R=(n+1)*(p+1)**2-p*(p+1)*(p+2)/2;\n  A(bound[0]===8*n-4&&bound[1]===8*n-6+R-4*p&&bound[2]===bound[1]+n-p,\n    \"independent closed equal-family formula\");\n }\n console.log(JSON.stringify({case:t.tag,d:t.deg,h:g.h,prior:g.fresh,new:H,bound,overlap:pred.overlap,ambient:dim(t.deg)}));\n}")(console);
}
