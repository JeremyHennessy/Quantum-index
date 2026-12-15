let n=0;const ok=(x,m)=>{if(!x)throw Error(m);n++;};const D=[0,1,2,3];
for(const L of [8,16]){
 const V=L**4, coords=Array.from({length:V},(_,i)=>D.map(j=>Math.floor(i/L**j)%L));
 const s=x=>(x[0]+x[1]+x[3])%2?-1:1,u=x=>x[2]%2?-1:1;
 const edge=(x,i)=>i===0?s(x)*(8+6*u(x)):i===1||i===3?-s(x)*(4+3*u(x)):0;
 const mv=(x,i,d=1)=>x.map((a,j)=>i===j?(a+d+L)%L:a);
 const key=(x,i,j)=>x.join(',')+':'+i+j;
 const hit=x=>x[2]%2===0, isAffected=(x,i,j)=>hit(x)&&i===0&&(j===1||j===3);
 const A=new Set(coords.filter(hit).flatMap(x=>[key(x,0,1),key(x,0,3)]));
 const charge=new Map(), counts={0:0,6:0,12:0,42:0};
 for(const x of coords){
  if(hit(x)){
   const lo=x[1]%2?mv(x,2,-1):x;
   const cube=[key(lo,0,1),key(mv(lo,2),0,1),key(lo,0,2),key(mv(lo,1),0,2),key(lo,1,2),key(mv(lo,0),1,2)];
   ok(cube.filter(f=>A.has(f)).join()===key(x,0,1),'one exposed witness face');
   cube.forEach((f,i)=>{const c=(charge.get(f)||0)+1;charge.set(f,c);ok(c<=(i>=4?2:1),'guarded witness count');});
  }
  for(const i of D)for(const j of D.filter(k=>k>i)){
   const d=edge(mv(x,i),j)-edge(x,j)-edge(mv(x,j),i)+edge(x,i);
   ok(isAffected(x,i,j)?d===42*s(x):[0,6,12].includes(Math.abs(d)),'common twist cancels both actual faces');
   counts[Math.abs(d)]++;
  }
 }
 ok(counts[42]===V&&counts[12]===V&&counts[6]===3*V&&counts[0]===V,'literal action counts');
}
for(const L of [8,16,32])for(const a of D)for(const b of D)for(const c of D)for(const d of D){
 const x=[a,b,c,d].map(k=>2*Math.PI*k/8);
 const h=x.map(k=>[Math.cos(k)-1,Math.sin(k)]),aa=h.map(([r,i])=>r*r+i*i);
 const sum=h[1].map((r,i)=>r+h[3][i]);
 const bb=aa[0]+aa[1]+aa[3],m=aa[0]+(sum[0]**2+sum[1]**2)/2;
 const frac=(x)=>bb+x===0?0:m/(bb+x);
 ok((frac(aa[2])+frac(4-aa[2]))/2<=7/8+1e-12,'folded curl ceiling');
}
const psi=x=>2*Math.sin(x/2)**2;
for(const p of [1,2,5.99,6,7,7.9,7.999]){
 const x=.0001;ok(psi(7*x)>(p-1)*(3*psi(x)+psi(2*x)),'strict literal action witness');
}
for(let k=-1000;k<=1000;k++){const x=k*Math.PI/250;ok(psi(7*x)<=7*(3*psi(x)+psi(2*x))+3e-14,'all-amplitude endpoint limit');}
console.log(n+' geometry, curl and compact-action checks passed');