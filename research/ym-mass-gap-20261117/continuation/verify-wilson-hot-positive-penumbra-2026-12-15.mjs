// node verify-wilson-hot-positive-penumbra-2026-12-15.mjs
const ck=(v,s)=>{if(!v)throw Error(s)}, e=[[1,0,0],[0,1,0],[0,0,1]],add=(v,w)=>v.map((x,i)=>x+w[i]),neg=v=>v.map(x=>-x);
let geometry=0,frequency=0,variance=0,influence=0,axes=0;
const id=(v,n,L)=>v.map(i=>(i+L)%L).join(",")+":"+n;
function square(v,i,bool){
 const w=add(v,bool);
 const j=bool.findIndex(x=>x!==0);
 return [id(v,i,L0),id(w,i,L0),id(bool[j]>0?v:w,j,L0),id(add(bool[j]>0?v:w,e[i]),j,L0)]
}
let L0=8;
for(const L of [8,12,16,28]){L0=L;for(const a of [[0,1,2],[0,2,1],[1,2,0]])for(const o of [[0,0,0],[L-1,0,L-1],[L-1,L-1,L-1]]){
 const [i,j,k]=a, face=square(o,i,e[j]), loops=[];
 for(const [v,d,out] of [[o,i,neg(e[j])],[add(o,e[j]),i,e[j]],[o,j,neg(e[i])],[add(o,e[i]),j,e[i]]])
   for(const u of [e[k],neg(e[k]),out])loops.push(square(v,d,u));
 for(const [m,x] of loops.entries()){
   ck(x.filter(y=>face.includes(y)).length===1,"only target edge");
   ck(!loops.some((y,n)=>n!==m&&y.includes(x[1])),"private opposite edge");
   geometry++;
 }
}}
for(const j of [0,1,2,3,4,5,6,7]){
 const d=2**(-j-5),r=[1,4+d*.37,2,3]; const F=[];
 for(let a=0;a<16;a++)F.push(r.reduce((s,x,k)=>s+2*x*((a>>k)&1?1:-1),0));
 ck(F.filter(t=>Math.abs(t)<.5).length===2,"simple pair");ck(F.some(t=>t>.7*d&&t<.8*d),"positive slice");frequency++;
}
for(let j=0;j<21;j++){
 const th=j*.03, cs=Math.cos(th),ss=Math.sin(th);
 // The three directions e1, e2, rotated(e3) give a direct inverse.
 const x=.3,y=-.7,z=.2; const c=z/cs;
 ck(Math.abs((x-ss*c)+ss*c-x)<1e-14&&Math.abs(cs*c-z)<1e-14&&Math.abs(y)<1,"axis right inverse");axes++;
}
// Exact finite Gibbs dual: if two face characters differ, some free edge annihilates the product.
const masks=[15,23,43],par=(state,subset)=>{let n=0;for(let k=0;k<6;k++)n^=(state>>k&1)&&(subset>>k&1)?1:0;return n?-1:1};
for(const z of [0,.003,.015,.04,.07])for(const q of masks){
 const ww=Array.from({length:64},(_,s)=>Math.exp(z*(.5*par(s,15)-.4*par(s,23)+.7*par(s,43))));
 const norm=ww.reduce((a,b)=>a+b,0);
 for(const p of [0,...masks]){
   let v=0;
   for(let s=0;s<64;s++){
     let den=0;for(let t=0;t<64;t++)if((t&~q)===(s&~q))den+=ww[t];
     const rel=16*ww[s]/den;v+=ww[s]*par(s,q)*par(s,p)/(rel*norm);
   }
   ck(Math.abs(v-(p===q?1:0))<1e-13,"dual sign identity");variance++;
 }
}
for(const s of [.01,.1,.5,1,3,8,16,50]){
 let m=0;for(let r=0;r<1000;r++)m+=(r+1)**2*Math.min(2,s*s*Math.exp(2*s-r));
 ck(m<250*s*s*(1+s)**3,"cone row bound");influence++;
}
console.log(JSON.stringify({geometry,frequency,variance,influence,axes}));
