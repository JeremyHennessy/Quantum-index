import assert from "node:assert/strict";
// Combinatorial estimator and independent shared-face U(1) fixtures.
// Finite checks corroborate the written mixed-derivative proof, not its uniform limits.
let blocks=0,choices=0,partCases=0,partitions=0,coefChecks=0,stableConvolutionChecks=0,knownCancellation=0,correlationChecks=0;
const pow=(a,b)=>BigInt(a)**BigInt(b);
for(const beta of [1,2,5,16,40,100,400])for(let k=1;k<=35;k++)
for(let h=1;h<=12;h++)for(let l=0;l<=10;l++)if(h+l>=2){
 const n=h+l;
 assert.ok(pow(k,2*(n-1))*pow(beta,2)<=pow(k*(beta+k),h)*pow(beta,l)*pow(k,2*l));
 blocks++;
}
for(const beta of [1,2,5,16,40,100,400,20000])for(const r of [2,5,10,21,48,112,600,1200,100000])if(r*r>=beta){
 const t=r*r/(beta+r), C=11,int=Math.floor(t/(16*C));
 if(int>=4){assert.ok(C*int*(beta+int)<=r*r/4);choices++;}
 assert.ok(t+1e-13>=r/(2*Math.sqrt(beta)));
}
function partitionsCheck(mult,mark,k){
 const labels=mult.flatMap((n,j)=>Array(n).fill(j)),n=labels.length,p=[];
 let signed=0n, count=0;
 let chars=new Set();
 const neigh=(a,b)=>Math.abs(labels[a]-labels[b])<=1;
 function go(i) {
  if(i===n){
   let s=0, repMap=Array(n).fill(-1);
   for(const block of p){
    if(block.some(j=>mark[labels[j]]))s+=block.length-1;
    for(const j of block)repMap[j]=block[0];
   }
   const key=repMap.join();
   assert.ok(!chars.has(key));chars.add(key);
   signed+=pow(k,n-s);count++;return;
  }
  for(const b of p)if(b.every(j=>neigh(i,j))){b.push(i);go(i+1);b.pop();}
  p.push([i]);go(i+1);p.pop();
 }
 go(0);
 assert.ok(signed<=pow(k,n)*pow(32,n));
 assert.equal(count,chars.size);
 return count;
}
for(const [d,m,k] of [[[2,2,2],[0,0,0],1],[[2,4,2],[0,1,0],2],[[4,2,4],[1,0,1],2],[[2,4,2,2],[0,1,0,0],2],[[2,6,2],[0,1,0],3]]){partitions+=partitionsCheck(d,m,k);partCases++}
function ib(n,x){
 n=Math.abs(n); const y=Math.abs(x);if(y===0)return n===0?1:0;
 let q=Math.exp(-y);for(let j=1;j<=n;j++)q*=y/(2*j);
 let sum=q;
 for(let j=1;j<500;j++){q*=y*y/(4*j*(n+j));sum+=q;if(q<1e-17*sum)break;}
 return x<0&&n%2?-sum:sum;
}
function conv(beta,a,b,c,u,v){
 let s=0;
 for(let j=-96;j<=96;j++)s+=ib(u-j,beta*a)*ib(v+j,beta*b)*ib(j,beta*c);
 return s;
}
function quad(beta,a,b,c,u,v){
 let z=0, w=0;const m=112;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  const x=i*2*Math.PI/m,y=j*2*Math.PI/m;
  const r=Math.exp(beta*(a*Math.cos(x)+b*Math.cos(y)+c*Math.cos(x-y)-Math.abs(a)-Math.abs(b)-Math.abs(c)));
  z+=r;w+=r*Math.cos(u*x+v*y);
 }
 return w/z;
}
function conditional(beta,a,b,c,u,v) {
 let z=0,w=0;const m=160;
 for(let j=0;j<m;j++){
   const y=j*2*Math.PI/m,zr=a+c*Math.cos(y),zi=-c*Math.sin(y);
   const mag=Math.hypot(zr,zi),phi=Math.atan2(zi,zr);
   const r=Math.exp(beta*(mag+b*Math.cos(y)-Math.abs(a)-Math.abs(b)-Math.abs(c)));
   z+=r*ib(0,beta*mag);w+=r*ib(u,beta*mag)*Math.cos(u*phi-v*y);
 }
 return w/z;
}
for(const beta of [1,4,12,30])for(const c of [-.85,.85])for(const [u,v] of [[0,0],[2,1],[3,-3],[8,-5],[11,11],[15,-14]]){
 const a=.35,b=.6;
 const v1=conv(beta,a,b,c,u,v)/conv(beta,a,b,c,0,0),v2=quad(beta,a,b,c,u,v),v3=conditional(beta,a,b,c,u,v);
 assert.ok(Math.abs(v3-v2)<2e-12);coefChecks++;
 if(beta<30||c>0){assert.ok(Math.abs(v1-v2)<2e-12);stableConvolutionChecks++;}
 else if(Math.abs(v1-v2)>1e-8)knownCancellation++;
}
assert.ok(knownCancellation>=2);
for(const beta of [1,6,25,60])for(const n of [1,4,10,20,35,90,130]){
 const ratio=ib(n,beta)/ib(0,beta),s=Math.min(n/(2*beta),1);
 assert.ok(ratio>=0&&ratio<=Math.exp(beta*(Math.cosh(s)-1)-n*s)*(1+1e-12));
 assert.ok(Math.abs(conv(beta,0,0,1,n,-n)-ib(n,beta))<1e-15);
 assert.equal(conv(beta,0,0,1,n,0),0);
 correlationChecks++;
}
console.log(JSON.stringify({blocks,choices,partCases,partitions,coefChecks,stableConvolutionChecks,knownCancellation,correlationChecks}));
