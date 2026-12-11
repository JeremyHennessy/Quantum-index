// Integer torus/cochain and local-cost checks; no simulation or source data.
// Node >=18, no dependencies.
let plaquettes=0,cubes=0,fluxes=0,constraints=0,loss=0,trig=0;
const check=(x,m)=>{if(!x)throw Error(m)};
const rem=(x,m)=>(x%m+m)%m;
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
function fixture(L){
 const V=L.reduce((x,y)=>x*y,1), list=[];
 for(let a=0;a<L[0];a++)for(let b=0;b<L[1];b++)for(let c=0;c<L[2];c++)for(let d=0;d<L[3];d++)list.push([a,b,c,d]);
 const pos=x=>x.reduce((s,z,i)=>s*L[i]+z,0),step=(x,i)=>x.map((z,j)=>i===j?(z+1)%L[j]:z);
 const eps=x=>(x[0]+x[1]+x[2])%2?-1:1;
 const f=(x,i,j)=>j===3?0:(i===0&&j===2?-eps(x):eps(x));
 const good=(x,i)=>i===3?0:x.slice(0,i).reduce((s,z)=>s+z%2,0);
 const bad=(x,i)=>{
  if(i===3)return 0;
  const b=good(x,i)%2,u=rem(i*eps(x),3);
  return rem(3*b+4*u,6);
 };
 const dq=(fn,x,i,j)=>fn(step(x,i),j)-fn(x,j)-fn(step(x,j),i)+fn(x,i);
 const goal=(x,i,j)=>i===1&&j===2?x[0]%2:0;
 const sign=(x,i,j)=>rem((dq(bad,x,i,j)-f(x,i,j))/6,2);
 const bas=(x,i)=>1n<<BigInt(pos(x)*4+i),piv=new Map();
 const eq=(a,t)=>{
  while(a){
   const k=a&(-a),p=piv.get(k);
   if(!p){piv.set(k,[a,t]);return}
   a^=p[0];t^=p[1];
  }
  check(t===0,"exact binary center lift exists");
 };
 let neg=0,monos=0;
 for(const x of list){
  for(const [i,j] of pairs){
   const v=dq(good,x,i,j),z=dq(bad,x,i,j);
   check(z%1===0&&rem(z-f(x,i,j),6)===0,"explicit CRT plaquette lift");
   check(j===3?v===0&&z===0:Math.abs(v)===1&&Math.abs(f(x,i,j))===1,"all magnitudes agree");
   const target=goal(x,i,j);neg+=target;plaquettes++;
   eq(bas(x,i)^bas(x,j)^bas(step(x,i),j)^bas(step(x,j),i),target^sign(x,i,j));constraints++;
  }
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){
   const d=fn=>fn(step(x,i),j,k)-fn(x,j,k)-fn(step(x,j),i,k)+fn(x,i,k)+fn(step(x,k),i,j)-fn(x,i,j);
   const m=k===2?1:0;
   check(rem(d(sign),2)===m&&rem(d(goal),2)===m,"cube frustration and optimal defect charge");
   cubes++;monos+=m;
  }
 }
 check(monos===V&&neg*2===V,"optimal V/2 negative spatial faces");loss++;
 for(const [i,j] of pairs)for(const x0 of list.filter(x=>x[i]===0&&x[j]===0)){
  let a=0,b=0,c=0;
  for(let r=0;r<L[i];r++)for(let s=0;s<L[j];s++){
   const x=x0.slice();x[i]=r;x[j]=s;a+=f(x,i,j);b+=sign(x,i,j);c+=goal(x,i,j);
  }
  check(a===0&&b%2===0&&c%2===0,"all coordinate-period fluxes are zero");fluxes++;
 }
 return {L,V,negativeSpatialFaces:neg,rank:piv.size};
}
const torus=[[4,4,4,4],[6,4,4,4],[4,4,6,4],[4,4,4,6]].map(fixture);
const b=1+5*(1-Math.cos(Math.PI/10));
let prev=Infinity;
for(let j=1;j<960;j++){
 const theta=Math.PI*j/1920,other=(Math.PI-theta)/5;
 const sum=(1+Math.cos(theta))+5*(1-Math.cos(other));
 check(Math.abs((theta-Math.PI)+5*other)<1e-14,"abelian closing face angles");
 check(sum<prev&&sum>b,"real edge-case action approaches sharp infimum");prev=sum;trig++;
}
console.log(JSON.stringify({plaquettes,cubes,fluxes,constraints,loss,trig,torus,b}));
