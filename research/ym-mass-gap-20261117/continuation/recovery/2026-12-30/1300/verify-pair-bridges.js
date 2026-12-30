
const assert=(x)=>{if(!x)throw Error("mismatch");ncheck++};let ncheck=0,cases=0;
function prod(xs){return xs.reduce((a,b)=>a*b,1n)}
// q_j=0 or 1 orientation. Unnormalized matrices [[a,b],[b,a]] with positive a,b.
for(let L=2;L<=8;L++){
 for(let seed=0;seed<150;seed++){
  const a=[],b=[];for(let j=0;j<L;j++){a.push(BigInt(1+((seed*71+j*11+seed*j*7)%19)));b.push(BigInt(1+((seed*17+j*7+seed*j*5)%23)))}
  for(let s0 of [0,1])for(let sL of [0,1])for(let mid=1;mid<L;mid++){
    let Z=0n,M=0n;
    for(let mask=0;mask<2**(L-1);mask++){let s=[s0,...Array.from({length:L-1},(_,i)=>(mask>>i)&1),sL];let w=prod(a.map((v,j)=>s[j]===s[j+1]?v:b[j]));Z+=w;M+=s[mid]?-w:w;}
    const plus=a.map((v,j)=>v+b[j]),minus=a.map((v,j)=>v-b[j]);
    const PL=prod(plus.slice(0,mid)),PR=prod(plus.slice(mid)),ML=prod(minus.slice(0,mid)),MR=prod(minus.slice(mid));
    let p=s0?-1n:1n,q=sL?-1n:1n;
    assert(M*(PL*PR+p*q*ML*MR)===Z*(p*ML*PR+q*MR*PL));cases++;
  }
 }
}
// Pair-replica identity for actual positive path likelihood, nonfactorized boundary weights allowed.
for(let seed=0;seed<40;seed++){
 const L=4, paths=[];for(let p=0;p<3**(L+1);p++){let s=Array.from({length:L+1},(_,j)=>Math.floor(p/3**j)%3);let mark=BigInt((s[2]+1)*(seed%3+1));let weight=BigInt(1+((seed+s[0]*5+s[L]*7+s[0]*s[L])%11));for(let j=0;j<L;j++)weight*=BigInt(1+((seed*3+j*7+s[j]*5+s[j+1]*11+s[j]*s[j+1])%13));paths.push({s,mark,weight})}
 const groups=Array.from({length:9},()=>({z:0n,y:0n}));for(const p of paths){let g=groups[p.s[0]*3+p.s[L]];g.z+=p.weight;g.y+=p.weight*p.mark}
 // Clear all denominators with common multiple.
 const den=prod(groups.map(g=>g.z)); const Z=groups.reduce((z,g)=>z+g.z,0n);
 const sum1=groups.reduce((z,g)=>z+g.y,0n);
 let v2=0n,paired=0n,sign=0n;
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){let g=groups[i],h=groups[j],d=g.y*(den/g.z)-h.y*(den/h.z);v2+=g.z*h.z*d*d;paired+=d*(g.y*h.z-h.y*g.z)*den;}
 assert(v2===paired);let central=groups.reduce((r,g)=>r+g.z*(g.y*(den/g.z)*Z-sum1*den)**2n,0n);assert(v2*Z===2n*central);
 // Verify exact pair orientation for nonidentical path endpoints and interior.
 for(let mask=0;mask<32;mask++) {
  let x=Array.from({length:L+1},(_,j)=>((mask>>j)&1)?1:0),y=x.map((v,j)=>(v+1+((seed+j)%2))%3);
  if(y.some((v,j)=>v===x[j]))throw Error("tie");
  let a=[],b=[];const K=(j,u,v)=>BigInt(1+((seed*3+j*7+u*5+v*11+u*v)%13));
  for(let j=0;j<L;j++){a.push(K(j,x[j],x[j+1])*K(j,y[j],y[j+1]));b.push(K(j,x[j],y[j+1])*K(j,y[j],x[j+1]))}
  let Z=0n,M=0n,p=1n,q=-1n;
  for(let bits=0;bits<8;bits++){let s=[0,...Array.from({length:3},(_,j)=>(bits>>j)&1),1];let w=prod(a.map((v,j)=>s[j]===s[j+1]?v:b[j]));Z+=w;M+=s[2]?-w:w;}
  let plus=a.map((v,j)=>v+b[j]),minus=a.map((v,j)=>v-b[j]);let PL=prod(plus.slice(0,2)),PR=prod(plus.slice(2)),ML=prod(minus.slice(0,2)),MR=prod(minus.slice(2));assert(M*(PL*PR+p*q*ML*MR)===Z*(p*ML*PR+q*MR*PL));
 }
}
console.log("PASS exact orientation bridges",cases,"assertions",ncheck)
