const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), add=(a,b)=>a.map((x,i)=>x+b[i]), scale=(a,c)=>a.map(x=>x*c);
const n=a=>Math.hypot(...a), neg=a=>scale(a,-1), diff=(a,b)=>add(a,neg(b)), im=q=>q.slice(1);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const inv=q=>[q[0],...neg(im(q))], I=[1,0,0,0];
const mul=(a,b)=>[a[0]*b[0]-dot(im(a),im(b)),...add(add(scale(im(a),b[0]),scale(im(b),a[0])),cross(im(a),im(b)))];
const prod=(...q)=>q.reduce(mul,I), det=(a,b,c)=>dot(a,cross(b,c));
const ex=v=>[Math.cos(n(v)),...scale(v,n(v)?Math.sin(n(v))/n(v):1)];
const e=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j))), w=[2,2,2,2], ds=[-1,-2,3];
const step=(x,d)=>add(x,scale(e[Math.abs(d)-1],Math.sign(d)));
const raw=(x,d)=>[d<0?step(x,d):x,Math.abs(d)-1];
function walk(x,dirs,edge){for(const d of dirs){edge(x,d);x=step(x,d);}}
const loc=(x,i)=>i+'|'+x.join(',');
function p(U,x,dirs){let q=I;walk(x,dirs,(z,d)=>{const u=U(...raw(z,d));q=mul(q,d>0?u:inv(u));});return q;}
const pl=(U,x,i,j)=>p(U,x,[i,j,-i,-j]);
let seed=190225;const rnd=()=>2*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)-1;
const rq=t=>ex([rnd(),rnd(),rnd()].map(x=>x*t));
function ck(t,m){if(!t)throw Error(m);}
const active=new Map(ds.map((d,i)=>{const [x,j]=raw(w,d);return [loc(x,j),i];}));
const singles=[0,0,0],pairs=new Map();
for(let d0=-1;d0<=1;d0++)for(let d1=-1;d1<=1;d1++)for(let d2=-1;d2<=1;d2++)for(let d3=-1;d3<=1;d3++){
 const x=add(w,[d0,d1,d2,d3]);
 for(let i=1;i<=4;i++)for(let j=i+1;j<=4;j++){
  const hit=[];
  walk(x,[i,j,-i,-j],(z,d)=>{const [a,b]=raw(z,d);const v=active.get(loc(a,b));if(v!==undefined)hit.push(v);});
  ck(hit.length<=2,'no triple face');
  if(hit.length===1)singles[hit[0]]++;
  if(hit.length===2){const k=hit.sort().join('');pairs.set(k,(pairs.get(k)||0)+1);}
 }
}
ck(singles.join()==='4,4,4'&&pairs.size===3&&[...pairs.values()].every(v=>v===1),'fifteen actual faces');
function geom(U){
 const x=step(w,-1), y=step(x,-2), z=step(y,1), W=U(x,0), J=U(z,1), Q=prod(inv(U(y,1)),U(y,0));
 const A=prod(inv(W),pl(U,x,1,3),W), B=prod(inv(W),Q,J), C=prod(inv(W),Q,pl(U,z,2,3),inv(Q),W);
 const bc=(l,m)=>p(U,step(w,l),[m,-l]), Hext=prod(bc(3,-1),bc(-1,-2),bc(-2,3)), W3=U(w,2);
 ck(n(diff(A,pl(U,w,3,-1)))<2e-14&&n(diff(B,pl(U,w,-1,-2)))<2e-14&&n(diff(C,prod(B,pl(U,w,3,-2),inv(B))))<2e-14,'three orientations');
 const H=prod(A,inv(C),B);
 ck(n(diff(H,prod(W3,Hext,inv(W3))))<2e-14,'exterior hexagon identity');
 const cubic=-2*det(im(A),im(B),im(C));
 const ext=2*dot(cross(im(A),im(B)),im(H));
 const chord=[A,B,C].reduce((s,q)=>s+n(diff(q,I)),0);
 ck(Math.abs(cubic-ext)<=3*chord**4+2e-14,'quartic conversion');
 return {cubic,ext,Hext};
}
let corners=0,cubeNodes=0,coherent=0;
for(let i=0;i<2048;i++){
 const cache=new Map(),t=0.01+2*(i%19)/19;
 const U=(x,j)=>{const k=loc(x,j);if(!cache.has(k))cache.set(k,rq(t));return cache.get(k);};
 geom(U); corners++;
}
for(const t of [0.04,0.02,0.01,0.005,0.0025]){
 const U=(x,i)=>ex(i===3?[0,0,0]:[0,1,2].map(j=>j===i?t:0));
 const g=geom(U);
 ck(Math.abs(g.cubic/(16*t**6)-1)<8*t&&Math.abs(n(diff(g.Hext,I))/(Math.sqrt(12)*t*t)-1)<10*t,'coherent curvature limit');
 coherent++;
}
const nd=[-Math.sqrt(3),0,Math.sqrt(3)], wt=[1/6,2/3,1/6];
for(const gamma of [0,0.25,0.5,1,1.5,2]){
 const a=scale([0,-2,0],gamma**2), b=scale([0,0,2],gamma**2), K=scale([2,2,-2],gamma**2);
 let m1=0,m2=0;
 for(let j=0;j<3**6;j++){
  let ii=j, ww=1,Z=[];
  for(let r=0;r<6;r++){const s=ii%3;ii=Math.floor(ii/3);Z.push(nd[s]);ww*=wt[s];}
  const X=scale(Z.slice(0,3),Math.sqrt(2/7)), Y=add(scale(Z.slice(0,3),-Math.sqrt(1/14)),scale(Z.slice(3),Math.sqrt(3/14)));
  const D=-2*det(add(a,X),add(b,Y),K);
  m1+=ww*D;m2+=ww*D*D;cubeNodes++;
 }
 const v=384/7*gamma**8+288/49*gamma**4;
 ck(Math.abs(m1-16*gamma**6)<1e-8&&Math.abs(m2-m1*m1-v)<1e-6,'exact Gaussian moment order');
}
console.log({corners,cubeNodes,coherent,singles,pairs:[...pairs]});
