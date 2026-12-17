// Exact local packet scaling, spectral cutoff, and chord-floor checks.
let n=0; const ok=x=>{if(!x)throw Error("assertion "+n);n++};
for(let L=3;L<=9;L++){
 const pos=(v,i)=>{const u=v.slice();u[i]=(u[i]+1)%L;return u};
 const lab=(v,i)=>v.join(',')+'|'+i;
 for(let D=1;D<=L;D++){
  const edges=new Map();let p=0;
  for(let x=0;x<D;x++)for(let y=0;y<D;y++)for(let z=0;z<D;z++)for(const [i,j] of [[0,1],[0,2],[1,2]]){
   p++;const v=[x,y,z],links=[lab(v,i),lab(v,j),lab(pos(v,i),j),lab(pos(v,j),i)];
   ok(new Set(links).size===4);
   for(const e of links)edges.set(e,1+(edges.get(e)||0));
  }
  ok(p===3*D**3);ok([...edges.values()].every(x=>x<=4));
  ok(edges.size<=4*p);ok([...edges.values()].reduce((a,b)=>a+b,0)===4*p);
 }
}
for(let d=2n;d<=85n;d++)for(let t=1n;t<=39n;t++){
 // Frequencies q/d with integer source masses. Compare exact normalized first/third
 // moment tail at L=t/d; then test pointwise floor of the *upper* bound for η<=L.
 const qs=[1n,3n,7n,d,d+3n],weights=[d,2n,3n,1n,4n];
 let m1=0n,m3=0n,hard=0n,lowMass=0n,lowFirst=0n;
 for(let i=0;i<qs.length;i++){
  const q=qs[i],w=weights[i];m1+=w*q;m3+=w*q**3n;
  if(q>t)hard+=w*q;
  else {lowMass+=w;lowFirst+=w*q;}
 }
 ok(hard*t*t<=m3);ok(lowFirst<=lowMass*t);ok(lowFirst+hard===m1);
 const D=d,eta=1n,upper=D*(D+eta),lower=D*(D+t);
 ok(t*upper>=eta*lower);
}
console.log(n+" exact assertions");
