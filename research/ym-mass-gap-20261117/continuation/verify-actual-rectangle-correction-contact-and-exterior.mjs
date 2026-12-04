// Rectangle support and exact rational affine averaging; not a Wilson simulation.
let count=0;function ck(x){if(!x)throw Error("check "+count);count++;}
const d=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===(i>>1)?(i%2?-1:1):0));
const v=x=>x.join(','), plus=(x,y)=>x.map((z,i)=>z+y[i]);
const e=(a,b)=>[v(a),v(b)].sort().join('|');
const path=(s,js)=>js.reduce((a,j)=>a.concat([plus(a.at(-1),d[j])]),[s]);
const edges=P=>P.slice(1).map((q,i)=>e(P[i],q));
for(const o of [[0,0,0,0],[4,-2,1,-3],[-6,10,3,2]])for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
 const p=2*i,q=2*j, mid=plus(o,d[p]), far=plus(mid,d[p]);
 const P=path(mid,[p^1,q,p,q^1]), Q=path(mid,[q,p,q^1,p^1]);
 const ep=e(o,plus(o,d[q])),eq=e(far,plus(far,d[q]));
 const ped=edges(P),qed=edges(Q);ck(ped[3]===qed[0]);ck(ped.includes(ep)&&!qed.includes(ep));ck(qed.includes(eq)&&!ped.includes(eq));
 const support=[];for(let k=0;k<8;k++)if((k>>1)!==j)support.push(path(o,[q,k,q^1,k^1]));
 ck(support.length===6);ck(support.every(P=>edges(P).includes(ep)&&!edges(P).includes(eq)));
 ck(support.every(P=>P.every(a=>Math.abs(a[3]-o[3])<=1)));
}
const A=[];for(const a of [-2,-1,0,1,2])for(const b of [-1,0,1])for(const c of [-1,0,1]){
 const n=BigInt(a*a+b*b+c*c); A.push([1n-n,BigInt(2*a),BigInt(2*b),BigInt(2*c),1n+n]);}
for(const p of A)for(const q of A)for(let r=0n;r<=8n;r++){
 const [a,x,y,z,k]=p,[b,u,v,w,l]=q;
 const m=a*b-x*u-y*v-z*w, d=k*l;
 const dp=3n*d-2n*b*k-2n*a*l+m, dn=3n*d-2n*b*k+2n*a*l-m;
 // Mean of P under arbitrary two-atom law with expectation (r/8) p.
 const actual=(8n+r)*dp+(8n-r)*dn;
 const predicted=16n*dp+2n*(8n-r)*(2n*a*l-m);
 ck(actual===predicted);
}
console.log(count+" exact incidence and affine averaging assertions passed");