import assert from 'node:assert/strict';
const orientations=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)orientations.push([i,j]);
const zero=[0,0,0,0], R=([i,j],[k,l],x)=>{
 const n=x.reduce((s,a)=>s+a*a,0);
 const H=(a,b)=>(-2*(a===b)+8*x[a]*x[b]/n)/(4*Math.PI**2*n*n);
 return -(j===l)*H(i,k)+(j===k)*H(i,l)+(i===l)*H(j,k)-(i===k)*H(j,l);
};
const seed=i=>[i%2,(i+1)%2,(i+1)%3-1,(i%3)-1];
const neg=x=>x.map(a=>-a);
const bare=orientations.map((_,i)=>[i,zero,zero,1]);
const defect=orientations.flatMap((_,i)=>{
 const u=seed(i), v=seed(i+2);
 return [[i,u,v,.5],[i,neg(u),neg(v),.5],[i,zero,zero,-1]];
});
const matched=[...bare,...defect];
const cov=(X,Y,z)=>6*X.reduce((sum,[a,u,v,c])=>sum+Y.reduce((ss,[b,s,t,d])=>{
 const cart=(y,w)=>z.map((x,i)=>x+y[i]-w[i]);
 return ss+c*d*R(orientations[a],orientations[b],cart(u,s))*R(orientations[a],orientations[b],cart(v,t));
},0),0);
let checks=0;
for(const n of [16,24,32,48,64,96,128])for(const u of [[1,0,0,0],[0,1,0,0],[1,1,1,1],[1,-2,0,1],[2,1,1,0]]){
 const z=u.map(x=>x*n),d=Math.hypot(...z),c=36/Math.PI**4;
 assert(Math.abs(cov(bare,bare,z)*d**8-c)<1e-12);
 assert(Math.abs(cov(matched,matched,z)*d**8-c)<100/d**2);
 assert(Math.abs(cov(defect,bare,z)*d**10)<100);
 assert(Math.abs(cov(defect,defect,z)*d**12)<10000);
 checks+=4;
}
console.log({checks});

