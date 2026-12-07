let checks=0;
const ck=(v,m)=>{if(!v)throw Error(m);checks++;};
const triples=[["012",5,0],["013",5,0],["014",5,0],["015",3,0],["023",1,3],["024",5,4],["025",1,5],["034",5,0],["035",4,5],["045",3,0]];
for(const q of [320000,640000]){
const m=20*q, s=q/10,T=28*m,n=32*m,L=q+s+1;
for(let R=0;R<6400;R++){
 const N=n+R, K=Math.floor(N/4), Tn=N-Math.floor(N/8), delta=R-Math.floor(R/8), qp=q-delta;
 ck(Tn===T+delta&&K===8*m+Math.floor(R/4),"residue thresholds");
 ck(2*(N-Tn)<=K,"reservation admits parity");
 ck(50*qp>=49*q&&3*((qp+1)*(qp+2)-L*(L+1)/2)>=q*q,"dimension slack");
 const D=(tri,c,e,o)=>N-o[e]-o.slice(0,e).reduce((v,a,i)=>v+(tri.includes(String(i))===c?2*a-N:0),0);
 for(const t of [0,s])for(const j of [0,s])for(const r of [L,3*qp+1]){
 if(r<L)continue;
 for(const e of [0,r]){
 const o=[N,T+q+s-r,m-q-t+e+R,15*m-q-j+r-e,20*m+q-s+t+j+R,0];
 ck(o.slice(1).every(x=>x<Tn)&&N-o[1]<Tn,"pair exclusion");
 ck(o.reduce((a,b)=>a+b,0)===3*N,"total degree");
 for(const [tri,x,y]of triples)ck(D(tri,false,x,o)+D(tri,true,y,o)>K,"triple exclusion");
 }}
}}
ck(1000n*640n**3n===2n*131072000000n,"strict decrement");
const p=1009, mod=x=>(x%p+p)%p, pow=(b,a)=>{let z=1;for(;a;a>>=1,b=mod(b*b))if(a&1)z=mod(z*b);return z;};
for(const q of [2,4,8,10]){
 const a=8*q,c=7*q, grid=[];
 for(let i=0;i<=q;i++)for(let j=0;j<=q-i;j++)grid.push([i,j],[a-i,c-j]);
 const B=Array.from({length:a+1},()=>Array(3*q+2).fill(0));
 for(let n=0;n<=a;n++){B[n][0]=1;for(let k=1;k<=Math.min(n,3*q+1);k++)B[n][k]=mod(B[n-1][k]+B[n-1][k-1]);}
 const piv=new Map();let gain=0, prev=0;
 for(let d=0;d<=3*q+1;d++){
 for(let e=0;e<=d;e++){
 const row=grid.map(([x,y])=>mod(B[x][e]*B[y][d-e]));
 for(let j=0;j<row.length;j++)if(row[j]){
 if(piv.has(j)){const v=piv.get(j),w=row[j];for(let k=j;k<row.length;k++)row[k]=mod(row[k]-v[k]*w);}
 else {const inv=pow(row[j],p-2);for(let k=j;k<row.length;k++)row[k]=mod(row[k]*inv);piv.set(j,row);break;}
 }}
 if(d>=q+Math.floor(q/10)+1 && piv.size>prev)gain++;
 prev=piv.size;
 }
 ck(piv.size===grid.length,"ordinary Taylor rows separate all support");
 ck(gain>=q/10,"ordinary high jets contribute");
}
console.log(checks+" exact finite assertions passed");
