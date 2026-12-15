// Exact proof certificate, executable with Node.js (no dependencies).
const edges=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
const mm=[];function rec(i,used,M){if(i===edges.length){mm.push(M);return;}rec(i+1,used,M);const [a,b]=edges[i],v=(1<<a)|(1<<b);if(!(v&used))rec(i+1,v|used,[...M,i]);}rec(0,0,[]);
function terms(ms){const map=new Map;for(const M of ms){const v=Array.from({length:6},(_,i)=>[8,1,i===2?2:0,i===5?2:0,1]);for(const j of M){const [a,b]=edges[j],p=[7,1,Number(a===2||b===2),Number(a===5||b===5),0];for(const i of [a,b])for(let k=0;k<5;k++)v[i][k]-=p[k];}for(let J=0;J<64;J++){let count=0,w=[0,0,0,0,0];for(let i=0;i<6;i++){const b=Number(Boolean(J&(1<<i)));count+=b;for(let k=0;k<5;k++)w[k]+=(1-2*b)*v[i][k];}w=w.map(z=>z/2);if(w.some(z=>!Number.isInteger(z)))throw Error('nonintegral affine form');const k=w.join(',');map.set(k,(map.get(k)||0)+((M.length+count)%2?-1:1));}}return [...map].filter(([,z])=>z).map(([w,z])=>[w.split(',').map(Number),z]);}
const F=terms(mm),D=terms([[]]);
function val(T,q,r,x,y){let z=0;for(const [[a,b,c,d,e],m] of T){const t=Math.max(0,a*q+b*r+c*x+d*y+e);z+=m*(t-t**3);}return z;}

// Polynomial variable order: t=q-1, u,v. The triangle uses x2=2*x,y2=2*y.
const one=new Map([[0,1n]]), mon=(i,j,k,m)=>m?new Map([[i+16*j+256*k,BigInt(m)]]):new Map;
const T=mon(1,0,0,1), U=mon(0,1,0,1), V=mon(0,0,1,1), C=n=>mon(0,0,0,n);
function add(...xs){const r=new Map;for(const x of xs)for(const[k,v]of x)r.set(k,(r.get(k)||0n)+v);return new Map([...r].filter(([,v])=>v));}
const mul=(a,b)=>add(...[...a].map(([k,v])=>new Map([...b].map(([l,w])=>[k+l,v*w]))));
const sc=(p,m)=>mul(p,C(m));
const cube=p=>mul(mul(p,p),p);
const fac=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x;};
const fall=(a,b)=>b>a?0n:fac(a)/fac(a-b);
const X=(a,b)=>add(C(a),sc(T,b));
const Q=X(2,2), H=X(2,1), Z=C(0), E=C(2);
const groups=[[[Z,Z],[Q,Z],[Q,E]],[[Z,Z],[Q,E],[H,H]],[[H,H],[Q,E],[Q,Q]]];
const tri=[...groups,...groups.map(g=>g.map(([x,y])=>[y,x]))];
const at=(vs,k)=>add(vs[0][k],mul(U,add(vs[1][k],sc(vs[0][k],-1))),mul(V,add(vs[2][k],sc(vs[0][k],-1))));
function evalT(Terms,Vs,r,diff){
 let P=new Map,Qx=new Map,Qy=new Map;
 for(const [[a,b,c,d,e],m] of Terms){
 const vx=Vs.map(([x,y])=>add(X(2*(a+b*r+e),2*a),sc(x,c),sc(y,d)));
 const nz=vx.flatMap(v=>[...v.values()]);
 if(nz.every(x=>x<=0n))continue;
 if(!nz.every(x=>x>=0n))throw Error('unresolved chamber '+JSON.stringify([a,b,c,d,e,r]));
 const f=add(vx[0],mul(U,add(vx[1],sc(vx[0],-1))),mul(V,add(vx[2],sc(vx[0],-1))));
 // 96 dimensions = 8*sum(theta-theta^3); 2*theta=f.
 P=add(P,sc(add(sc(f,4),sc(cube(f),-1)),m));
 const h=sc(add(C(4),sc(mul(f,f),-3)),m*2);
 Qx=add(Qx,sc(h,c));Qy=add(Qy,sc(h,d));
 }return [P,Qx,Qy];
}
function bern(p,d){const vals=[];for(let u=0;u<=d;u++)for(let v=0;v<=d-u;v++){
const z=Array(d+2).fill(0n);for(const [k,c] of p){const i=k%16,j=(k>>4)%16,l=k>>8;
if(j+l>d||i>5)throw Error('degree');
z[i]+=c*fall(u,j)*fall(v,l)*fac(d-j-l);}
vals.push(z); }return vals;}
let minima={},bad=[],zc=0,nc=0;function check(k,polys,r,i){let lo=null;let positives=0;for(const z of polys){if(z.some(x=>x<0n)||z[0]<=0n){if(bad.length<12)bad.push([k,r,i,z.map(String)]);nc++;}for(const x of z)if(x>0n)positives++;else zc++;if(lo===null||z[0]<lo)lo=z[0];}if(!(k in minima)||lo<minima[k])minima[k]=lo;}
for(let r=0;r<8;r++)for(let i=0;i<tri.length;i++){const z=tri[i];const [f,fx,fy]=evalT(F,z,r),[d,dx,dy]=evalT(D,z,r);
check('D',bern(d,3),r,i);
check('x',bern(add(mul(fx,d),sc(mul(f,dx),-1)),5),r,i);
check('y',bern(add(mul(fy,d),sc(mul(f,dy),-1)),5),r,i);
}
let placeMin=null,placeBad=0,placeN=0;
const FS=F.map(([[a,b,c,d,e],m])=>[[a,b,d,c,e],m]);
for(let r=0;r<8;r++)for(const z of groups){
 const [f]=evalT(F,z,r),[g]=evalT(FS,z,r);
 const gap=add(at(z,0),sc(at(z,1),-1));
 // 96*(survivors(x,y)-survivors(y,x)) >= 2*(x-y).
 const coeff=bern(add(f,sc(g,-1),sc(gap,-1)),3);
 for(const ys of coeff)for(const h of ys){placeN++;if(h<0n)placeBad++;if(placeMin===null||h<placeMin)placeMin=h;}
}

