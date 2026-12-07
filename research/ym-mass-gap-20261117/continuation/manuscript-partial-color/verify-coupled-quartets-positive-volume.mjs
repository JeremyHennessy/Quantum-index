let n=0;
const ck=(b,s)=>{if(!b)throw Error(s);n++;};
const tr=[["012",5,0],["013",5,0],["014",5,0],["015",3,0],["023",1,3],["024",5,4],["025",1,5],["034",5,0],["035",4,5],["045",3,0]];
for(const q of [10,20,30,100]){
const m=20*q,s=q/10,T=28*m,N=32*m,a=17*m+q,b=3*m,c=8*m;
const old=[N,T-1,m+1,15*m,20*m,0];
const score=([s,x,y],o)=>{
 const d=(side,end)=> {const correct=i=>s.includes(String(i))===side;
 ck(correct(end),"witness color");
 return N-o[end]-o.slice(0,end).reduce((v,u,i)=>v+(correct(i)?2*u-N:0),0);
 }; return d(false,x)+d(true,y);
};
for(const tri of tr)ck(score(tri,old)>=15*m,"reference margins");
for(let t=0;t<=s;t+=Math.max(1,Math.floor(s/3)))for(let j=0;j<=s;j+=Math.max(1,Math.floor(s/3))){
const ee=[[0,1,4*m-q-s],[0,4,s],[1,2,t],[1,4,s-t],[2,3,j],[2,4,m-q-t-j],[3,4,11*m-s+t],[3,5,4*m-q+s-t-j],[4,5,20*m+q-s+t+j]];
for(const [u,v] of [[0,0],[q,0],[0,q],[a,c],[a-q,c],[a,c-q]]){
 const deg=Array(6).fill(0);
 for(const [i,k,g] of ee.concat([[0,2,T+q-u-v],[1,2,b+u+v],[1,3,a-u],[0,3,u],[1,5,c-v],[0,5,v]])){
 ck(g>=0,"nonnegative");deg[i]+=g;deg[k]+=g;
 }
 ck(deg.every(x=>x===N),"degree");
 ck(Math.max(T+q-u-v,b+u+v)>=T,"tail reserve");
}
for(const r of [q+s+1,2*q,3*q+1])for(const e of [0,1,Math.floor(r/2),r]){
 const o=[N,T+q+s-r,m-q-t+e,15*m-q-j+r-e,20*m+q-s+t+j,0];
 ck(o.reduce((a,b)=>a+b,0)===3*N,"opening mass");
 ck(o[1]<T&&N-o[1]<T&&o.slice(1).every(y=>y<T),"pair margins");
 for(const trr of tr)ck(score(trr,o)>8*m,"triple margins");
 }}
}
const p=65521,mod=x=>(x%p+p)%p;
const pow=(b,a)=>{let v=1;for(;a;a>>=1,b=mod(b*b))if(a&1)v=mod(v*b);return v;};
for(const q of [2,3,5,10,20]){
 const a=7*q+1,c=6*q+1, d=a+c;
 const points=[];
 for(let i=0;i<=q;i++)for(let j=0;j<=q-i;j++){points.push([i,j],[a-i,c-j]);}
 const piv=new Map(),rankBy=[];
 for(let r=0;r<=3*q+1;r++){
 for(let v=0;v<=r;v++){
 const row=points.map(([x,y])=>mod(pow(x+y,r-v)*pow(mod(x-y),v)));
 for(let i=0;i<row.length;i++)if(row[i]){
 if(piv.has(i)){const a=row[i],b=piv.get(i);for(let j=i;j<row.length;j++)row[j]=mod(row[j]-a*b[j]);}
 else {const f=pow(row[i],p-2);for(let j=i;j<row.length;j++)row[j]=mod(row[j]*f);piv.set(i,row);break;}
 }}
 rankBy.push(piv.size);
 }
 ck(piv.size===points.length,"finite-field log jets separate tails");
 const L=q+Math.floor(q/10)+1;
 ck(points.length-rankBy[L-1]>=q*q/3,"finite high order dimensional headroom");
 ck(rankBy.filter((x,i)=>i>=L&&x>rankBy[i-1]).length>=q/10,"finite distinct orders");
}
console.log(n+" exact finite assertions passed");
