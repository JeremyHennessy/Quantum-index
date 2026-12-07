function feasible(n,o){let b=0;for(let i=0;i<6;i++){if(b<n-o[i])return false;b+=2*o[i]-n;}return b===0}
function pair(n,o,k){const T=n-Math.floor(k/2);for(let i=0;i<5;i++)for(let j=i+1;j<6;j++){if(o[i]<T||n-o[j]<T)continue;let p=0,ok=true;for(let v=0;v<j;v++){if(v>i&&p-(n-o[v])<T)ok=false;p+=2*o[v]-n;}if(ok)return true;}return false}
const masks=[];for(let a=1;a<5;a++)for(let b=a+1;b<6;b++)masks.push(1+(1<<a)+(1<<b));
function triples(n,o,K,mask){
 let states=new Map([[0,0]]),size=0;
 for(let i=0;i<6;i++){
  const next=new Map(),d=n-o[i],t=(mask>>i)&1;
  for(const [a,c] of states){const own=t?a:size-a,other=size-own;
   for(let l=Math.max(0,d-other);l<=Math.min(d,own);l++){
    const cost=c+d-l;if(cost>K)continue;
    const key=a+(t?o[i]-l:-(d-l));
    if(cost<(next.get(key)??Infinity))next.set(key,cost);
   }
  }
  states=next;size+=o[i]-d;if(!states.size)return false;
 }
 return states.has(0);
}
function direct(n){let r=0,d=0;const K=n>>2;
 for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=0;c<=n;c++){
  const v=2*n-a-b-c;if(v<0||v>n)continue;
  const o=[n,a,v,b,c,0];if(!feasible(n,o))continue;d++;
  if(pair(n,o,K)||masks.some(m=>triples(n,o,K,m)))r++;
 }
 return [r,d]
}
;
;
let checks=0;
const check=(x,m)=>{if(!x)throw Error(m);checks++};
const P=[[[0,1,2],[5,0],[0,24,2,0],26],[[0,1,3],[5,0],[-2,24,0,2],50],[[0,1,4],[5,0],[-2,96,-2,-2],58],[[0,1,5],[3,0],[-2,64,-2,-1],42],[[0,2,3],[1,3],[-1,36,-2,-1],15],[[0,2,4],[5,4],[0,36,-1,-1],18],[[0,2,5],[1,5],[-1,36,-2,0],31],[[0,3,4],[5,0],[0,40,-2,0],36],[[0,3,5],[4,5],[0,36,-1,-1],18],[[0,4,5],[3,0],[0,40,-2,-1],20]];
function d(n,o,side,v){
 let b=0;for(let i=0;i<v;i++)if(side(i))b+=2*o[i]-n;return n-o[v]-b;
}
for(const m of [1,2,3,4,8,16]){
 const n=32*m,T=28*m,K=8*m;
 for(let z=m;z<=2*m;z++)for(let w=14*m;w<=16*m;w++){
  const a=n-w,b=4*m-z,c=w+z-8*m,l=36*m-z-w;
  const Q=[[0,1,4*m],[2,4,z],[3,4,w-4*m],[3,5,4*m],[4,5,l]];
  const A=[...Q,[0,2,T],[1,2,b],[1,3,a],[1,5,c]];
  const B=[...Q,[1,2,T],[0,2,b],[0,3,a],[0,5,c]];
  const deg=(q,i)=>q.reduce((s,[x,y,k])=>s+((x===i||y===i)?k:0),0);
  const op=(q,i)=>q.reduce((s,[x,y,k])=>s+(x===i?k:0),0);
  const o=[n,T,z,w,l,0],target=[n,T-1,z+1,w,l,0];
  for(let i=0;i<6;i++)check(deg(A,i)===n&&deg(B,i)===n&&op(A,i)===o[i]&&op(B,i)===o[i],'degree/opening');
  check(A.every(x=>x[2]>0)&&B.every(x=>x[2]>0)&&T-b>0,'positive terms');
  check(feasible(n,target)&&!pair(n,target,K),'target and pair');
  for(const [S,v,q,M] of P){
   const inside=i=>S.includes(i),u=d(n,target,i=>!inside(i),v[0])+d(n,target,inside,v[1]);
   check(u===q[0]+q[1]*m+q[2]*z+q[3]*w&&u>=M*m&&u>K,'analytic triple certificate');
  }
  if(m<=4)check(masks.every(x=>!triples(n,target,K,x)),'exact independent graph DP');
 }
}
console.log(checks+' exact checks passed');
