// Exact graph matching fixture for capped proper-partial charge witnesses.
const ok=(x,m)=>{if(!x)throw Error(m)};
let valid=0,subsets=0,matched=0,reuse=0;
for(let n=3;n<=5;n++){
 const e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);
 for(let mask=0;mask<(1<<e.length);mask++){
  const inc=Array.from({length:n},()=>[]);
  for(const [k,[v,w]] of e.entries())if(mask&(1<<k)){inc[v].push(k);inc[w].push(k)}
  for(let marks=1;marks<(1<<n);marks++){
   const vs=inc.map((_,i)=>i).filter(i=>marks&(1<<i));if(vs.some(i=>inc[i].length<2))continue;valid++;
   for(let x=1;x<(1<<vs.length);x++){
    const left=vs.filter((_,i)=>x&(1<<i));ok(new Set(left.flatMap(i=>inc[i])).size>=left.length,"Hall");subsets++;
   }
   const used=new Map;
   function visit(v,seen){for(const k of inc[v])if(!seen.has(k)){seen.add(k);if(!used.has(k)||visit(used.get(k),seen)){used.set(k,v);return true}}return false}
   ok(vs.every(v=>visit(v,new Set))&&used.size===vs.length,"distinct witnesses");matched++;
   if(vs.length>1&&e.some(([v,w],k)=>(mask&(1<<k))&&vs.includes(v)&&vs.includes(w)))reuse++;
  }
 }
}
console.log(JSON.stringify({validConfigurations:valid,hallSubsets:subsets,distinctMatchings:matched,sharedLinkFixtures:reuse}));
