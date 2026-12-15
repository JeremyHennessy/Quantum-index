let n=0;const ok=(x,why)=>{if(!x)throw Error(why);n++;};
const D=[0,1,2];
const E=(v,i)=>v.join(',')+':'+i;
for(const L of [8,12]){
 const mv=(v,i,delta=1)=>v.map((x,j)=>j===i?(x+delta+L)%L:x);
 const sq=(v,i,j)=>[E(v,i),E(mv(v,i),j),E(mv(v,j),i),E(v,j)];
 const p=sq([0,0,0],0,1),q=sq([1,0,0],0,1),protectedEdges=new Set([...p,...q]);
 ok(protectedEdges.size===7&&p[1]===q[3],"adjacent face orientation");
 function out(e,k){const [a,d]=e.split(':'),v=a.split(',').map(Number);return [sq(v,+d,k),sq(mv(v,k,-1),+d,k)];}
 for(const e of protectedEdges)ok(out(e,2).every(W=>W.filter(v=>protectedEdges.has(v)).length===1),"private protected-edge witness");
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(const i of D)for(const j of D.filter(v=>v>i)){
  const a=[x,y,z],R=sq(a,i,j);
  if(R.every(e=>p.includes(e))||R.every(e=>q.includes(e)))continue;
  const k=D.find(v=>v!==i&&v!==j);
  ok(R.some(e=>!protectedEdges.has(e)&&out(e,k).some(W=>W.filter(f=>R.includes(f)).length===1&&W.every(f=>!protectedEdges.has(f)))),"global isolation witness");
 }
}
const signs=[1,1,-1,-1];
for(const u of [[1,4,2,3],[6,5,7,4]]){
 const zero=[];
 for(let k=0;k<16;k++){const s=D.concat(3).map(i=>(k>>i)&1?1:-1);if(u.reduce((a,x,i)=>a+x*s[i],0)===0)zero.push(s.join());}
 ok(zero.length===2&&zero.includes(signs.join()),'exactly one pair per face');
}
const force=([x,y,u,v])=>[u,v,-8*Math.sin(x)+2*Math.sin(y),2*Math.sin(x)-8*Math.sin(y)];
const add=(a,b,x)=>a.map((v,i)=>v+x*b[i]);
const integrate=(a,time,N)=>{const d=time/N;for(let j=0;j<N;j++){
 const p=force(a),q=force(add(a,p,d/2)),r=force(add(a,q,d/2)),s=force(add(a,r,d));
 a=a.map((v,i)=>v+d*(p[i]+2*q[i]+2*r[i]+s[i])/6);
}return a;};
for(const s of [1,-1]){
 const k=s===1?6:10;
 for(const d of [.0001,.01,.1]){
  const x=integrate([0,0,d,s*d],.4,800);
  ok(Math.abs(x[1]-s*x[0])<1e-11&&Math.abs(x[3]-s*x[2])<1e-11,'exact invariant diagonal');
  const predicted=d*Math.sin(Math.sqrt(k)*.4)/Math.sqrt(k);
  ok(Math.abs(predicted-x[0])<.2*d**3,'mode-split harmonic limit');
 }
}
const e=(x)=>x[2]**2/2-8*Math.cos(x[0]), initial=[0,Math.PI/2,1,0];
ok((e(integrate(initial,.001,200))-e(initial))/.001>1.9,'individual-mode energy exchange');
console.log(n+" exact layout and dynamical controls passed");