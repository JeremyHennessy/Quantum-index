// Discrete geometry and signed moment checks; not a simulation of the Wilson probability law.
function need(ok,msg){if(!ok)throw Error(msg)}
let geometry=0, plaquettes=0;
for(const side of [4,5,7,9])for(const steps of [0,1,2,4])for(const dir of [0,1,2]){
 const marked=new Set(),id=(x,d)=>x.join(",")+":"+d;
 for(let i=1;i<side-1;i++){const x=[0,0,0,0];x[dir]=i;marked.add(id(x,dir))}
 const incidence=new Map([...marked].map(e=>[e,0]));
 const next=(x,d)=>x.map((v,i)=>i!==d?v:(d===3?v+1:(v+1)%side));
 for(let t=0;t<=steps;t++)for(let x=0;x<side;x++)for(let y=0;y<side;y++)for(let z=0;z<side;z++)for(let a=0;a<3;a++)for(let b=a+1;b<4;b++){
  if(b===3&&t===steps)continue;
  const u=[x,y,z,t],edges=[id(u,a),id(next(u,a),b),id(next(u,b),a),id(u,b)];
  const count=edges.filter(e=>marked.has(e));
  need(count.length<=1,"corridor collision");plaquettes++;
  for(const e of count)incidence.set(e,incidence.get(e)+1);
 }
 need([...incidence.values()].every(x=>x===(steps?5:4)),"staple count");
 geometry++;
}
function m(n){if(n%2)return 0;let q=1;for(let k=1;k<=n/2;k++)q*=((2*k-1)/(2*k+2));return q;}
const poly=(...a)=>Object.fromEntries(a.map(([k,w])=>[k,w]));
const mul=(a,b)=>{const o={};for(const [k,v] of Object.entries(a))for(const [l,w] of Object.entries(b)){const i=+k + +l;o[i]=(o[i]||0)+v*w}return o;};
const mean=x=>Object.entries(x).reduce((q,[k,v])=>q+v*m(+k),0);
const p=poly([0,-1],[2,2]), q=poly([4,1]), pq=mul(p,q);
need(mean(p)===-.5&&mean(q)===.125&&mean(pq)===.03125,"Haar reference");
let checks=0;
for(let n=0;n<=64;n++)for(let i=0;i<=32;i++)for(let j=0;j<=32;j+=4){
 const delta=n/1024;
 const D=poly([0,1-delta*i/32*m(j)],[j,delta*i/32]);
 // For j=0 merge the coincident coefficients rather than overwrite.
 if(j===0)D[0]=1;
 const D2=poly([0,1+delta*i/32*m(j)],[j,-delta*i/32]);
 if(j===0)D2[0]=1;
 need(Math.abs(mean(D)-1)<1e-14&&Math.abs(mean(D2)-1)<1e-14,"density normalized");
 const A=mean(mul(p,D)),B=mean(mul(pq,D)),C=mean(mul(q,D2));
 const ratio=(A*B*C)/(-1/512);
 need(A<0&&B>0&&C>0,"negative exact product");
 need(ratio+1e-14>=(1-2*delta)*(1-4*delta)*(1-delta)
      &&ratio-1e-14<=(1+2*delta)*(1+4*delta)*(1+delta),"relative signed bound");
 checks++;
}
console.log(JSON.stringify({geometry,plaquettes,checks,haar:[mean(p),mean(pq),mean(q)]}));
