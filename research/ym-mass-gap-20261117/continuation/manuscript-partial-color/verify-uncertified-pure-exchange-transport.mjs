const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const edge=(a,b)=>E.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b));
const ck=(x,m)=>{if(!x)throw Error(m)};
function serve(o,a,b,T){
 const n=o[0],u=o.slice(),v=o.map(z=>n-z);
 if(u[a]<T||v[b]<T)return false;
 u[a]-=T;v[b]-=T;
 let have=0;for(let i=0;i<6;i++){if(have<v[i])return false;have+=u[i]-v[i];}return have===0;
}
let inputs=0,jets=0,actualReservations=0,counts={outer:{},inner:{}},gradeClasses={};
for(const n of [8,16,17,18,20,24,25,28,32])for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++){
 const Q=[a,b,c,d], e=Q.map((x,i)=>Q.slice(i+1).map(y=>[x,y])).flat(), rest=[0,1,2,3,4,5].filter(z=>!Q.includes(z));
 const K=Math.floor(n/4),k=Math.floor(K/2),T=n-k;
 const g=Array(15).fill(0),rem=Array(6).fill(0);
 for(let delta=k+1;delta<=2*k;delta++){
  const m=n-delta,h=delta-k;
  for(const v of Q)rem[v]=delta;
  function inside(i){
   if(i<6){const [v,w]=e[i],j=edge(v,w);for(let z=0;z<=Math.min(rem[v],rem[w]);z++){g[j]=z;rem[v]-=z;rem[w]-=z;inside(i+1);rem[v]+=z;rem[w]+=z;}return;}
   if(g[edge(a,b)]>=h||g[edge(c,d)]>=h)return;
   const p=g[edge(a,c)];if(p<h)return;
   const os=[['outer',g[edge(a,d)]],['inner',g[edge(b,c)]]].filter(([,q])=>q>=h);
   if(os.length===0)return;
   const half=Q.reduce((s,x)=>s+rem[x],0)/2;
   function outside(z,hLeft){
    if(z<4){const v=Q[z];for(let x=0;x<=Math.min(hLeft,rem[v]);x++){
     g[edge(v,rest[0])]=x;g[edge(v,rest[1])]=rem[v]-x;outside(z+1,hLeft-x);
    }return}
    if(hLeft)return;
    g[edge(...rest)]=n-half;
    for(const [kind,q] of os){
     inputs++;gradeClasses[n]=(gradeClasses[n]??0)+1;
     for(let r=0;r<=p+q-2*h+1;r++){
      jets++;
      const X=g.slice();
      for(const [i,j] of [[a,b],[c,d]])X[edge(i,j)]+=r;
      for(const [i,j] of [[a,d],[b,c]])X[edge(i,j)]+=m-r;
      const o=Array(6).fill(0);E.forEach(([i],j)=>o[i]+=X[j]);
      let ans,opposite;
      if(kind==='outer'){
       opposite=c;
       if(rest[0]>c&&p+g[edge(b,c)]>=k+1)ans=[a,c];else ans=[a,d];
      }else{
       opposite=b;
       if(rest[1]<b&&q+g[edge(b,d)]>=k+1)ans=[b,c];else ans=[a,c];
      }
      ck(serve(o,...ans,T),"stated witness fails: "+JSON.stringify([n,Q,g,kind,r,ans,o]));
      ck(serve(o.slice().reverse().map(z=>n-z),5-ans[1],5-ans[0],T),"reversed witness");
      const place=rest[0]<opposite&&rest[1]>opposite?'straddle':rest[0]>opposite?'both-right':'both-left';
      const key=place+(ans[1]===c&&kind==='outer'||ans[0]===b&&kind==='inner'?'-alternate':'-base');
      counts[kind][key]=(counts[kind][key]??0)+1;
      actualReservations+=2;
     }
    }
   }outside(0,half);
  }inside(0);
 }
}
console.log({inputs,jets,actualReservations,counts,gradeClasses});
