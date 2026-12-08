// Finite-grid checks for the smooth flat regulator and exact mode-label obstruction.
let checks=0;
const tp=2*Math.PI;
function eq(a,b,t=2e-9){if(!Number.isFinite(a)||Math.abs(a-b)>t)throw Error(JSON.stringify([a,b,t]));checks++;}
function chi(s){if(s<=1)return 1;if(s>=2)return 0;const a=Math.exp(-1/(2-s)),b=Math.exp(-1/(s-1));return a/(a+b);}
function sums(n,th){
 let log=2*Math.log(n), soft=0, slow=Infinity;
 for(let j=0;j<n**4;j++){
  let k=j;let l=0;for(let i=0;i<4;i++){l+=4*Math.sin((tp*(k%n)+th[i])/(2*n))**2;k=Math.floor(k/n);}
  const s=n*n*l,C=chi(s);if(C>0)soft++;
  slow=Math.min(slow,s);log+=Math.log((s+C)/(n*n));
  if(l>1e-25){const softC=C/l, hardC=(1-C)/l; eq(l*(softC+hardC),1,1e-13);if(hardC>n*n*(1+1e-12))throw Error('hard covariance');}
 }
 return {log,soft,slow};
}
for(const n of [4,6,8,10,12]){
 for(const th of [[0,0,0,0],[.3,-.1,1.2,2.4],[Math.PI,0,0,0],[Math.PI,Math.PI,Math.PI,Math.PI]]){
  const a=sums(n,th),b=sums(n,th.map((t,i)=>t+tp*(i-2)));
  eq(a.log,b.log,2e-8);eq(a.soft,b.soft,0);eq(a.slow,b.slow);
 }
 let inv=0;
 for(let mask=0;mask<(1<<n);mask++){
  const rotated=((mask<<1)|(mask>>(n-1)))&((1<<n)-1);
  if(mask===rotated)inv++;
 }
 eq(inv,2,0);
}
console.log({checks,volumes:5,integerOrbitMasks:16+64+256+1024+4096});
