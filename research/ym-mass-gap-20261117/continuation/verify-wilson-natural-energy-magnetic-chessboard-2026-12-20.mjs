// Geometry and weighted-form arithmetic only, not a Wilson-vacuum simulation.
export function verify(){
 let checks=0, q=7171531;const ck=x=>{if(!x)throw Error("assertion "+checks);checks++};
 const U=()=>{q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296};
 const mod=(x,n)=>(x%n+n)%n;let maxCopy=0;
 for(const dim of [[4,4,4],[4,6,8],[8,10,12]]){
  const P=[];for(let x=0;x<dim[0];x++)for(let y=0;y<dim[1];y++)for(let z=0;z<dim[2];z++)P.push([x,y,z]);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const side of [0,1]){
    const copies=new Map,ort=3-i-j;
    for(const C of P){
      const b=C.slice(), s=C[ort]%2?1-side:side;b[ort]=mod(b[ort]+s,dim[ort]);
      const key=i+':'+j+':'+b.join(',');
      copies.set(key,(copies.get(key)||0)+1);
      ck([0,1,2].every(k=>b[k]>=0&&b[k]<dim[k]));
    }
    for(const n of copies.values()){ck(n<=2);maxCopy=Math.max(maxCopy,n);}
    ck(copies.size===P.length/2);
  }
 }
 // Check exact angular derivative formula and scaled derivatives of a C2 source tail.
 for(let i=0;i<13000;i++){
  const k=2**(16*U()),a=1/(2*k),r=Math.PI*U(),L=U()*30,V=k*(1-Math.cos(r));
  const d=k*Math.sin(r), dd=k*Math.cos(r);
  ck(a*d*d<=V+1e-9*Math.max(1,V));
  ck(a*Math.abs(dd)<=.5);
  const t=Math.max(0,Math.min(1,V-L)),h=6*t**5-15*t**4+10*t**3;
  const hp=30*t*t*(1-t)*(1-t),hpp=60*t*(1-t)*(1-2*t);
  const R=h+V*hp, Rp=2*hp+V*hpp, dx=R*d,ddx=Rp*d*d+R*dd;
  ck(a*dx*dx<=100*(1+V)**3*(V>=L?1:0)+1e-10*Math.max(1,V));
  ck(a*Math.abs(ddx)<=100*(1+V)**2*(V>=L?1:0)+1e-10*Math.max(1,V));
 }
 for(let j=0;j<4000;j++){
  const a=.1+2*U(),K=20*U(),N=256;let mass=0,score=0,dir=0;
  for(let k=0;k<N;k++){const t=2*Math.PI*k/N,v=-K*Math.sin(t),w=Math.exp(2*K*(Math.cos(t)-1)),f=Math.sin((j%7+1)*t),fp=(j%7+1)*Math.cos((j%7+1)*t);mass+=w*f*f;score+=w*f*f*v*v;dir+=w*fp*fp;}
  ck(a*score<=a*K*mass+a*dir+1e-8*Math.max(1,a*score));
 }
 return {checks,maxCopy}
}
if(typeof process!=="undefined"&&process.argv[1]&&import.meta.url.endsWith(process.argv[1])) console.log(JSON.stringify(verify()));
