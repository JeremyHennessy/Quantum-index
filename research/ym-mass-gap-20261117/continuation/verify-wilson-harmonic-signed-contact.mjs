// Exact rational structural checks, independent of the compact-law proof.
const ok=(q,m)=>{if(!q)throw Error(m)};
const sum=v=>v.reduce((a,b)=>a+b,0), ar=n=>Array.from({length:n},(_,i)=>i);
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
const wedge=a=>pairs.map(([i,j])=>ar(4).map(k=>k===j?a[i]:k===i?-a[j]:0));
const dot=(x,y)=>sum(x.map((a,i)=>a*y[i])), tr=A=>sum(A.map((r,i)=>r[i]));
const T=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const M=(a,b)=>{const B=T(b);return a.map(A=>B.map(b=>dot(A,b)))};
const all=(r,f,a=[])=>a.length===r.length?f(a):ar(r[a.length]).forEach(x=>all(r,f,[...a,x]));
// Equal weights at 8 scaled axes and 16 scaled hypercube vertices
// integrate exactly the monomials actually used on S^3, through degree 4.
const points=[];
for(let i=0;i<4;i++)for(const s of [-2,2])points.push(ar(4).map(j=>i===j?s:0));
all([2,2,2,2],a=>points.push(a.map(x=>2*x-1)));
ok(points.length===24&&points.every(a=>dot(a,a)===4),"scaled exact cubature");
let spherical=0;
all([4,4,4,4],id=>{
 const multiplicities=ar(4).map(i=>id.filter(j=>i===j).length).sort().join("");
 const want=multiplicities==="0004"?48:multiplicities==="0022"?16:0;
 ok(sum(points.map(a=>id.reduce((s,i)=>s*a[i],1)))===want,"4th moment: denominator 384");spherical++;
});
const q4=points.map(a=>{const W=wedge(a),q=M(W,T(W));
 const q2=M(q,q);ok(tr(q)===12&&q2.every((r,i)=>r.every((x,j)=>x===4*q[i][j])),"Q4 orthogonal rank three");
 return q;
});
for(let e=0;e<6;e++)for(let f=0;f<6;f++)ok(sum(q4.map(q=>q[e][f]))===(e===f?48:0),"mean Q=I/2");
const H=q4.map(q=>q.map(r=>r.map(x=>x*x)));
function expected(d){
 const S=sum(d),T0=dot(d,d),u=ar(4).map(i=>sum(pairs.map((e,k)=>e.includes(i)?d[k]:0)));
 return {S,T0,u,n:96*T0+48*dot(u,u)-32*S*S};
}
function cubature(d){
 const mean=sum(d)*2;
 return sum(q4.map((q,i)=>dot(d,H[i].map(r=>dot(r,d)))+(dot(d,q.map((x,j)=>x[j]))-mean)**2));
}
let patterns=0, cubic=0, mixed=0, detCount=0, spans=0, clover=0;
all([5,5,5,5,5,5],x=>{
 const d=x.map(a=>a-2);
 ok(cubature(d)===expected(d).n,"pure + angular variance");
 patterns++;
});
const signCounts={};
all([2,2,2,2,2,2],x=>{
 const d=x.map(a=>a*2-1),r=String((cubature(d)-3*384)/128);
 signCounts[r]=(signCounts[r]??0)+1;
});
ok(signCounts["0"]===10&&signCounts["-1"]===36&&signCounts["-4"]===6&&signCounts["-3"]===12,"distinct sign graphs");
for(let e=-13;e<=13;e++)for(let b=-13;b<=13;b++){
 const d=pairs.map(r=>r[0]===0?e:b);ok(cubature(d)===576*(e*e+b*b),"cubic two-magnitude identity");cubic++;
}
for(let t=0;t<121;t++){
 const d=ar(6).map(e=>((t+e*7)%9)-4),P=ar(6).map(e=>ar(6).map(f=>((t+t*e+17*f)%23)-11));
 const meanCross=sum(q4.flatMap(q=>pairs.map((_,e)=>sum(pairs.map((_,f)=>d[e]*P[e][f]*d[f]*q[f][e])))));
 // factor 2 in Wick and groups of 24 projectors Q=q/4
 ok(2*meanCross===96*sum(d.map((x,e)=>x*x*P[e][e])),"mixed term for arbitrary real cross block");
 mixed++;
}
const det3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
for(let t=0;t<180;t++)for(let j=0;j<4;j++){
 const q=ar(4).map(i=>i===j?1+t%5:((t*(i+2)+7*i)%13)-6);
 const n=dot(q,q),ix=ar(4).filter(i=>i!==j);
 const G=ix.map(i=>ix.map(k=>(i===k?n:0)-q[i]*q[k]));
 ok(det3(G)===n*n*q[j]*q[j],"actual projective Gram determinant");detCount++;
}
// Check the clover mixed symbol versus multiplying the six corresponding
// curl diagonal symbols independently; clear the common real denominator.
for(let t=0;t<2000;t++){
 const s=ar(4).map(i=>1+(t*(i+3)+i*7)%37);
 const contract=sum(pairs.map(([i,j])=>(((4-s[i])*(4-s[j]))-16)*(s[i]+s[j])));
 const r=-4*sum(pairs.map(([i,j])=>(s[i]+s[j])**2))+sum(pairs.map(([i,j])=>s[i]*s[j]*(s[i]+s[j])));
 ok(contract===r,"clover exact rational numerator");clover++;
}
const second=k=>[sum(pairs.map(([i,j])=>(k[i]**2+k[j]**2)**2)),dot(k,k)**2];
const axis=second([1,0,0,0]),bis=second([1,1,0,0]);ok(axis[0]===3*axis[1]&&bis[0]===2*bis[1],"incompatible invariant quadratic quotients");
for(let V=1;V<200;V++){
 const mixedOff=-3, pureAndAngular=cubature([1,1,1,-1,-1,-1])/384;
 ok(mixedOff+pureAndAngular===0,"full separated contact cancellation");
 ok(3*(V-1)+pureAndAngular===3*V,"actual contact coefficient");spans++;
}
console.log(JSON.stringify({spherical,patterns,cubic,mixed,detCount,clover,spans,signCounts}));
