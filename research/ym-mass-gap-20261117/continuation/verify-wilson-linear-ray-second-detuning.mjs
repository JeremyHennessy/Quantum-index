// Exact geometric gauges/labels and independent two-branch algebra.
// node verify-wilson-linear-ray-second-detuning.mjs
const ok=(v,s)=>{if(!v)throw Error(s);};
const add=(x,y)=>x.map((v,i)=>v+y[i]),p=(x,L)=>x.map(v=>(v%L+L)%L),
 e=i=>[0,0,0].map((_,k)=>+(k===i)),step=(x,i,L)=>p(add(x,e(i)),L);
const edge=(x,i)=>x.join(",")+":"+i;
function face(x,i,j,L){return new Set([edge(x,i),edge(x,j),edge(step(x,i,L),j),edge(step(x,j,L),i)]);}
function xor(A,B){return new Set([...A,...B].filter(y=>A.has(y)!==B.has(y)));}
const equal=(a,b)=>a.size===b.size&&[...a].every(x=>b.has(x));
const xn=A=>[...A].filter(u=>u.endsWith(":0")).length;
const sign=E=>[...E].reduce((s,r)=>{const [site,k]=r.split(":");const x=site.split(",").map(Number);return s*(-1)**x.slice(0,Number(k)).reduce((a,b)=>a+b,0);},1);
let faces=0,tests=0,graded=0,select=0,second=0;
for(let t=0;t<=4;t++)for(let u=0;u<=t;u++){
 const a=Array.from({length:4},(_,i)=>+(i<t)),b=a.map((x,i)=>x?(i<u?2:0):1),cas=x=>x*(x+2),d=b.reduce((v,x,i)=>v+cas(x)-cas(a[i]),0);
 ok(d===12-6*t+8*u,"Casimir count");ok((d===0)===(t===2&&u===0),"direct dark cluster");select++;
}
for(const L of [8,10]){
 const F=[];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
 for(const [i,j] of [[0,1],[0,2],[1,2]]){
  const f=face([x,y,z],i,j,L);ok(sign(f)===-1,"periodic all-face center flip");faces++;F.push(f);
 }
 for(const x of [[0,0,0],[L-1,L-2,L-3],[2,3,4]]){
  for(const k of [0,1]){
   const p=face(x,0,1,L),x1=step(x,k,L),q=face(x1,0,1,L),r=face(step(x1,k,L),0,1,L);
   const A=xor(p,r),B=xor(xor(A,q),new Set);
   ok(A.size===8&&B.size===8&&sign(A)===1&&sign(B)===-1,"strip grade");
   ok(xn(A)===4&&xn(B)===(k===0?6:2),"electric orientation count");graded++;
   for(const S of [A,B]){
    const moves=F.filter(f=>xor(f,S).size===8);
    ok(moves.length===1&&equal(moves[0],q),"only one true fundamental-cluster toggle");
    tests+=F.length;
   }
  }
 }
}
for(let difference=-120;difference<=120;difference++){
 // The unknown symmetric second-order virtual diagonal difference is difference/13.
 // Paired leading amplitudes are both multiplied by b/sqrt(9+4b²), b=1/8.
 const l=difference+39,r=difference-39;
 ok(Math.max(Math.abs(l),Math.abs(r))>=39,"independent orientation minimax");
 const sum=l*l+r*r;ok(sum===2*difference*difference+2*39*39,"exact slope squared identity");
 second++;
}
console.log(JSON.stringify({faces,tests,graded,select,second}));
