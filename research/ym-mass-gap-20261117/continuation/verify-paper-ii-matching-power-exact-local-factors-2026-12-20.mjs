const pairs=a=>!a.length?[[]]:a.slice(1).flatMap(j=>pairs(a.filter(x=>x!==a[0]&&x!==j)).map(t=>[[a[0],j],...t]));
const M=pairs([0,1,2,3,4,5]); 
function stencil(p,J,K){
 const odd=p!==2,C=[[1,0,false]];
 for(let v=1;v<=Math.min(J,K);v++){const num=(p**v-p**(v-1)-(p===2&&v===1?1:0))/2;
 if(p===2&&v===1)C.push([C.length+1,v,true]);
 else for(let i=0;i<Math.min(3,num);i++) C.push([C.length+1,v,false]);}
 let rr=[];
 function shuffle(cnt,arr,v){if(arr.length===6){rr.push({v,a:M.map(P=>P.reduce((z,[i,j])=>z*(arr[i]+arr[j]===0?(odd?Math.sign(arr[i]):1):0),1)),arr});return;}
 for(const k of Object.keys(cnt))if(cnt[k]) {cnt[k]--;shuffle(cnt,[...arr,+k],v);cnt[k]++;}}
 function pick(i,left,cost,cnt){if(i===C.length){if(!left)shuffle(cnt,[],cost);return;}
 const [c,v,s]=C[i];
 for(let x=0;x<=left&&cost+x*v<=K;x++){if(x){if(s)cnt[0]=x*2;else {cnt[c]=x;cnt[-c]=x;}}pick(i+1,left-x,cost+x*v,cnt);if(s) delete cnt[0];else {delete cnt[c];delete cnt[-c];}}
 }
 pick(0,3,0,{});
 return rr;
}
function census(r,p,K){
 const ar=[...new Map(r.map(({a,v})=>[a.join(",")+"@"+v,{a,v}])).values()],M0=p**(K+1);
 let a=ar.map(({a,v})=>a.map(t=>t*p**v)),mod=(x,m)=>((x%m)+m)%m, m=M0,rank=0,out=[];
 for(let k=0;k<=K;k++){let u=0;
    for(;;){let hit; for(let i=rank;i<a.length&&!hit;i++)for(let j=rank;j<15;j++)if(mod(a[i][j],p)){hit=[i,j];break;}if(!hit)break;
       const [i,j]=hit;[a[rank],a[i]]=[a[i],a[rank]];
       for(let t=rank;t<a.length;t++) [a[t][rank],a[t][j]]=[a[t][j],a[t][rank]];
       const d=mod(a[rank][rank],m);let inv=1;while(mod(d*inv,m)!==1) inv++;
       for(let t=rank+1;t<a.length;t++){const h=mod(a[t][rank]*inv,m);for(let s=rank;s<15;s++)a[t][s]=mod(a[t][s]-h*a[rank][s],m);}
       rank++;u++;
    }
    out.push(u);for(let t=rank;t<a.length;t++)for(let s=rank;s<15;s++){if(mod(a[t][s],p))throw Error("non divisible");a[t][s]=mod(a[t][s],m)/p;}m/=p;
 }
 return out;
}

let checks=0;const T=(x,m)=>{if(!x)throw Error(m);checks++};
const pf=P=>{const a=P.flat();let k=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(a[i]>a[j])k++;return k%2?-1:1;};
const pfv=M.map(pf),bv=M.map((_,i)=>154>>i&1?-1:1);
for(const [p,j] of [[2,2],[2,3],[2,4],[3,2],[3,3],[5,1],[5,2],[7,1],[7,2],[11,1]]) {
 const K=3,D=p===3?3:2,s=stencil(p,j,K), expect=p===3?"5,9,0,1":"5,9,1,0";
 T(String(census(s,p,K))===expect,"normalized factor census");
 for(const {a,v} of s) if(v<D)T(a.reduce((z,t,i)=>z+t*(p===2?bv:pfv)[i],0)%p**(D-v)===0,"signed deletion");
 T(s.some(({a,v})=>v===D&&a.reduce((z,t,i)=>z+t*(p===2?bv:pfv)[i],0)%p),"divided Pfaffian witness");
}
function choose(n,k){let q=1n;for(let i=1;i<=k;i++)q=q*BigInt(n+1-i)/BigInt(i);return q;}
function valuation(a,p){p=BigInt(p);let v=0;while(a&&a%p===0n){v++;a/=p;}return v;}
for(const [p,m] of [[2,4],[2,8],[2,16],[3,9],[3,27],[5,5],[5,25],[7,7],[7,49],[11,11]]) {
 const big=BigInt(p),mod=big**4n,D=p===3?3:2,arr=Array.from({length:m+1},(_,i)=>choose(m,i)*(i%2?-1n:1n)), vv=arr.map(x=>valuation(x,p)),R=new Map();
 for(const [i,P] of M.entries())for(let x=0;x<=m;x++)for(let y=0;y<=m;y++)for(let z=0;z<=m;z++){
   if(vv[x]+vv[y]+vv[z]>3)continue;
   let ex=[];[x,y,z].forEach((l,j)=>{const [a,b]=P[j];ex[a]=l;ex[b]=m-l});
   let key=ex.join(",");if(!R.has(key))R.set(key,Array(15).fill(0n));R.get(key)[i]=arr[x]*arr[y]*arr[z];
 }
 let witness=false;
 for(const a of R.values()){
  let d=a.reduce((z,u,i)=>z+u*BigInt((p===2?bv:pfv)[i]),0n);
  T(d%big**BigInt(D)===0n,"actual signed sum divisibility");
  if(d%big**BigInt(D+1))witness=true;
 }
 T(witness,"raw coefficient gives exact order");
 const matrix=[...R.values()].map(a=>({v:0,a:a.map(x=>Number(x%mod))}));
 T(String(census(matrix,p,3))===(p===3?"5,9,0,1":"5,9,1,0"),"direct raw all 15 coefficient columns");
}
console.log(JSON.stringify({checks,stencilCases:10,directPolynomialCases:10}));
