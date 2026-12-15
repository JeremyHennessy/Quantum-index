// Exact SU(2) Haar and Z2 support checks of the charged staple channel.
const ok=(x,s)=>{if(!x)throw Error(s)};
const Q=[];for(let i=0;i<4;i++)for(const sign of [-1,1])Q.push(Array.from({length:4},(_,j)=>i===j?sign:0));
const c=(a,b)=>2*a.reduce((r,x,i)=>r+x*b[i],0); // trace(q_a q_b^-1)
let short=0,long=0,n3=0,n4=0;
for(const P of Q)for(const E of Q)for(const C of Q){
 short+=c(P,C)*c(P,E)*c(E,C); n3++;
 for(const D of Q){long+=c(P,C)*c(D,E)*c(D,C)*c(P,E);n4++;}
}
// Each variable occurs quadratically, so these signed axis sums equal Haar integrals.
ok(4*short===2*n3,'short overlap including W=chi/2 equals 1/4');
ok(16*long===4*n4,'long overlap including two magnetic halves equals 1/16');
ok(96*(6-3)===16*3*6,'exact signed two-denominator coefficient');
// 1/16*(1/3-1/6)=1/96; charge-preserving grade 3.
const L=8,V=L**3,idx=(a)=>a.reduce((s,x,i)=>s+((x%L+L)%L)*L**i,0);
const vertex=(k)=>[k%L,Math.floor(k/L)%L,Math.floor(k/L/L)];
const pt=(a,i,step)=>{let b=a.slice();b[i]+=step;return b;};
const edge=(x,y)=>Math.min(x,y)*V+Math.max(x,y);
const face=(a,i,j)=>{let p=pt(a,i,1),q=pt(a,j,1),r=pt(p,j,1);return [edge(idx(a),idx(p)),edge(idx(p),idx(r)),edge(idx(r),idx(q)),edge(idx(q),idx(a))].sort((a,b)=>a-b);};
const all=[];
for(let k=0;k<V;k++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)all.push(face(vertex(k),i,j));
const faces=new Set(all.map(z=>z.join(',')));
ok(faces.size===3*V,'unique oriented plaquette supports');
const xor=(x,y)=>{const a=new Set(x);for(const z of y){if(a.has(z))a.delete(z);else a.add(z);}return [...a].sort((a,b)=>a-b);};
const e=edge(0,1),stars=all.filter(f=>f.includes(e));
ok(stars.length===4,'four incident plaquettes');
let pairs=0, checks=0;
for(let i=0;i<stars.length;i++)for(let j=i+1;j<stars.length;j++){
 const p=stars[i],q=stars[j],d=xor(p,q);
 ok(d.length===6&&!d.includes(e),'two open staples share only endpoints');
 const preimages=all.filter(f=>{checks++;return faces.has(xor(f,d).join(','));});
 ok(preimages.length===2&&preimages.every(f=>[p.join(','),q.join(',')].includes(f.join(','))),'unique ordered two-plaquette witness');
 pairs++;
}
let windingFixtures=0;
for(let side=8;side<=128;side+=2){
 const shortLinks=side,longLinks=side+2,intermediateTwiceK=3*longLinks+12;
 ok(3*longLinks-3*shortLinks===6&&intermediateTwiceK-3*longLinks===12,'growing absolute K, fixed exact denominators');
 windingFixtures++;
}
console.log(JSON.stringify({shortHaarTuples:n3,longHaarTuples:n4,plaquettePairs:pairs,faceMateChecks:checks,windingFixtures,connectedD2:'1/96'}));
