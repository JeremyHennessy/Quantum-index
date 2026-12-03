
const one=new Map([[0n,1]]), zero=()=>new Map(), key=i=>1n<<BigInt(4*i),vr=i=>new Map([[key(i),1]]);
function add(a,b){let z=new Map(a);for(const [k,x] of b){const v=(z.get(k)||0)+x;if(Math.abs(v)<1e-15)z.delete(k);else z.set(k,v);}return z;}
function sc(a,s){return new Map([...a].filter(([,v])=>v*s!==0).map(([k,v])=>[k,v*s]));}
function mul(a,b){let z=new Map();for(let[k,x]of a)for(let[l,y]of b)z.set(k+l,(z.get(k+l)||0)+x*y);return z;}
const sum=a=>a.reduce(add,zero()),pr=(...a)=>a.reduce(mul,one),sq=a=>mul(a,a),norm=a=>sum(a.map(sq)),va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,s)=>a.map(x=>sc(x,s));
function qm(a,b){return [sum([pr(a[0],b[0]),...a.slice(1).map((x,i)=>sc(pr(x,b[i+1]),-1))]),...Array.from({length:3},(_,i)=>{const j=(i+1)%3+1,k=(i+2)%3+1,I=i+1;return sum([pr(a[0],b[I]),pr(a[I],b[0]),pr(a[j],b[k]),sc(pr(a[k],b[j]),-1)]);})];}
const qi=[one,...Array.from({length:3},zero)],qz=()=>Array.from({length:4},zero);
const choose=[[1],[1,1],[1,2,1],[1,3,3,1]];
const qprod=(a,b)=>Array.from({length:4},(_,m)=>Array.from({length:m+1},(_,k)=>vs(qm(a[k],b[m-k]),choose[m][k])).reduce(va,qz()));
const qe=x=>[qi,[zero(),...x],[sc(norm(x),-1),zero(),zero(),zero()],[zero(),...x.map(v=>sc(pr(v,norm(x)),-1))]];
const s=1/Math.sqrt(2),rho=3-2*Math.sqrt(2),r=rho*rho, kappa=.5+1/(2*s),x=Array.from({length:3},(_,c)=>vr(5*c)),zs=Array.from({length:4},(_,j)=>Array.from({length:3},(_,c)=>vr(5*c+j+1))),y=[x,...zs].reduce(va),J=[x,...zs].map(qe).reduce(qprod),R=J[2].slice(1).map(p=>new Map([...p].map(([k,v])=>{if(!Number.isSafeInteger(v)||v%2)throw Error('R2');return [k,v/2];}))),S6=J[3].slice(1).map((v,i)=>add(v,pr(y[i],norm(y))));

const U=norm(x),V=norm(y),UV=pr(U,V),mUV=add(U,V);
const z0=[0n,0n],z1=[1n,0n],pa=([a,b],[c,d])=>[a+c,b+d],pm=([a,b],[c,d])=>[a*c+2n*b*d,a*d+b*c],ps=(a,c)=>a.map(x=>x*c);
const cov8=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>i===0&&j===0?[0n,4n]:i===0||j===0?[-4n,2n]:[i===j?8n:0n,-1n])),C0=new Map([[0,[z1,0]]]);
function m(k){if(C0.has(k))return C0.get(k);let i=0;while(!(k>>4*i&15))i++;let t=k-(1<<4*i),v=z0,p=0,found=false;for(let j=0;j<5;j++){const n=t>>4*j&15;if(n){const [u,d]=m(t-(1<<4*j));v=pa(v,ps(pm(cov8[i][j],u),BigInt(n)));p=d+1;found=true;}}const result=found?[v,p]:[z0,0];C0.set(k,result);return result;}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
function f(a,b=0n,d=1n){const g=gcd(gcd(a,b),d);return [a/g,b/g,d/g];}
const fa=([a,b,d],[c,e,g])=>f(a*g+c*d,b*g+e*d,d*g),fm=([a,b,d],[c,e,g])=>{const [u,v]=pm([a,b],[c,e]);return f(u,v,d*g);},fs=(a,k)=>fm(a,k),nn=k=>f(BigInt(k)), fn=([a,b,d])=>Number(a)/Number(d)+Math.sqrt(2)*Number(b)/Number(d);
function E(P){let v=z0;for(const [k,c] of P){if(!Number.isSafeInteger(c))throw Error("poly int");const [a,d]=m(Number(k&1048575n)),[b,e]=m(Number(k>>20n&1048575n)),[g,h]=m(Number(k>>40n));const p=d+e+h;if(p>5)throw Error("degree");v=pa(v,ps(pm(pm(a,b),g),BigInt(c)*8n**BigInt(5-p)));}return f(v[0],v[1],8n**5n);}
const ss=f(0n,1n,2n),kk=f(1n,1n,2n),CC=f(17n,12n,3n); // 1/(3 rho^2)
function EW(P){const a=E(P);return fa(fs(fa(fa(E(pr(P,UV)),fs(E(pr(P,mUV)),f(0n,-3n,2n))),fs(a,f(9n,0n,2n))),CC),fs(a,nn(-1)));}


const eu=P=>fa(E(pr(P,U)),fs(E(P),f(0n,-3n,2n)));
const Vpart=fs(EW(add(sq(U),sq(V))),f(1n,0n,48n));
const Haar=fs(EW(add(V,sc(U,-1))),f(1n,0n,6n));
const Heat=fa(fs(EW(sum(zs.map(z=>sq(norm(z))))),f(1n,0n,24n)),fs(EW(sum(zs.map(norm))),f(-1n,0n,3n))); // W has mean zero
const A1=sum(S6.map((v,i)=>pr(v,y[i]))),A=norm(R),B=sq(sum(R.map((v,i)=>pr(v,y[i]))));
const Drift=fs(fa(fs(eu(A1),fs(CC,nn(2))),fs(EW(A1),fs(kk,nn(-1)))),f(1n,0n,6n));
const Diff=fs(fa(fa(fs(eu(A),fs(CC,nn(2))),fs(eu(B),fs(fm(kk,CC),nn(-4)))),fa(fs(EW(B),fm(kk,kk)),fs(EW(A),fs(kk,nn(-1))))),f(1n,0n,2n));
const rr=[Vpart,Haar,Heat,Drift,Diff],total=rr.reduce(fa,nn(0));console.log({rows:rr.map(v=>[v.map(String),fn(v)]),total:[total.map(String),fn(total)],cached:C0.size});
