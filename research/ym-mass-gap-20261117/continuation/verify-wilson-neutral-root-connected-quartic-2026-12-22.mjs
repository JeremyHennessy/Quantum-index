let n=0;const ok=x=>{if(!x)throw Error('at '+n);n++};
for(let L=6;L<=13;L++){
 const mod=x=>(x+L)%L,e=(v,i)=>v.map(mod).join(',')+':'+i;
 const shift=(v,i)=>v.map((x,j)=>x+Number(j===i));
 const face=(v,i,j)=>[e(v,i),e(v,j),e(shift(v,i),j),e(shift(v,j),i)];
 const active=new Set([...face([0,0,0],0,1),...face([-1,-1,0],0,1)]);
 const all=[],by=new Map();
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const f=face([x,y,z],i,j),id=all.push(f)-1;ok(new Set(f).size===4);for(const a of f){if(!by.has(a))by.set(a,[]);by.get(a).push(id)}
 }
 const hits=all.map((f,k)=>f.some(a=>active.has(a))?k:-1).filter(k=>k>=0);ok(hits.length<=32);
 const pairs=new Set();
 for(let id=0;id<all.length;id++){
  const near=new Map();for(const a of all[id])for(const k of by.get(a)){if(k!==id)near.set(k,(near.get(k)||0)+1);}
  ok(near.size<=12&&[...near.values()].every(x=>x===1));
  if(hits.includes(id))for(const k of near.keys())pairs.add([Math.min(k,id),Math.max(k,id)].join(','));
 }
 ok(pairs.size<=384);
}
for(let M=2;M<22;M++)for(let s=0;s<2*M-1;s++){
 const labels=[];for(let a=0;a<M;a++)for(let b=0;b<M;b++)if(a+b===s)labels.push([a,b]);
 for(let i=0;i<labels.length;i++)for(let j=0;j<i;j++)ok(labels[i][0]!==labels[j][0]&&labels[i][1]!==labels[j][1]);
}
console.log(n+' exact periodic face-incidence and additive-block checks');
