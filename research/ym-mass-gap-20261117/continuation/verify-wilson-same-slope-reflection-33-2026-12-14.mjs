// Exact support count and actual SU(2) reflected two-order contraction.
const ck=(b,s)=>{if(!b)throw Error(s);};
const yMax=8,E=[],cells=[];
const key=(y,z,d)=>[y,z,d].join(",");
for(let y=0;y<=yMax;y++)E.push(key(y,0,1));
for(let y=0;y<yMax;y++){E.push(key(y,0,0),key(y,1,0));cells.push([key(y,0,0),key(y,1,0),key(y,0,1),key(y+1,0,1)]);}
const xy=e=>{const [y,z,d]=e.split(",").map(Number);return [[y,z],[y+1-d,z+d]].map(v=>v.join(","));};
const sig=L=>[...L].sort().join(";");
const toggle=(S,x)=>{if(S.has(x))S.delete(x);else S.add(x);};
const all=new Map;
for(let m=0;m<256;m++){
 const S=new Set;
 for(let i=0;i<8;i++)if(m>>i&1)for(const e of cells[i])toggle(S,e);
 all.set(sig(S),S);
}
const vertices=[...new Set(E.flatMap(xy))],bit=new Map(vertices.map((p,i)=>[p,1<<i]));
const masks=E.map(e=>xy(e).reduce((s,p)=>s^bit.get(p),0));
const cut=Math.floor(E.length/2);
function halves(l,h){const A=new Map();for(let w=0;w<1<<(h-l);w++){
 let mask=0,S=[];for(let i=l;i<h;i++)if(w>>>(i-l)&1){mask^=masks[i];S.push(E[i]);}
 if(!A.has(mask))A.set(mask,[]);A.get(mask).push(S);
}return A;}
const L=halves(0,cut),R=halves(cut,E.length), other=new Set;
for(const [p,ls] of L)if(R.has(p))for(const a of ls)for(const b of R.get(p))other.add(sig([...a,...b]));
ck(other.size===256&&[...other].every(x=>all.has(x)),"independent all-even ladder parity");
let configs=0,spanning=0;
for(const S of all.values()){
 ck(S.size<=18,"unaccounted zero-chord case");
 if(S.size!==18)continue;spanning++;
 for(const v of vertices)ck([...S].filter(e=>xy(e).includes(v)).length===2,"not spanning degree 2");
 configs+=E.length-S.size;
}
ck(spanning===21&&configs===147,"reflected trace support");
// The 24 signed axes and hypercube half-corners reproduce Haar on S3
// through degree four. Use integer 2U coordinates to avoid roundoff.
const I=[0,1,2,3],Q=[];
for(const i of I)for(const v of [-2,2])Q.push(I.map(j=>i===j?v:0));
for(let j=0;j<16;j++)Q.push(I.map(i=>j>>i&1?1:-1));
const d=(i,j)=>i===j?1:0;
for(const i of I)for(const j of I){
 ck(Q.reduce((s,q)=>s+q[i]*q[j],0)===24*d(i,j),"Haar two");
 for(const k of I)for(const l of I)ck(Q.reduce((s,q)=>s+q[i]*q[j]*q[k]*q[l],0)===16*(d(i,j)*d(k,l)+d(i,k)*d(j,l)+d(i,l)*d(j,k)),"Haar four");
}
// Express all four order operators over 48; put their resolvent combination over 2016.
const P0=(i,j,k,l)=>3*d(i,j)*d(k,l);
const Pt=(i,j,k,l)=>2*(d(i,j)*d(k,l)+d(i,k)*d(j,l)+d(i,l)*d(j,k));
const Q0=(i,j,k,l)=>3*d(i,l)*d(j,k);
const K=(i,j,k,l)=>7*P0(i,j,k,l)+21*(Pt(i,j,k,l)-P0(i,j,k,l))-14*Q0(i,j,k,l)-6*(Pt(i,j,k,l)-Q0(i,j,k,l));
const cases=[[I.map(i=>I.map(j=>d(i,j))),-12]];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 cases.push([I.map(k=>I.map(l=>d(k,i)*d(l,j)-d(k,j)*d(l,i))),24]);
 cases.push([I.map(k=>I.map(l=>d(k,i)*d(l,j)+d(k,j)*d(l,i))),36]);
}
for(let i=1;i<4;i++)cases.push([I.map(k=>I.map(l=>d(k,i)*d(l,i)-d(k,0)*d(l,0))),36]);
for(const [X,c] of cases)for(const i of I)for(const j of I){
 const s=I.reduce((s,k)=>s+I.reduce((t,l)=>t+K(i,j,k,l)*X[k][l],0),0);ck(s===c*X[i][j],"exact reflection kernel isotype");
}
ck(cases.length===16&&(147*(-12+24+24+36))*4===21*2016,"same-slope positive trace");
console.log({ladderEven:all.size, independentEven:other.size,spanning,configs, exactIsotypeChecks:16*16, blockTrace:"1/28", reflectedTrace:"21/4", virtual:[27,31,36,40]});
