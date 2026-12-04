// Exact incidence + finite-quaternion verification; no replacement of analytic SU(2) transfer.
let count=0;
const o=[0,0,0],t=[1,1,1], d=[[1,0,0],[0,1,0],[0,0,1]];
const add=(a,b)=>a.map((x,i)=>x+b[i]), side=6;
const k=a=>a.map(x=>(x+side)%side).join(",");
const edge=(a,b)=>[k(a),k(b)].sort().join(":");
const edges=points=>points.slice(1).map((w,j)=>edge(points[j],w));
const face=(a,i,j)=>{const b=add(a,d[i]),c=add(a,d[j]);return edges([a,b,add(b,d[j]),c,a]);};
const xor=(a,b)=>[...a.filter(x=>!b.includes(x)),...b.filter(x=>!a.includes(x))].sort().join(";");
const set=(order)=>{const path=[o];for(const i of order)path.push(add(path.at(-1),d[i]));
return edges([...path,[2,1,1],[2,1,2],[1,1,2],[0,1,2],[-1,1,2],[-1,0,2],[-1,0,1],[-1,0,0],o]);};
const A=set([0,1,2]), B=set([1,0,2]), C=set([0,2,1]), p=face(o,0,1),q=face(d[0],1,2);
if([A,B,C].some(s=>s.length!==12||new Set(s).size!==12))throw Error("loop");
if(xor(A,B)!==xor(p,[])||xor(A,C)!==xor(q,[])||B.filter(e=>q.includes(e)).length!==1)throw Error("channel");
const faces=[];for(let a=0;a<side;a++)for(let b=0;b<side;b++)for(let c=0;c<side;c++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)faces.push(face([a,b,c],i,j));
let pairs=0;
for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++){
 if(xor(faces[i],faces[j])===xor(B,C))pairs++;
 count++;
}
if(pairs!==1)throw Error("false path");
const G=[1,2,3,4,-1,-2,-3,-4];
// 1,i,j,k and their negatives. Real character is twice the scalar coordinate.
const tab=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
const mul=(x,y)=>Math.sign(x)*Math.sign(y)*tab[Math.abs(x)-1][Math.abs(y)-1];
const inv=x=>Math.abs(x)===1?x:-x,tr=x=>Math.abs(x)===1?2*x:0;
let num=0;
for(const a of G)for(const b of G)for(const c of G){
 num+=tr(mul(a,inv(c)))*tr(mul(b,inv(c)))*tr(mul(a,inv(b)));count++;
}
if(num*2!==G.length**3)throw Error("recoupling");
console.log(count+" exact incidence and quaternion moment checks");
