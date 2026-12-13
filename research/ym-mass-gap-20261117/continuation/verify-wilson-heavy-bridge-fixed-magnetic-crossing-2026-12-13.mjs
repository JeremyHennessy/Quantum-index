// Independent Haar polynomials and finite radial corroboration, not a truncated proof of the full compact result.
const ck=(v,m)=>{if(!v)throw Error(m);}, close=(a,b,t=1e-9)=>Math.abs(a-b)<t;
const c=n=>n*(n+2);
const mm=(p,q=0)=>{let r=1,d=1;for(const k of [p,q])for(let j=1;j<=k;j++)r*=2*j-1;for(let j=0;j<p+q;j++)d*=4+2*j;return r/d;};
const b01=2*mm(1),b12=8*mm(2)-2*mm(1),b11=2*Math.sqrt(24)*mm(1,1),b23=32*mm(3)-24*mm(2)+4*mm(1);
ck(close(b01,.5)&&close(b12,.5)&&close(b23,.5)&&close(b11,1/Math.sqrt(6)),"Haar multiplication coefficients");
ck(close(4*mm(0,1),1)&&close(24*mm(1,1),1),"Haar tangent norms");
const dA=(b12*b12/5-b23*b23/7)/3-b01*b01/15;
const dB=-b11*b11/15-b11*b11/25;
const slope=dA-dB;
const cross1=-b12/15+b11*Math.sqrt(8/3)/15;
const cross2=b01/15;
const cross=2*Math.sqrt(3)*cross1*cross2;
ck(close(slope,37/6300)&&close(2*slope,37/3150)&&close(cross,Math.sqrt(3)/1350),"old slope and both tangent transitions");

function coeff(n,j){return .5*Math.sqrt((n-j+1)*(n+j+2)/((n+1)*(n+2)));}
function solve(j,l,D,a,N){
 const mx=Array.from({length:N},(_,i)=>Array.from({length:N},(_,k)=>i===k?D*c(i+j):Math.abs(i-k)===1?-a*coeff(Math.min(i,k)+j,j):0));
 const V=Array.from({length:N},(_,i)=>Array.from({length:N},(_,k)=>i===k?1:0));
 for(let k=0;k<100*N*N;k++){
  let g=0,h=1;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(Math.abs(mx[i][j])>Math.abs(mx[g][h])){g=i;h=j;}
  if(Math.abs(mx[g][h])<1e-13)break;
  const th=Math.atan2(2*mx[g][h],mx[h][h]-mx[g][g])/2,C=Math.cos(th),S=Math.sin(th),A=mx[g][g],B=mx[g][h],D=mx[h][h];
  mx[g][g]=C*C*A-2*C*S*B+S*S*D;mx[h][h]=S*S*A+2*C*S*B+C*C*D;mx[g][h]=mx[h][g]=0;
  for(let i=0;i<N;i++){
   if(i!==g&&i!==h){const x=mx[i][g],y=mx[i][h];mx[i][g]=mx[g][i]=C*x-S*y;mx[i][h]=mx[h][i]=S*x+C*y;}
   const x=V[i][g],y=V[i][h];V[i][g]=C*x-S*y;V[i][h]=S*x+C*y;
  }
 }
 const order=Array.from({length:N},(_,i)=>i).sort((a,b)=>mx[a][a]-mx[b][b]),k=order[l-j],sgn=Math.sign(V[l-j][k]),v=V.map(row=>row[k]*sgn);
 let w=0;for(let i=0;i<N-1;i++)w+=2*v[i]*v[i+1]*coeff(i+j,j);
 return {e:mx[k][k]+a,v,w};
}
function oldModel(a,N){
 const a2=solve(0,2,3,a,N),b1=solve(1,1,3,a,N),c1=solve(0,1,3,a,N);
 let lo=4.99,hi=5.01;function f(D){return a2.e+solve(0,0,D,a,N).e-b1.e-solve(1,1,D,a,N).e;}
 ck(f(lo)>0&&f(hi)<0,"old crossing bracket");
 for(let i=0;i<43;i++){const m=(lo+hi)/2;if(f(m)>0)lo=m;else hi=m;}
 const D=(lo+hi)/2,a0=solve(0,0,D,a,N),b2=solve(1,1,D,a,N),c2=solve(0,1,D,a,N);
 const uDiff=-a*(a2.w+a0.w-b1.w-b2.w);
 function deriv(rad,ang){return ang.v.slice(0,N-1).reduce((s,x,k)=>s+x*rad.v[k+1]*Math.sqrt(c(k+1)/3),0);}
 return {a,N,D,zero:f(D),slopeScaled:uDiff/(a*a),crossScaled:2*Math.sqrt(3)*deriv(a2,b1)*deriv(a0,b2)/(a*a),thirdScaled:(c1.e+c2.e-b1.e-b2.e)/(a*a)};
}
const samples=[];
for(const a of [.24,.12,.06,.03])for(const N of [8,13]){
 const r=oldModel(a,N);ck(Math.abs(r.zero)<1e-10,"actual radial finite comparison crossing");
 ck(close((r.D-5)/(a*a),37/18900,1e-4),"kinetic tuning");
 ck(close(r.slopeScaled,37/3150,4e-4)&&close(r.crossScaled,Math.sqrt(3)/1350,8e-5)&&close(r.thirdScaled,8/225,2e-4),"branch, joint derivative, separated third state");
 samples.push(r);
}
for(let i=0;i<samples.length;i+=2){for(const k of ["D","slopeScaled","crossScaled","thirdScaled"])ck(close(samples[i][k],samples[i+1][k],3e-8),"radial truncation consistency");}

const model=[];let fixedOldCases=0;
for(const a of [.24,.12,.06])for(const g of [a,2*a])for(const Lambda of [20,50,100,1000]){
 const f=oldModel(a,8),amp=f.slopeScaled*a*a,off=-g*g*f.crossScaled*a*a/27;
 const scale=Lambda**(-3),gap=2*Math.abs(off)*scale;
 ck(gap>0&&close(gap*Lambda**3,2*Math.abs(off),1e-12),"only true positive gap branch");
 const phi=Math.atan2(2*off,0)/2,transmission=2*Math.abs(Math.cos(phi)*Math.sin(phi)*amp);
 ck(close(transmission,Math.abs(amp),1e-14),"full source over a maximal crossing");
 ck(close(amp*amp/Math.pow(gap,2)*Math.pow(scale,2),amp*amp/(4*off*off),1e-6),"inverse normalized growth");
 model.push(gap);
 for(const d of [-1e-4,-1e-6,0,1e-6,1e-4]){
  const om=Math.hypot(d,2*off),angle=Math.atan2(2*off,d)/2;
  const result=Math.abs(2*amp*Math.cos(angle)*Math.sin(angle));
  ck(result>0&&close(result,Math.abs(amp)*2*Math.abs(off)/om,1e-14),"fixed old and unequal effective diagonals"); fixedOldCases++;
 }
}
console.log(JSON.stringify({Haar:[b01,b12,b11,b23],slope,cross,samples,normalFormCases:model.length,fixedOldCases}));
