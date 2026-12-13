// Orthogonal character and positive-series tests for the compact Gauss-bouquet control.
const check=(v,m)=>{if(!v) throw Error(m)};
const add=(a,b)=> {if(a===-Infinity)return b;if(b===-Infinity)return a;const z=Math.max(a,b);return z+Math.log1p(Math.exp(Math.min(a,b)-z))};
const ls=(beta,n)=>{
 let t=0,s=0;
 for(let k=1;k<600;k++){t+=2*Math.log(beta/2)-Math.log(k)-Math.log(n+k);s=add(s,t);if(k>beta+5&&t<s-48)break}
 for(let k=1;k<=n;k++)s+=Math.log(beta/2)-Math.log(k);
 return s;
};
function dim(labels) {
 let m=new Map([[0,1n]]);
 for(const n of labels) for(let repeat=0;repeat<2;repeat++){
   const next=new Map();
   for(const [w,v] of m)for(let k=-n;k<=n;k+=2)next.set(w+k,(next.get(w+k)||0n)+v);
   m=next;
 }
 return (m.get(0)||0n)-(m.get(2)||0n);
}
function dimCG(labels) {
 let spins=[1n];
 for(const n of labels)for(let repeat=0;repeat<2;repeat++){
   const next=Array(spins.length+n).fill(0n);
   spins.forEach((v,j)=>{for(let z=Math.abs(j-n);z<=j+n;z+=2)next[z]+=v});
   spins=next;
 }
 return spins[0];
}
const near=(x,y)=>Math.abs(x-y)<=1e-8*(1+Math.abs(x)+Math.abs(y));
let bessel=0,entries=0,plateau=0,witness=0,gauss=0,trace=0;
for(const beta of [0.1,0.7,1,2.25,6,18,42,84]){
 const b=Array.from({length:620},(_,n)=>ls(beta,n));
 const e=b.slice(1).map(x=>b[1]-x);
 const D=n=>e[n+2]-e[n];
 for(let n=0;n<600;n++){
   const c=(e[n+2]-e[n+1])-(e[n+1]-e[n]);
   check(c>=1/(beta+2*n+5)-1e-9&&c<=1/(n+2)+1e-9,"Bessel curvature");
   check(e[n+1]>e[n],"vacuum and ordering"); bessel++;
 }
 for(let u=0;u<36;u++)for(let v=0;v<36;v++)for(const du of [-2,0,2])for(const dv of [-2,0,2]){
   if(u+du<0||v+dv<0||(du===0&&dv===0))continue;
   const w=e[u+du]+e[v+dv]-e[u]-e[v],K=Math.max(u,v);
   if(du*dv<0 && Math.min(u,u+du)===Math.min(v,v+dv)){check(near(w,0),"opposite exact plateau");plateau++;}
   else {check(Math.abs(w)+1e-9>=1/(beta+2*K+11),"all allowed moves");entries++;}
 }
 for(const n of [2,4,8,16,32,64,128,256,512]){
   const w=e[n+3]+e[n]-e[n+1]-e[n+2];
   check(w>0&&w<=2/(n+2)+1e-9&&near(w,D(n+1)-D(n)),"constructive opposite moves");
   const chars=(l,j)=>l===j+2||l===j||(j>=2&&l===j-2);
   check(chars(n+3,n+1)&&chars(n,n+2),"actual nonzero product coefficient");
   if(n>=2*beta+2)check(-e[n]<=Math.floor(n/2)*Math.log(beta/n)+1e-8,"factorial tail");
   witness++;
 }
}
for(let i=0;i<12;i++)for(let j=0;j<12;j++){
 check(dim([i,j])===BigInt(1+Math.min(i,j)),"two active gauge rank");
 for(const s of [[],[0,0],[1,2],[0,3,1],[4,0,2],[1,3,2,4],[5,3,4,5,0]]){
   const labels=[i,j,...s],d=dim(labels);
   check(d===dimCG(labels),"Laurent Haar coefficient vs CG");
   check(d<=BigInt((i+1)**2*(j+1)**2)*dim(s),"spectator envelope");
   gauss++;
 }
}
for(const beta of [0.5,2,6,16])for(const LN of [1,3,7])for(const s of [[],[0,0],[1,2],[0,3,1],[1,3,2,4]]){
 const b=Array.from({length:9},(_,n)=>ls(beta,n+1));
 let ratio=0,q=0;
 for(let i=0;i<b.length;i++){
   q+=(i+1)**2*Math.exp((b[i]-b[0])*LN);
   for(let j=0;j<b.length;j++)
    ratio+=Number(dim([i,j,...s]))/Number(dim(s))*Math.exp((b[i]+b[j]-2*b[0])*LN);
 }
 check(ratio>=1-1e-10&&ratio<=q*q+1e-9,"normalized spectator partition bound");trace++;
}
console.log({bessel,entries,plateau,witness,gauss,trace});
