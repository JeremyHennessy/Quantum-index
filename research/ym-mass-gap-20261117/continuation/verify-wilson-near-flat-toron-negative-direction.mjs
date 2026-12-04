import assert from 'node:assert/strict';
const B=2*Math.PI;
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const bar=([a,b,c,d])=>[a,-b,-c,-d];
const add=(u,v)=>u.map((x,i)=>x+v[i]);
const scale=(q,c)=>q.map(x=>c*x);
const one=[1,0,0,0],zero=[0,0,0,0];
const pw=phi=>[Math.cos(phi),Math.sin(phi),0,0];
const product=(u,v)=>[mul(u[0],v[0]),add(mul(u[1],v[0]),mul(u[0],v[1])),add(add(mul(u[2],v[0]),scale(mul(u[1],v[1]),2)),mul(u[0],v[2]))];
const wave=(x,y)=>{
 let re=0,im=0;
 for(let n=-8;n<=8;n++){
  const a=Math.exp(-B*(x+n)**2),p=2*B*n*y;
  re+=a*Math.cos(p);im+=a*Math.sin(p);
 }
 return [re,im];
};
let checks=0;
for(let j=0;j<=80;j++){
 const x=j/80,y=((53*j)%83)/83,g=wave(x,y),h=wave(x+1,y),phi=-2*B*y;
 assert.ok(Math.hypot(h[0]-(Math.cos(phi)*g[0]-Math.sin(phi)*g[1]),h[1]-(Math.sin(phi)*g[0]+Math.cos(phi)*g[1]))<1e-12);checks++;
}
function hess(L,t){
 const links=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>{
  const x=i/L,y=j/L,[re,im]=wave(x,y);
  const x1=[0,0,re/L,im/L],x2=[0,0,im/L,-re/L];
  return [[x1,i===L-1?pw(-B*y):one],[x2,pw(B*x/L)]].map(([X,U])=>{
    const r=Math.hypot(...X),g=r===0?one:add([Math.cos(t*r),0,0,0],scale(X,Math.sin(t*r)/r));
    const value=mul(g,U);
    return [value,mul(X,value),scale(value,-r*r)];
  });
 }));
 let sum=0;
 for(let i=0;i<L;i++)for(let j=0;j<L;j++){
  const u=product(product(product(links[i][j][0],links[(i+1)%L][j][1]),links[i][(j+1)%L][0].map(bar)),links[i][j][1].map(bar));
  sum-=u[2][0]*L*L;
 }
 return sum;
}
let rows=[];
for(const L of [8,12,24,48]){
 const values=[-0.1,0,0.1].map(t=>hess(L,t));
 assert.ok(values.every(v=>v<-8));checks++;
 rows.push(values[1]);
 console.log(L,values);
}
assert.ok(Math.abs(rows[3]+4*Math.PI)<0.25);checks++;
assert.ok(Math.abs(rows[3]+4*Math.PI)<Math.abs(rows[0]+4*Math.PI));checks++;
console.log(checks+" numerical seam and Hessian checks passed.");
