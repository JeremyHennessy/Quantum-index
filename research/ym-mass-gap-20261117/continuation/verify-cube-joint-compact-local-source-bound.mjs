let checks=0;
const eq=(x,why)=>{checks++;if(!x)throw Error(why)};
const key=(x,a)=>x.join(',')+':'+a;
function add(chain,k,v){const n=(chain.get(k)||0)+v;n?chain.set(k,n):chain.delete(k)}
function shift(x,a){const y=x.slice();y[a]++;return y;}
function path(x){
  const p=[],y=[0,0,0,0];
  for(let a=0;a<4;a++)for(let n=0;n<x[a];n++){p.push(a);y[a]++}
  return p;
}
function edges(p){
  let v=[0,0,0,0];const m=new Map();
  for(const a of p){add(m,key(v,a),1);v=shift(v,a)}
  return m;
}
for(const sides of [[2,2,2,2],[3,5,4,6],[7,3,2,9],[8,8,8,8],[4,9,6,11]]){
 let R=Math.max(...sides);
 for(let i=0;i<=sides[0];i++)for(let j=0;j<=sides[1];j++)for(let k=0;k<=sides[2];k++)for(let l=0;l<=sides[3];l++){
  const x=[i,j,k,l];
  for(let axis=0;axis<4;axis++)if(x[axis]<sides[axis]){
   const p=path(x);p.push(axis);
   const start=edges(p),want=edges(path(shift(x,axis))),sum=new Map();
   const faces=new Set();let t=p.length-1;
   while(t>0&&p[t-1]>axis){
    let a=p[t-1],s=[0,0,0,0];for(let b=0;b<t-1;b++)s[p[b]]++;
    const f=s.join(',')+'|'+a+'|'+axis;
    eq(!faces.has(f),'repeated elementary face');faces.add(f);
    add(sum,key(s,a),1);add(sum,key(shift(s,a),axis),1);
    add(sum,key(s,axis),-1);add(sum,key(shift(s,axis),a),-1);
    p[t]=a;p[t-1]=axis;t--;
   }
   eq(p.join()===path(shift(x,axis)).join(),'monotone path');
   eq(faces.size===x.slice(axis+1).reduce((a,b)=>a+b,0)&&faces.size<=3*R,'strip budget');
   for(const [a,b] of want)add(start,a,-b);
   eq(JSON.stringify([...start].sort())===JSON.stringify([...sum].sort()),'independent linear chain sum');
  }
 }
}
console.log(checks+" exact combinatorial checks");

