// Verify the fixed-edge ordered endpoint-pair count in four dimensions.
let checks=0,maxRat=0;
for(let h=2;h<=4;h++){
 const n=h**4, orderings=[[0,1,2,3],[3,2,1,0],[2,0,3,1],[1,2,0,3]];
 const vertices=Array.from({length:n},(_,x)=>Array.from({length:4},(_,i)=>Math.floor(x/h**i)%h));
 for(const order of orderings){
  const counts=Array(n*4).fill(0);
  for(const a of vertices)for(const b of vertices){
   const p=[...a];let idx=p.reduce((s,v,i)=>s+v*h**i,0);
   for(const i of order)while(p[i]!==b[i]){
    if(p[i]<b[i]){counts[4*idx+i]++;p[i]++;idx+=h**i;}
    else{p[i]--;idx-=h**i;counts[4*idx+i]++;}
   }
  }
  for(const m of counts){
   if(m>h**5)throw Error("ordered pair congestion");
   maxRat=Math.max(maxRat,m/h**5);checks++;
  }
 }
}
console.log(checks+" route congestion checks; largest ratio "+maxRat+".");
