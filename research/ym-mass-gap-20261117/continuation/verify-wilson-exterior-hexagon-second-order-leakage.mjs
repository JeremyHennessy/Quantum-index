const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,c)=>a.map(x=>x*c);
const norm=a=>Math.hypot(...a), neg=a=>sc(a,-1), im=q=>q.slice(1);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const inv=q=>[q[0],...neg(im(q))], I=[1,0,0,0];
const mul=(a,b)=>[a[0]*b[0]-dot(im(a),im(b)),...add(add(sc(im(a),b[0]),sc(im(b),a[0])),cross(im(a),im(b)))];
const prod=(...qs)=>qs.reduce(mul,I), det=(a,b,c)=>dot(a,cross(b,c));
const e=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
let seed=6969;
const rnd=()=>2*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)-1;
function rq(){let v=[rnd(),rnd(),rnd(),rnd()];return sc(v,1/norm(v));}
function ck(x,m){if(!x)throw Error(m);}
let oppositeNodes=0,sameNodes=0,extChecks=0;
function signed(u,v,w,x,y,z){
 const A=prod(w,x,inv(u)),B=prod(u,y,inv(v)),D=prod(v,z,inv(w)),C=prod(B,inv(D),inv(B));
 return -2*det(im(A),im(B),im(C));
}
function triangle(u,v,w,x,y,z){
 return prod(w,x,inv(u))[0]*prod(u,y,inv(v))[0]*prod(v,z,inv(w))[0];
}
for(let it=0;it<120;it++){
 const f=rq(),g=rq(),y=rq(),z=rq();let total=0;
 for(const v0 of e){
   const x=prod(f,v0,g);let B=0,O=0;
   for(const u of e)for(const v of e)for(const w of e){
     O+=signed(u,v,w,x,y,z)/64;
     // Opposite orientation reverses the order, and inverts each path.
     B+=triangle(u,v,w,inv(z),inv(y),inv(x))/64;
     oppositeNodes++;
   }
   const H=prod(x,y,z)[0];
   ck(Math.abs(O-3*H/4)<1e-14&&Math.abs(B-H/16)<1e-14,'independent inside and opposite conditional factors');
   total+=2*O*B/4;
 }
 ck(Math.abs(total-3/128)<1e-14,'opposite face coefficient');extChecks++;
}
const rot=rq(), dense=e.map(u=>prod(rot,u));
let same=0, max=0;
for(const a of dense)for(const b of dense)for(const c of dense){
 const q=-4*det(im(a),im(b),im(c))*a[0]*b[0]*c[0];
 same+=q/64;max=Math.max(max,Math.abs(q));sameNodes++;
}
ck(Math.abs(same)<1e-14&&max>1e-4,'same-side traceless contraction');
const ext=new Set(['101-100','101-001','011-001','011-010','110-010','110-100'].map(x=>x.split('-').sort().join(':')));
const vertices=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const edge=(u,v)=>[u.join(''),v.join('')].sort().join(':');
const faces=[];
for(let a=0;a<3;a++)for(let j=0;j<2;j++){
 const r=vertices.filter(v=>v[a]===j), es=new Set();
 for(const v of r)for(const w of r)if(v.reduce((s,x,i)=>s+Math.abs(x-w[i]),0)===1)es.add(edge(v,w));
 faces.push(es);
}
const xor=(a,b)=>new Set([...a,...b].filter(x=>a.has(x)!==b.has(x)));
let trip=0;
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){
 if(xor(xor(xor(faces[i],faces[j]),faces[k]),ext).size===0)trip++;
}
ck(trip===2,'exact two complementary fillings');
console.log({oppositeNodes,sameNodes,extChecks,trip});
