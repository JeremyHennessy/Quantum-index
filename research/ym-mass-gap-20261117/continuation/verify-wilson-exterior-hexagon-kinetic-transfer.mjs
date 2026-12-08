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
let haarNodes=0,conditional=0,loose=0;
for(let it=0;it<380;it++){
 const [x,y,z]=[rq(),rq(),rq()], exterior=prod(x,y,z)[0];let val=0;
 for(const u of e)for(const v of e)for(const w of e){
   const A=prod(w,x,inv(u)),B=prod(u,y,inv(v)),D=prod(v,z,inv(w)),C=prod(B,inv(D),inv(B));
   const obs=-2*det(im(A),im(B),im(C)), direct=exterior-prod(A,B,inv(C))[0];
   ck(Math.abs(obs-direct)<3e-14,'two distinct loop words');val+=obs;haarNodes++;
 }
 ck(Math.abs(val/64-0.75*exterior)<4e-14,'Haar residue 3/4');
 conditional++;
}
let norm2=0;
for(const a of e)for(const b of e)for(const c of e)norm2+=4*det(im(a),im(b),im(c))**2/64;
ck(norm2===3/8&&norm2-9/64===15/64,'graded total weights');
const ex=e.slice(0,3).map(x=>x.slice(0,3));
const edge=(a,b)=>[a.join(','),b.join(',')].sort().join('/');
const pts=[ex[0],add(ex[0],ex[1]),ex[1],add(ex[1],ex[2]),ex[2],add(ex[2],ex[0])];
const six=new Set(pts.map((p,i)=>edge(p,pts[(i+1)%6])));
const xor=(a,b)=>new Set([...a,...b].filter(x=>a.has(x)!==b.has(x)));
const square=(base,u,v)=>[base,add(base,u),add(add(base,u),v),add(base,v)].map((p,i,arr)=>edge(p,arr[(i+1)%4]));
let cap=0;
for(let d0=-2;d0<=2;d0++)for(let d1=-2;d1<=2;d1++)for(let d2=-2;d2<=2;d2++){
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const f=new Set(square([d0,d1,d2],ex[i],ex[j])); const hit=[...f].filter(x=>six.has(x)).length;
   ck(hit<=2&&xor(six,f).size>=6,'one face cannot reach grade4');cap++;
 }
}
const F0=new Set(square([0,0,0],ex[0],ex[1])),F1=new Set(square([0,0,0],ex[1],ex[2])),F2=new Set(square([0,0,0],ex[0],ex[2]));
ck(xor(xor(six,F0),F1).size===4&&[...xor(xor(six,F0),F1)].every(x=>F2.has(x)),'two-face parity permitted');
console.log({haarNodes,conditional,norm2,faceParityChecks:cap});
