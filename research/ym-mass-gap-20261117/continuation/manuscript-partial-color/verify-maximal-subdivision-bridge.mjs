const ok=(b,msg)=>{if(!b)throw new Error(msg);};
const perms=[[0,1,2,3],[1,0,3,2],[2,3,0,1],[3,2,1,0]];
const signs=[[1,1,1,1],[1,-1,1,-1],[1,-1,-1,1],[1,1,-1,-1]];
const mult=(i,j)=>{const k=i%4,l=j%4,ss=signs[k][l]*(i<4?1:-1)*(j<4?1:-1);return perms[k][l]+(ss===1?0:4);};
const inv=x=>[0,5,6,7,4,1,2,3][x], dist=x=>x===0?0:x===4?2:Math.sqrt(2);
const P=[[13,2,1,1,0,2,1,1],[16,1,3,0,1,1,3,0],[9,0,1,4,0,0,1,4],[18,2,0,1,1,2,0,1]];
function table(order){
 const rows=[];
 function rec(path,g,n) {
   if(path.length===order.length){rows.push({path,n,g});return;}
   P[order[path.length]].forEach((w,z)=>{if(w){const v=mult(g,z);rec([...path,v],v,n*BigInt(w));}});
 }
 rec([],0,1n);return rows;
}
let exactChecks=0;
for (const order of [[0,1,2,3],[3,2,1,0],[0,2,1,3],[1,3,0,2]]) {
 const rows=table(order),reverse=table([...order].reverse());
 for(let g=0;g<8;g++)for(const level of [0,1,2]){
   let f=0n,b=0n;
   for(const q of rows)if(q.g===g&&Math.max(...q.path.slice(1).map(x=>dist(mult(inv(g),x))))>=level)f+=q.n;
   for(const q of reverse)if(q.g===inv(g)&&Math.max(...q.path.slice(0,2).concat(0).map(dist))>=level)b+=q.n;
   ok(f===b,"endpoint-relative reversal on Q8");exactChecks++;
 }
 for(const threshold of [1,Math.sqrt(2),2]){
   let final=0n,max=0n,total=0n,post=0n;
   for(const q of rows){
     total+=q.n;if(dist(q.g)>threshold/2)final+=q.n;
     const j=q.path.findIndex(x=>dist(x)>=threshold);
     if(j>=0){max+=q.n;if(dist(mult(inv(q.path[j]),q.g))<=threshold/2)post+=q.n;}
   }
   ok(post<=final,"triangle at first hitting time");
   ok(max<=total,"normalization");
   exactChecks+=2;
 }
}
function I(n,k){
 let v=1;for(let j=1;j<=n;j++)v*=k/(2*j);
 let sum=v;for(let j=1;j<320;j++){v*=k*k/(4*j*(j+n));sum+=v;if(v<sum*1e-16)break;}
 return sum;
}
let spectralChecks=0;
for(const beta of [1,5,20,80]){
 const base=I(1,beta),rho=Array.from({length:112},(_,n)=>I(n+1,beta)/base);
 for(const s of [.25,.5,.75,1]){
   const coeff=rho.map(x=>x**s),m=1536, integral=Array(5).fill(0);
   for(let j=0;j<m;j++){
     const x=Math.PI*(j+.5)/m;let p=0;
     for(let n=0;n<rho.length;n++)p+=(n+1)*coeff[n]*Math.sin((n+1)*x);
     for(let k=0;k<5;k++)integral[k]+=p*Math.sin((k+1)*x)*2/m/(k+1);
   }
   for(let k=0;k<5;k++){ok(Math.abs(integral[k]-coeff[k])<2e-10,"Haar Fourier check");spectralChecks++;}
 }
}
console.log(JSON.stringify({exactChecks,spectralChecks},null,2));
