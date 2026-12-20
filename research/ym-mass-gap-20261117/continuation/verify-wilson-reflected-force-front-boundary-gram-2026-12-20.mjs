// Independent exact reflected-path and conditional square controls.
let tests=0;const chk=x=>{if(!x)throw Error('check '+tests);tests++;};
const vadd=(a,b)=>a.map((v,i)=>v+b[i]), key=(o,d)=>o.join(',')+':'+d;
const e=[[1,0,0],[0,1,0],[0,0,1]];
function face(o,i,j){return [key(o,i),key(vadd(o,e[i]),j),key(vadd(o,e[j]),i),key(o,j)];}
const zone=s=>{const [c,d]=s.split(':'),x=Number(c.split(',')[0]);return Number(d)===0?x>=0?1:-1:Math.sign(x);};
const A=new Map();
for(let x=-39;x<=39;x++)for(let y=-2;y<=2;y++)for(let z=-1;z<=1;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const f=face([x,y,z],i,j),q=f.map(zone);chk(!q.includes(-1)||!q.includes(1));
 for(const a of f)for(const b of f)if(a!==b){if(!A.has(a))A.set(a,new Set());A.get(a).add(b);}
}
function walks(origin,limit,restrict){const m=new Map(origin.map(x=>[x,[0,1]])),seq=[...origin];for(let i=0;i<seq.length;i++){
 const x=seq[i],[d,n]=m.get(x);if(d===limit)continue;
 for(const k of A.get(x)??[]){if(restrict&&!restrict(k))continue;if(!m.has(k)){m.set(k,[d+1,0]);seq.push(k);}
 if(m.get(k)[0]===d+1)m.get(k)[1]+=n;}
}return m;}
for(let j=1;j<=30;j++){
 const L=face([-j-1,0,0],0,1),R=face([j,0,0],0,1);
 const a=walks(L,j,x=>zone(x)<=0),b=walks(R,j,x=>zone(x)>=0),full=walks(L,2*j);
 const min=Math.min(...R.map(x=>full.get(x)?.[0]??Infinity));
 chk(min===2*j);
 const mid=[...a].filter(([x,[d]])=>zone(x)===0&&d===j&&b.get(x)?.[0]===j);
 chk(mid.length===1);chk(mid.reduce((s,[x,[,n]])=>s+n*b.get(x)[1],0)===R.reduce((s,x)=>s+(full.get(x)?.[1]??0),0));
}
const dot=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0);
for(let j=1;j<=120;j++){
 const vec=(state,branch,port)=>[0,1,2].map(a=>(13*state+7*j+3*branch+19*port+a*a)%17-8);
 const a=(state,branch)=>vadd(vec(state,branch,0),vec(state,branch,1));
 const mix=[1,2,4,3,2];
 let total=0,submatrix=0;
 for(let b=0;b<3;b++){
  for(let i=0;i<5;i++)for(let k=0;k<5;k++)total+=(b+1)*mix[i]*mix[k]*dot(a(b,i),a(b,k));
  const sum=mix.map((w,i)=>a(b,i).map(v=>w*v)).reduce(vadd);
  submatrix+=(b+1)*dot(sum,sum);
 }
 chk(total===submatrix);chk(total>=0);
}
console.log(JSON.stringify({tests,geometries:30,mixedSignedFixtures:120}));