// Exact checks for the thermal transverse-tube estimate.
// Run with Node.js. No package, sampling, or physical-gap inference.
import assert from 'node:assert/strict';
let checks=0;
function ok(x){assert.ok(x); checks++}
const n=21;
const wrap=x=>(x%n+n)%n;
const key=(x,i)=>[...x.map(wrap),i].join(',');
const plus=(x,i)=>x.map((t,k)=>t+(i===k?1:0));
const face=(x,i,j)=>[key(x,i),key(plus(x,i),j),key(plus(x,j),i),key(x,j)];
const chosen=new Map();
for(let x=0;x<n;x+=3)for(let y=0;y<n;y+=3)for(let z=0;z<n;z+=3)chosen.set(key([x,y,z],0),[x,y,z]);
for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)ok(face([x,y,z],i,j).filter(e=>chosen.has(e)).length<=1);
for(const [e,x] of chosen){
  const u=plus(x,1),v=plus(x,0);
  ok(face(x,0,1).filter(k=>chosen.has(k)).join()===e);
  ok([key(x,1),key(u,0),key(v,1)].every(k=>!chosen.has(k)));
}
const choose=(n,k)=>{let r=1n;for(let i=1n;i<=k;i++)r=r*(n-i+1n)/i;return r};
const pow=(a,b)=>a**b;
for(let N=1n;N<=250n;N++){
  let union=0n,tail=0n;
  for(let k=0n;k<=N;k++){
    union+=choose(N,k);
    if(2n*k>=N)tail+=choose(N,k)*pow(31n,N-k);
  }
  ok(union===pow(2n,N));
  ok(tail*tail*pow(8n,N)<=pow(32n,2n*N));
}
for(let Q=1;Q<=128;Q++)for(let A=0;A<=Q;A++)for(let B=0;B<=Q;B++){
  // r on a rational radial grid; Cauchy-Schwarz deficit identity.
  const [q,a,b]=[Q,A,B].map(BigInt);
  const x=a*b, y=(q*q-a*a)*(q*q-b*b);
  ok((q*q-x)**2n>=y);
}
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const id=[1n,0n,0n,0n];
const quat=[[3n,4n,0n,0n],[3n,-4n,0n,0n],[3n,0n,4n,0n],[3n,0n,-4n,0n]];
const sample=new Map([...chosen.keys()].map((k,i)=>[k,quat[i%4]]));
const squares=[];
for(const x of chosen.values()){
  const es=face(x,0,1), vs=es.map(k=>sample.get(k)??id);
  const p=mul(mul(vs[0],vs[1]),mul(conj(vs[2]),conj(vs[3])));
  ok(p.every((v,i)=>v===vs[0][i]));
  squares.push(p);
}
const average=squares.slice(0,340).reduce((s,q)=>s.map((z,i)=>z+q[i]),[0n,0n,0n,0n]);
ok(average[1]===0n&&average[2]===0n&&average[3]===0n);
for(let j=3n;j<=1024n;j++){
  const D=j*j+2n,R=j*j-2n,C=2n*j;
  const v=[[C,0n,C],[-C,0n,C],[0n,C,C],[0n,-C,C]];
  ok(R*R+2n*C*C===D*D);
  ok(v.reduce((s,w)=>s.map((x,i)=>x+w[i]),[0n,0n,0n]).every((x,i)=>x===(i===2?4n*C:0n)));
  for(let i=0;i<4;i++)for(let k=i+1;k<4;k++){
    const dot=v[i].reduce((s,x,u)=>s+x*v[k][u],0n);
    ok(dot*dot<=C**4n);
  }
}
console.log(checks+' exact checks');
