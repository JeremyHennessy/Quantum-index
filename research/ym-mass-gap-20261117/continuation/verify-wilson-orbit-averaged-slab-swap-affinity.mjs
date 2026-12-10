// Exact gauge identities in the quaternion group and interface-forest fixtures.
let checks=0;
function ck(v,msg){++checks;if(!v)throw Error(msg)}
const Q=[];
for(let j=0;j<4;j++)for(const sg of [1,-1])Q.push(Array.from({length:4},(_,i)=>i===j?sg:0));
const m=(p,q)=>{const [a,b,c,d]=p,[e,f,g,h]=q;return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e]};
const bar=a=>a.map((x,i)=>i?-x:x),re=a=>a[0],w=(...a)=>re(a.reduce(m));
const conj=(u,k,v)=>m(m(u,k),bar(v));
const W=t=>[1,2,4][t+1]; // exact exp[-2 beta(1-t)] up to factor 4 with exp(-2 beta)=1/2
let rng=75;
function rq(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return Q[rng>>>29]}
for(let i=0;i<12000;i++){
 const gu=rq(),gv=rq(),ku=rq(),kv=rq(),A=rq(),B=rq(),C=rq(),D=rq();
 const hy=m(bar(gu),ku),hz=m(bar(gv),kv);
 const p=w(conj(ku,B,kv),conj(gv,A,gu)),q=w(conj(gu,C,gv),conj(kv,D,ku));
 ck(p===w(hy,B,bar(hz),A),"first exact hybrid plaquette");
 ck(q===w(bar(hy),C,hz,D),"complementary hybrid plaquette");
}
for(const hy of Q)for(const a of Q)for(const b of Q)for(const c of Q)for(const d of Q){
 // each factor is a unit-linear quaternion form in the eliminated variable.
 let total=0;
 for(const hz of Q){
   const t=w(hy,b,bar(hz),a)+w(bar(hy),c,hz,d);
   total+=2**(t+2);
 }
 const aligned=Q.reduce((s,h)=>s+W(re(h))**2,0);
 ck(total<=aligned,"both exact discrete symmetric factors maximize when aligned");
}
const dim=[8,6,4,4];
for(let dir=0;dir<4;dir++)for(let start=0;start<dim[dir];start++){
 const S=x=>(x[dir]-start+dim[dir])%dim[dir]<2;
 const coords=[];for(let a=0;a<dim[0];a++)for(let b=0;b<dim[1];b++)for(let c=0;c<dim[2];c++)for(let d=0;d<dim[3];d++)coords.push([a,b,c,d]);
 let cross=0;const vertices=new Set,eg=new Set;
 for(const x of coords)for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
  const y=x.slice(),z=x.slice();y[j]=(y[j]+1)%dim[j];z[k]=(z[k]+1)%dim[k];
  const forms=[S(x),S(y),S(z),S(x)];
  if(forms.every(v=>v===forms[0]))continue;
  ++cross;
  ck(forms.filter(v=>v===forms[0]).length===3,"unique foreign edge");
  ck((j===dir)!==(k===dir),"crosses normal direction");
  const n=j===dir?y:z,l=j===dir?k:j,t=n.slice();t[l]=(t[l]+1)%dim[l];
  ck(n[dir]===t[dir]&&n[dir]!==x[dir],"endpoints on upper layer");
  const a=n.join(),b=t.join();vertices.add(a);vertices.add(b);eg.add(a<b?a+";"+b:b+";"+a);
 }
 const face=dim.filter((_,i)=>i!==dir).reduce((a,b)=>a*b,1);
 ck(vertices.size===2*face&&eg.size===cross&&cross===6*face,"both exact interfaces, 3 bonds per site");
}
function determinant(a){
 a=a.map(r=>r.slice());let last=1n;
 for(let i=0;i<a.length-1;i++){const x=a[i][i];ck(x>0n,"positive principal Laplacian minor");
  for(let j=i+1;j<a.length;j++)for(let k=i+1;k<a.length;k++){const n=a[j][k]*x-a[j][i]*a[i][k];ck(n%last===0n,"Bareiss exact");a[j][k]=n/last;}last=x;}
 return a.at(-1).at(-1);
}
function countTrees(n,e){
 const l=Array.from({length:n},()=>Array(n).fill(0n));
 for(const [i,j] of e){l[i][i]++;l[j][j]++;l[i][j]--;l[j][i]--}
 const d=determinant(l.slice(1).map(r=>r.slice(1)));let c=0;
 for(let mask=0;mask<2**e.length;mask++){
  const p=Array.from({length:n},(_,i)=>i),r=i=>p[i]===i?i:r(p[i]);let k=0;
  for(let i=0;i<e.length;i++)if(mask>>i&1){const [a,b]=e[i];if(r(a)!==r(b)){p[r(a)]=r(b);k++;}}
  if(k===n-1&&mask.toString(2).replaceAll("0","").length===n-1)c++;
 }
 ck(d===BigInt(c),"independent tree count");
 return c;
}
const grid=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(const [i,j] of [[a+1,b],[a,b+1]])if(i<3&&j<3)grid.push([3*a+b,3*i+j]);
const trees=[countTrees(3,[[0,1],[1,2],[2,0]]),countTrees(4,[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]]),countTrees(9,grid)];
console.log(JSON.stringify({checks,trees}));
