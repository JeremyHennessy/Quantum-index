// Finite geometry, Gauss and orbit-character controls; not a Wilson computation.
const assert=(t,m)=>{if(!t)throw Error(m)};
const faces=L=>{const from=(x,y,z)=>[x,y,z].map(i=>(i+L)%L);const edge=(r,e)=>r.join(',')+':'+e;let F=[];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
  const r=[x,y,z],s=r.slice(),t=r.slice();s[a]++;t[b]++;
  F.push([edge(r,a),edge(from(...s),b),edge(from(...t),a),edge(r,b)]);
 }return F};
let links=0,footprints=0,characters=0,gauss=0;
for(const L of [8,12,16]){const F=faces(L),by=new Map();
 F.forEach((f,i)=>f.forEach(e=>{let a=by.get(e)||[];a.push(i);by.set(e,a)}));
 for(const a of by.values()){assert(a.length===4,'incidence');links++}
 for(let i=0;i<Math.min(75,F.length);i++){const edges=new Set([...F[i],...F[(i+17)%F.length],...F[(i+53)%F.length]]);
  assert(new Set([...edges].flatMap(e=>by.get(e))).size<=4*edges.size,'local oscillation budget');footprints++}}
const vec=(n,d)=>Array.from({length:d},(_,i)=>((n>>i)&1)?1:-1);
const keys=[0,1].flatMap(face=>Array.from({length:16},(_,k)=>[...Array(face).fill(0),...vec(k,4),...Array(1-face).fill(0)]));
for(let i=0;i<keys.length;i++)for(let j=0;j<keys.length;j++){
 let ip=1;for(let k=0;k<5;k++){let d=keys[i][k]-keys[j][k]; let real=0,imag=0;for(let z=0;z<4;z++){let m=(d*z+16)%4;real+=[1,0,-1,0][m];imag+=[0,1,0,-1][m]}assert(imag===0,'phase');ip*=real}
 assert(ip===(i===j?4**5:0),'character contrast');characters++}
const mult=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];const eq=(x,y)=>x.every((v,i)=>v===y[i]);
const units=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
for(const u of units)for(const p of units.slice(1))for(const r of [units[0],p,inv(p),[-1,0,0,0]]){
 let ur=mult(r,u);assert(eq(mult(mult(inv(ur),p),ur),mult(mult(inv(u),p),u)),'target Gauss unchanged');gauss++}
console.log(JSON.stringify({links,footprints,characters,gauss}));
