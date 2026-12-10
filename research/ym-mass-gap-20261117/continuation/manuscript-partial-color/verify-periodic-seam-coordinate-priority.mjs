// Node >=18. Literal periodic Q8 plaquette words; inverse uses triangular recursions, not the forward evaluator.
const mul=(a,b)=>{
 const A=a&3,B=b&3;
 return (A^B)|(((a^b)&4)^(A&&B&&(A===B|| (B-A+3)%3!==1)?4:0));
};
const inv=a=>(a&3)?a^4:a;
const need=(x,m)=>{if(!x)throw Error(m)};
need(mul(1,2)===3&&mul(2,1)===7&&mul(3,1)===2,'Q8 convention');
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)need(mul(mul(a,b),c)===mul(a,mul(b,c)),'group law');
const vertices=s=>s.length ? vertices(s.slice(0,-1)).flatMap(v=>Array.from({length:s.at(-1)},(_,i)=>[...v,i])):[[]];
const move=(v,i,s)=>v.map((x,j)=>j===i?(x+1)%s[i]:x);
const ek=(v,i)=>v.join(',')+'|'+i;
const fk=(v,i,j)=>v.join(',')+'|'+Math.min(i,j)+':'+Math.max(i,j);
const root=s=>s.map(()=>0);
function tree(s){
 if(!s.length)return [];
 const d=s.length-1;
 return [...tree(s.slice(0,-1)).map(([v,i])=>[[...v,0],i]),
         ...vertices(s).filter(v=>v[d]<s[d]-1).map(v=>[v,d])];
}
function selected(s){
 if(s.length<=1)return [];
 const d=s.length-1,b=s.slice(0,-1),n=s[d]-1, out=selected(b).map(([a,i,j])=>[[...a,0],i,j]);
 for(const w of vertices(b))for(let i=0;i<d;i++)for(let t=0;t<n;t++)out.push([[...w,t],i,d]);
 for(const [w,i] of tree(b))out.push([[...w,n],d,i]);
 return out;
}
function edgeWord(s,[v,i,j]){return [[ek(v,i),1],[ek(move(v,i,s),j),1],[ek(move(v,j,s),i),-1],[ek(v,j),-1]]}
function restore(s,readF,hold){
 if(!s.length)return new Map();
 const d=s.length-1,b=s.slice(0,-1),n=s[d]-1, q=restore(b,(v,i,j)=>readF([...v,0],i,j),hold);
 const ans=new Map(), g=new Map([[ek(root(b),d),hold[d]]]);
 for(const w of vertices(b)){
  for(let i=0;i<d;i++){
   let u=q.get(ek(w,i)); need(u!==undefined,'base actual edge');
   for(let t=0;t<=n;t++){
    ans.set(ek([...w,t],i),u);
    if(t<n)u=mul(inv(readF([...w,t],i,d)),u);
   }
  }
 }
 for(const [w,i] of tree(b)){
  const pw=ek(w,d), cw=ek(move(w,i,b),d);
  need(g.has(pw)&&!g.has(cw),'tree order');
  const seam=readF([...w,n],d,i);
  g.set(cw,mul(inv(mul(seam,ans.get(ek([...w,n],i)))),g.get(pw)));
 }
 for(const w of vertices(b))for(let t=0;t<=n;t++)ans.set(ek([...w,t],d),t<n?0:g.get(ek(w,d)));
 return ans;
}
let exactWords=0, fixtures=0, rankChecks=0;
let prng=11437;const rnd=()=>{prng^=prng<<13;prng^=prng>>>17;prng^=prng<<5;return (prng>>>4)&7};
for(const s of [[3],[5],[3,4],[4,4],[3,3,4],[4,5,3],[3,3,3,3],[4,4,4,4],[3,4,3,5]]){
 const d=s.length, vs=vertices(s),V=vs.length, ts=new Set(tree(s).map(([v,i])=>ek(v,i))), sel=selected(s);
 need(ts.size===V-1,'maximal tree count');
 need(new Set(sel.map(a=>fk(...a))).size===sel.length&&sel.length===(d-1)*(V-1),'selected literal faces count');
 const holdAxes=s.map((l,i)=>ek(s.map((_,k)=>k===i?l-1:0),i));
 for(let trial=0;trial<64;trial++){
  const ref=new Map(vs.flatMap(v=>s.map((_,i)=>[ek(v,i),ts.has(ek(v,i))?0:rnd()])));
  const full=new Map(sel.map(p=>[fk(...p),[p[1],edgeWord(s,p).reduce((r,[k,power])=>mul(r,power===1?ref.get(k):inv(ref.get(k))),0)]]));
  const read=(v,i,j)=>{const [first,value]=full.get(fk(v,i,j));return i===first?value:inv(value)};
  const ans=restore(s,read,holdAxes.map(k=>ref.get(k)));
  need(ans.size===d*V,'all links');
  for(const [k,v] of ref){need(ans.get(k)===v,'noncommuting recovery '+s+' '+k);exactWords++;}
  fixtures++;
 }
 if(V<=81){
  // Independent cellular boundary rank over both a characteristic-two and an odd field.
  const all=vs.flatMap(v=>s.flatMap((_,i)=>s.slice(i+1).map((_,j)=>[v,i,i+1+j])));
  for(const p of [2,5]){
   const idx=new Map(vs.flatMap(v=>s.map((_,i)=>ek(v,i))).map((e,i)=>[e,i]));
   let basis=new Map();
   for(const f of all){
    let row=Array(d*V).fill(0);
    for(const [k,i] of edgeWord(s,f))row[idx.get(k)]=(p+row[idx.get(k)]+i)%p;
    for(let j=0;j<row.length;j++){
     const x=row[j]; if(!x)continue;
     if(!basis.has(j)){
      let h=1;while(h*x%p!==1)h++;
      basis.set(j,row.map(y=>y*h%p));break;
     }
     const r=basis.get(j);for(let i=j;i<r.length;i++)row[i]=(row[i]+p*p-x*r[i])%p;
    }
   }
   need(basis.size===sel.length,'cellular rank matches constructed faces');
   rankChecks++;
  }
 }
}
console.log(JSON.stringify({exactNoncommutingAssignments:fixtures,literalGaugeFixedLinkRecoveryChecks:exactWords,independentCellularRankChecks:rankChecks}));