function fuse(ds){
 let ways=[1];
 for(const d of ds){const r=Array(ways.length+d).fill(0);
 for(let a=0;a<ways.length;a++)if(ways[a])for(let j=Math.abs(a-d);j<=a+d;j+=2)r[j]+=ways[a];
 ways=r;}
 return ways[0]||0;
}
function fromFusion(q,r,x,y,M){
 const n=8*q+r, ds=[n,n,n+2*x,n,n,n+2*y];
 for(const j of M){const [a,b]=edges[j],p=n-q+((a===2||b===2)?x:((a===5||b===5)?y:0));ds[a]-=p;ds[b]-=p;}
 return fuse(ds);
}
function numeric(T,q,r,x,y){let z=0;for(const [[a,b,c,d,e],m] of T){const w=Math.max(0,a*q+b*r+c*x+d*y+e);z+=m*(w-w**3);}return z/12;}
let fixture=0;
for(let q=1;q<=4;q++)for(let r=0;r<8;r++)for(let x=0;x<=q;x++)for(let y=0;y<=q;y++){
 const sum=mm.reduce((z,M)=>z+(M.length%2?-1:1)*fromFusion(q,r,x,y,M),0);
 if(sum!==numeric(F,q,r,x,y)||fromFusion(q,r,x,y,[])!==numeric(D,q,r,x,y))throw Error('fusion disagreement');
 fixture++;}
if(F.length!==115||D.length!==20||mm.length!==38||fixture!==432)throw Error('inventory mismatch');
if(nc||placeBad)throw Error("certificate failed");
console.log({fixture,fusionTerms:fixture*38,placeMin:String(placeMin),placeN,minima:Object.fromEntries(Object.entries(minima).map(([k,v])=>[k,String(v)])),nc,zc,bad});