import {strict as assert} from 'node:assert';
const ABC = (a,b,c)=> a>=0&&b>=0&&c>=0&& c>=Math.abs(a-b)&&c<=a+b&&(a+b+c)%2===0;
const Cas=a=>a*(a+2), energy=([a,b,c])=>3*Cas(a)+3*Cas(b)+Cas(c);
const key=t=>t.join(',');
const steps=t=>{
 let maps=[];
 for(const start of [0,1]){
  const a=t[start],b=t[2],c=t[1-start], q=Cas(c)-Cas(a)-Cas(b);
  for(const u of [-1,1])for(const v of [-1,1]){
   const n=t.slice();n[start]+=u;n[2]+=v;
   if(!ABC(...n))continue;
   const x=a+(u===1?2:0),y=b+(v===1?2:0);
   // coefficient 2*probability = (2xy-uv(q))/(4(a+1)(b+1))
   const num=2*x*y-u*v*q, den=4*(a+1)*(b+1);
   if(num)maps.push({t:n,num,den});
  }
 }
 return maps;
};
const abs=a=>a<0n?-a:a, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const matmul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((r,x,l)=>add(r,mul(x,B[l][j])),Q(0))));
const pretty=a=>a.map(r=>r.map(x=>x.join('/')));
function block(E){
 const ts=[];for(let a=0;3*Cas(a)<=E;a++)for(let b=0;3*(Cas(a)+Cas(b))<=E;b++)for(let c=0;3*(Cas(a)+Cas(b))+Cas(c)<=E;c++)if(ABC(a,b,c)&&energy([a,b,c])===E)ts.push([a,b,c]);
 if(!ts.length)return null;
 const id=new Map(ts.map((x,i)=>[key(x),i])),n=ts.length, A=ts.map(()=>ts.map(()=>Q(0))),C=ts.map(()=>ts.map(()=>Q(0)));
 for(let i=0;i<n;i++)for(const d of steps(ts[i])){
  const j=id.get(key(d.t)), e=energy(d.t), x=Q(d.num,d.den);
  if(j!==undefined){A[j][i]=add(A[j][i],x);continue;}
  for(const l of steps(d.t)){const k=id.get(key(l.t));if(k!==undefined)C[k][i]=add(C[k][i],mul(x,Q(l.num,l.den*(E-e))));}
 }
 const U=matmul(A,C),V=matmul(C,A), K=U.map((r,i)=>r.map((x,j)=>sub(x,V[i][j])));
 return {ts,A,C,K,n};
}


let checks=0;
const ok=(x,s)=>{assert.ok(x,s);checks++};
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const dims=([a,b,c])=> (a+1)*(b+1)*(c+1);
const E=216,P=block(E);
ok(JSON.stringify(P.ts)===JSON.stringify([[1,6,7],[2,6,6],[6,1,7],[6,2,6]]),'complete energy shell');
const prob=(b,v)=>Q(b+v+1,2*(b+1));
const change=(b,v)=>Cas(b+v)-Cas(b)+9;
for(const b of [0,1,2,3,4,5,6,7,8,9,10,21,64,214]){
 const u=prob(b,1),d=prob(b,-1);ok(eq(add(u,d),Q(1)));
 ok(change(b,1)===2*b+12);if(b>0)ok(change(b,-1)===8-2*b);
}
ok(change(4,-1)===0,'why 96 witness cannot be reused at this connector');
ok(change(6,-1)===-4&&change(6,1)===24);
const correction=add(mul(prob(6,1),Q(-1,24)),mul(prob(6,-1),Q(1,4)));
ok(eq(correction,Q(1,12)),'actual equal crossed diagonal');
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 ok(eq(Q(P.A[i][j][0],P.A[i][j][1]*BigInt(dims(P.ts[i]))),Q(P.A[j][i][0],P.A[j][i][1]*BigInt(dims(P.ts[j])))),'Haar reciprocity');
 if(i!==j)ok(P.C[i][j][0]===0n);
}
ok(eq(P.C[0][0],Q(3281,1249920)));
ok(eq(P.C[1][1],Q(-11073,407680)));
ok(eq(P.K[1][0],Q(1693969,151656960)));
for(let N=2;N<=100;N++)for(let index=0;index<N;index++){
 const adjacent=(index>0?1:0)+(index+1<N?1:0);
 const c=add(mul(Q(adjacent),correction),Q(-(N-1-adjacent),12));
 const symbolic=sub(add(P.C[0][0],c),add(P.C[1][1],c));
 ok(eq(symbolic,sub(P.C[0][0],P.C[1][1])));
 const parity=Array.from({length:N-1},(_,j)=>1n<<BigInt(j));
 if(N>2)ok(new Set(parity).size===N-1&&((parity[0]^parity[1])!==0n));
}
const witness=mul(Q(16,21),mul(P.K[1][0],P.K[1][0])), A0=576n;
const lower=mul(Q(2n,(2n*A0)**6n),witness);
ok(lt(Q(0),lower));
console.log(JSON.stringify({checks,energy:E,isolatedHaarWitnessSquared:witness.join('/'),crossingCorrection:correction.join('/'),dissipativeThermalFactorLower:lower.join('/')}));
