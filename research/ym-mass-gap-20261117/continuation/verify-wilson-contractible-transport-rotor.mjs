const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const E=[[1,0,0],[0,1,0],[0,0,1]];
const R=[];
const d=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
for(const p of perm) for(let s=0;s<8;s++){
  const sign=E.map((_,i)=>s>>i&1?-1:1);
  if(sign.reduce((a,b)=>a*b,1)!==((-1)**p.flatMap((x,i)=>p.slice(i+1).filter(y=>y<x)).length))continue;
  R.push(E.map((_,i)=>E[p[i]].map(x=>x*sign[i])));
}
const mv=(m,x)=>m.map(a=>d(a,x));
const dotr=(m,n)=>m.reduce((s,x,i)=>s+d(x,n[i]),0);
const C=[[1,0,0,0,1],[0,1,0,0,1],[1,1,1,1,2],[1,1,-1,-1,2],[3,4,0,0,5],[0,0,12,5,13],[4,0,3,0,5]];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const m=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const adj=(q,v)=>m(m(q,[0,...v]),conj(q)).slice(1);
const ck=(b,s)=>{if(!b)throw Error(s);};
const v=[[1,0,0],[0,1,0],[2,-3,4],[-1,-2,1],[1,1,1],[-2,3,2]];
let products=0,clovers=0,quats=0,traces=0,fourier=0;
ck(R.length===24,"rotation count");
for(const u of C)for(const w of C)for(let j=0;j<v.length;j++)for(let k=0;k<v.length;k++){
 const [a,aa,b,bb]=[v[j],v[k],v[(j+k)%v.length],v[(2*j+k+1)%v.length]];
 let sum=0,mean=0; 
 for(const h of R)for(const g of R){
   const X=d(b,mv(g,adj(u,mv(h,a))));
   sum+=X*d(bb,mv(g,adj(w,mv(h,aa))));
   mean+=X;
 }
 const tr=4*d(u.slice(0,4),w.slice(0,4))**2-u[4]**2*w[4]**2;
 ck(mean===0 && 9*sum===24**2*d(a,aa)*d(b,bb)*tr,"two-sided Haar contraction");
 products++;
}
for(const u of C)for(const h of C)for(const k of C){
 const X=m(m(u,h),conj(u));
 ck(m(X,conj(k))[0]-u[4]**2*h[0]*k[0]===d(X.slice(1),k.slice(1)),"contractible quaternion trace");
 quats++;
}
for(let i=0;i<v.length;i++)for(let j=0;j<v.length;j++){
 const M=E.map((_,r)=>E.map((_,s)=>v[i][r]*v[j][s]-v[j][r]*v[i][s]));
 let sum=0;
 for(const q of R)sum+=dotr(q,M)**2;
 ck(sum*3===R.length*dotr(M,M),"rotation tensor squared norm"); traces++;
}
function step(pos,dir,s){const p=pos.slice();p[dir]+=s;return p;}
function expedge(pos,dir,s){return dir!==1?0:s===1?pos[0]:-step(pos,dir,s)[0];}
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(const si of [-1,1])for(const sj of [-1,1])for(let x=-9;x<=9;x++){
 let p=[x,-2,7], w=0;
 for(const [dir,s] of [[i,si],[j,sj],[i,-si],[j,-sj]]){w+=expedge(p,dir,s);p=step(p,dir,s);}
 const target=(i===0&&j===1?1:i===1&&j===0?-1:0)*si*sj;
 ck(w===target && p[0]===x && p[1]===-2 && p[2]===7,"actual signed rooted clover identity");clovers++;
}
for(const N of [4,6,8,10,12,16,20,24,32,48]){
 let sum=0;
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++){
   if(!(x||y||z))continue;
   const f=4*[x,y,z].reduce((s,n)=>s+Math.sin(Math.PI*n/N)**2,0);
   sum+=1/f;fourier++;
 }
 ck(sum/N**3<=13/16,"finite infrared envelope");
}
console.log({products,quats,traces,clovers,fourier});
