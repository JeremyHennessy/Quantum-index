let checks=0;function ck(x,m=''){checks++;if(!x)throw Error(m+" "+checks)}
function geom(L){let used=new Map(),selected=new Set(),min=Infinity;function edge(x,y,z,dir){return (((x%L+L)%L)*L*L+((y%L+L)%L)*L+((z%L+L)%L))*3+dir}
for(let layer=0;layer<2;layer++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){const id=layer*L*L+y*L+z,plane=layer===0?L/8:3*L/8,end=layer===0?0:L/2-1,hub=L/4;let ray=[],path=[];for(let x=Math.min(hub,plane);x<Math.max(hub,plane);x++)path.push(edge(x,0,0,0));for(let u=0;u<y;u++)path.push(edge(plane,u,0,1));for(let v=0;v<z;v++)path.push(edge(plane,y,v,2));for(let x=Math.min(plane,end);x<Math.max(plane,end);x++){let e=edge(x,y,z,0);path.push(e);if(x%2===(y+z)%2)ray.push(e)}
for(let e of path){if(!used.has(e))used.set(e,new Set());used.get(e).add(id)}ck(new Set(path).size===path.length);for(let e of ray){ck(!selected.has(e));selected.add(e)}min=Math.min(min,ray.length)}
for(const e of selected){ck(used.get(e).size===1);let n=e/3,x=Math.floor(n/(L*L)),y=Math.floor(n/L)%L,z=n%L;for(let [dy,dz] of [[1,0],[-1,0],[0,1],[0,-1]])ck(!selected.has(edge(x,y+dy,z+dz,0)))}
console.log("L",L,"crossing variables",2*L*L,"private selected links",selected.size,"min per variable",min)}
for(let L of [16,32,64])geom(L);
const basis=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>i%4===j?(i<4?1:-1):0));const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
let sum=0,der=0;for(let a of basis)for(let b of basis){sum+=dot(a,b)**2;der+=1-dot(a,b)**2;}ck(sum===16&&der===48);
let g2=0,den=0;for(let a of basis)for(let b of basis)for(let c of basis)for(let d of basis){let u=a.map((v,i)=>v+b[i]),w=c.map((v,i)=>v+d[i]);g2+=dot(u,w)**2;den+=4;}ck(4*g2===den);console.log("exact geometry and second-moment checks",checks,"PASS");
