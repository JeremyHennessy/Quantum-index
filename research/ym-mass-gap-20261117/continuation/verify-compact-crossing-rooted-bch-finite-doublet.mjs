import assert from 'node:assert/strict';
const d=209, inv=[[56,15,4,1],[15,60,16,4],[4,16,60,15],[1,4,15,56]];
for(let i=0;i<4;i++)for(let j=0;j<4;j++)
 assert.equal(4*inv[i][j]-(inv[i-1]?.[j]||0)-(inv[i+1]?.[j]||0),i===j?d:0);
const add=(a,b)=>a.map((z,i)=>z+b[i]), scale=(a,s)=>a.map(z=>z*s);
const unit=i=>Array.from({length:8},(_,k)=>k===i?d:0);
const H=inv.map(r=>[...r.map(i=>-i),...r]); // C^-1(y-x), times 209
const bottom=H.map(a=>scale(a,-1));
const vert=[...H.map((a,i)=>i?add(a,scale(H[i-1],-1)):a),scale(H[3],-1)];
const paths=vert.map((s,i)=>[...bottom.slice(0,i),s]);
const det=(a,b,c,i,j,k)=>a[i]*(b[j]*c[k]-b[k]*c[j])-a[j]*(b[i]*c[k]-b[k]*c[i])+a[k]*(b[i]*c[j]-b[j]*c[i]);
const triples=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)triples.push([i,j,k]);
const coeff=Array(triples.length).fill(0);
for(let f=0;f<4;f++){
 const word=[scale(unit(f),-1),...paths[f].slice().reverse().map(a=>scale(a,-1)),unit(4+f),...paths[f+1]];
 assert.deepEqual(word.reduce(add),H[f]);
 for(let i=0;i<word.length;i++)for(let j=i+1;j<word.length;j++)for(const [l,t] of triples.entries())
   coeff[l]-=det(H[f],word[i],word[j],...t);
}
const exact=Object.fromEntries(triples.map((t,i)=>[t.join(''),coeff[i]]));
const parity=a=>a.reduce((v,z,i)=>v+a.slice(i+1).filter(s=>s<z).length,0)%2?-1:1;
for(const t of triples){
 const ss=t.map(i=>(i+4)%8);
 assert.equal(exact[t.join('')],parity(ss)*exact[ss.sort((a,b)=>a-b).join('')]);
}
const g=(a,b)=>b?g(b,a%b):Math.abs(a);
const gcd=coeff.reduce(g,0);
const reduced=Object.fromEntries(Object.entries(exact).filter(([,v])=>v).map(([k,v])=>[k,v/gcd]));
const active=[];
for(let a=0;a<=7;a++)for(let b=0;b<=7;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3;d++){
 const occ=[a,b,c,d],delta=Math.abs(a-2)+Math.abs(b-2)+c+d;
 if(delta<=3 && delta%2===1 && c+d>0){
  // An odd invariant needs a determinant on at least three distinct vector modes.
  if(occ.filter(Boolean).length>=3)active.push(occ);
 }
}
assert.equal(active.length,30);
const plus=(a,b)=>a.map((x,i)=>x+b[i]);
const sc=(a,k)=>a.map(x=>k*x), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const e=(a,t)=>{const n=Math.sqrt(dot(a,a));return [Math.cos(t*n),sc(a,Math.sin(t*n)/n)]};
const pm=([a,u],[b,w])=>[a*b-dot(u,w),plus(plus(sc(w,a),sc(u,b)),cross(u,w))];
const lm=([a,u],t)=>{const n=Math.sqrt(dot(u,u));return sc(u,Math.atan2(n,a)/(n*t));};
let worst=0, checked=0;
for(let k=1;k<=96;k++){
 const word=Array.from({length:2+k%6},(_,i)=>[0,1,2].map(j=>Math.sin(19*k+23*i+11*j)));
 let L=[0,0,0],q=L,R=L;
 for(const w of word){
  R=plus(R,plus(cross(q,w),sc(plus(cross(L,cross(L,w)),cross(w,cross(w,L))),1/3)));
  q=plus(q,cross(L,w)); L=plus(L,w);
 }
 for(const t of [.005,.0025,.00125]){
    const u=lm(word.map(a=>e(a,t)).reduce(pm),t),v=lm(word.map(a=>e(a,-t)).reduce(pm),-t);
    const out=plus(sc(plus(u,v),.5),sc(L,-1));
    const err=plus(out,sc(R,-t*t)),ratio=Math.sqrt(dot(err,err))/t**4;
    assert(ratio<100); worst=Math.max(worst,ratio); checked++;
 }
}
assert.equal(gcd,209*209);
assert.equal(Object.keys(reduced).length,56);
assert.equal(reduced['012'],-4);
assert.equal(reduced['126'],56);
console.log({checked,worst,active, count:active.length, power:d**3,gcd,denom:d**3/gcd,nonzero:Object.keys(reduced).length,reduced});
