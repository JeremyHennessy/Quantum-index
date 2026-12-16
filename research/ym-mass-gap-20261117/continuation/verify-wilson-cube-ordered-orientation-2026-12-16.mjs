// Node >=18. Verify actual cube words and the Gaussian constant independently.
import assert from 'node:assert/strict';
const id=[1,0,0,0],conj=([a,b,c,d])=>[a,-b,-c,-d];
function m([a,b,c,d],[e,f,g,h]){
 return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
}
const dot=(x,y)=>x.reduce((z,t,i)=>z+t*y[i],0);
const sub=(x,y)=>x.map((v,i)=>v-y[i]);
const det=([a,b,c],[d,e,f],[g,h,i])=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
const path=(e,keys)=>keys.reduce((q,[i,j])=>m(q,e[i+":"+j]??conj(e[j+":"+i])),id);
const pairs=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
const faces=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
const tree=[pairs[0],pairs[5],pairs[7],...pairs.slice(8)];
const keys=["1:2","2:3","3:0","4:5","6:7"];
const weights=[-1,-1,1,1,1,1];
const exact=(a,b,tol=1e-11)=>assert.ok(Math.abs(a-b)<=tol*(1+Math.abs(a)+Math.abs(b)),a+" != "+b);
const scalar=e=>faces.map(f=>path(e,f.map((x,i)=>[x,f[(i+1)%4]]))[0]);
let st=592435,ran=()=>(((st=(Math.imul(st,1664525)+1013904223)>>>0)/2**32)*2-1);
const quat=()=>{const q=Array.from({length:4},ran);return q.map(v=>v/Math.hypot(...q))};
const def=(vals)=>Object.fromEntries([...tree.map(([a,b])=>[a+":"+b,id]),...keys.map((k,i)=>[k,vals[i]])]);
let gauges=0;
for(let k=0;k<512;k++){
 const q=Array.from({length:5},quat),g=Array.from({length:8},quat);
 const [A,B,C,U,V]=q, e=def(q), eflip=def(q.map(conj));
 const raw=Object.fromEntries(pairs.map(([a,b])=>[a+":"+b,m(m(g[a],e[a+":"+b]),conj(g[b]))]));
 const x=scalar(raw),y=scalar(e),rev=scalar(eflip);
 const [ay,by,cy]=[A,B,C].map(u=>u.slice(1));
 const tau=det(ay,by,cy);
 const words=[m(m(A,B),C),m(U,V),conj(U),A,m(B,conj(V)),C].map(t=>t[0]);
 for(let j=0;j<6;j++){exact(x[j],y[j]);exact(y[j],words[j]);if(j)exact(rev[j],y[j]);}
 exact(rev[0]-y[0],2*tau);
 const sf=(v)=>v.reduce((a,z)=>a+1-z,0);
 const mark=(v)=>dot(weights,v.map(z=>1-z));
 exact(sf(y)-sf(rev),2*tau);exact(mark(y)-mark(rev),-2*tau);
 const beta=0.05+3*(1+ran());const a=Math.exp(-beta*sf(y)),b=Math.exp(-beta*sf(rev));
 const v=(a*mark(y)+b*mark(rev))/(a+b);
 exact((a*(mark(y)-v)**2+b*(mark(rev)-v)**2)/(a+b),tau*tau/Math.cosh(beta*tau)**2);
 gauges++;
}
const coeff=[[1,1,1,0,0],[0,0,0,1,1],[0,0,0,-1,0],[1,0,0,0,0],[0,1,0,0,-1],[0,0,1,0,0]];
const Q=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>coeff.reduce((a,r)=>a+r[i]*r[j],0)));
const all=Q.map((r,i)=>[...r,...Q.map((_,j)=>i===j?1:0)]);
for(let k=0;k<5;k++){
 const z=all[k][k];all[k]=all[k].map(x=>x/z);
 for(let i=0;i<5;i++)if(i!==k){const a=all[i][k];all[i]=sub(all[i],all[k].map(x=>a*x));}
}
const X=all.slice(0,3).map(r=>r.slice(5,8));
exact(det(...X),0.5);
const perm=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]];
let wick=0;
for(const [a,b,c,s] of perm)for(const [d,e,f,t] of perm)wick+=s*t*X[a][d]*X[b][e]*X[c][f];
exact(wick,3);
console.log({gauged_cube_checks:gauges,gaussian_contractions:36,constant:wick});
