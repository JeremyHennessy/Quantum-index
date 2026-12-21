const N=[[1n,2n,2n],[2n,1n,-2n]], D=[1n,4n,9n];
const scale=k=>N.map(a=>N.map(b=>a.reduce((s,n,i)=>s+n*b[i]*(36n/D[i])**BigInt(k),0n)));
const A=scale(1), C=scale(2);
const req=(b,l)=>{if(!b)throw new Error(l);};
req(JSON.stringify(scale(0),(_,x)=>typeof x==="bigint"?x.toString():x)==='[["9","0"],["0","9"]]','rows');
req(A[0][0]===88n&&A[0][1]===74n&&A[1][1]===169n,'M2');
req(C[0][0]===1684n&&C[0][1]===2690n&&C[1][1]===5329n,'M3');
const comm=A[0][0]*C[0][1]+A[0][1]*C[1][1]-C[0][0]*A[0][1]-C[0][1]*A[1][1];
req(comm===51840n,'commutator');
const df=D.map(Number), B=N.map(row=>row.map((n,i)=>Number(n)*Math.sqrt(df[i])/3));
const M=x=>B.map(a=>B.map(b=>a.reduce((s,z,i)=>s+z*b[i]/(df[i]-x),0)));
function states(g){
 return [0,1].map(k=>{
   let x=-g*g;
   for(let i=0;i<60;i++){
    const [[a,b],[,d]]=M(x), r=Math.hypot(a-d,2*b);
    x=-g*g*(a+d+(k===0?r:-r))/2;
   }
   const [[a,b],[,d]]=M(x), angle=Math.atan2(2*b,a-d)/2;
   const p=k===0?[Math.cos(angle),Math.sin(angle)]:[-Math.sin(angle),Math.cos(angle)];
   const q=df.map((d,i)=>-g*(B[0][i]*p[0]+B[1][i]*p[1])/(d-x));
   const norm=Math.hypot(...p,...q);
   return {x,p:p.map(z=>z/norm),q:q.map(z=>z/norm)};
 });
}
const gap=Math.hypot(Number(A[0][0]-A[1][1]),2*Number(A[0][1]))/324;
const off=Math.abs(Number(comm))/(324*11664*gap);
const expectation=4*off;
const rs=[];
for(const g of [.15,.1,.07,.05,.035,.025]){
 const [lo,hi]=states(g), w=hi.x-lo.x;
 req(w>0,'ordered');
 const v=B.reduce((s,r,i)=>s+r.reduce((t,z,j)=>t+z*(lo.p[i]*hi.q[j]+hi.p[i]*lo.q[j]),0),0);
 const z=Math.abs(2*g*v)/g**6;
 rs.push([g,w/g**4,z]);
}
req(Math.abs(rs.at(-1)[1]/gap-1)<.005,'gap limit');
req(Math.abs(rs.at(-1)[2]/expectation-1)<.005,'source limit');
console.log(JSON.stringify({comm:String(comm),gap,expectation,rs}));
