

const f=n=>{let p=1;for(let i=2;i<=n;i++)p*=i;return p;};
const sign=n=>n%2?-1:1;
const good=(a,b,c)=>(a+b+c)%2===0&&Math.abs(a-b)<=c&&c<=a+b;
const W=(a,b,c,x,y,z)=>{
 if(!good(a,b,c)||x+y+z||Math.abs(x)>a||Math.abs(y)>b||Math.abs(z)>c)return 0;
 const [A,B,C,X,Y,Z]=[a,b,c,x,y,z].map(i=>i/2);
 let u=0;
 for(let k=0;k<=Math.min(A+B-C,A-X,B+Y);k++){
  if(C-B+X+k<0||C-A-Y+k<0)continue;
  u+=sign(k)/(f(k)*f(A+B-C-k)*f(A-X-k)*f(B+Y-k)*f(C-B+X+k)*f(C-A-Y+k));
 }
 return sign(A-B-Z)*u*Math.sqrt(f(A+B-C)*f(A-B+C)*f(-A+B+C)/f(A+B+C+1)*f(A+X)*f(A-X)*f(B+Y)*f(B-Y)*f(C+Z)*f(C-Z));
};
const cg=(n,i,m,w,v)=>{let j=i+w;return sign((n-1+j)/2)*Math.sqrt(m+1)*W(n,1,m,i,w,-j);};
const S=Array.from({length:8},()=>[]),edges=[];
for(let v=0;v<8;v++)for(let d=0;d<3;d++)if(!(v&(1<<d))){const u=v|(1<<d),i=edges.length;edges.push([v,u]);S[v].push(i);S[u].push(i);}
const faces=Array.from({length:6},(_,j)=>edges.flatMap(([u,v],i)=>((u>>(j>>1)&1)===(j&1)&&(v>>(j>>1)&1)===(j&1))?[i]:[]));
const memo=new Map();
function vc(ns,ms,w){
 const key=[...ns,...ms,...w].join();if(memo.has(key))return memo.get(key);
 let r=0;
 for(let a=-ns[0];a<=ns[0];a+=2)for(let b=-ns[1];b<=ns[1];b+=2){
 const x=[a,b,-a-b];const q=W(...ns,...x);if(!q)continue;
 for(let i of [-1,1]){
 const y=[...x],z=[0,0,0];z[w[0]]=i;z[w[1]]=-i;y[w[0]]+=i;y[w[1]]-=i;
 r+=q*W(...ms,...y)*W(...w.map(()=>1),0,...w.map(k=>z[k]),0)*cg(ns[w[0]],x[w[0]],ms[w[0]],i)*cg(ns[w[1]],x[w[1]],ms[w[1]],-i);
 }}
 memo.set(key,r);return r;
}
const local=faces.map(fs=>S.map(es=>es.flatMap((e,i)=>fs.includes(e)?[i]:[])));
function atId(j){let z=0,fs=faces[j];for(let b=0;b<16;b++){
 let c=1;for(let v=0;v<8;v++){const w=local[j][v];if(!w.length)continue;const x=w.map(i=>b&(1<<fs.indexOf(S[v][i]))?1:-1);c*=W(1,1,0,...x,0);}z+=c;
 }return z;}
const co=faces.map((_,j)=>1/atId(j));
function val(ns,ms,j){
 let prod=co[j];
 for(let v=0;v<8;v++){const w=local[j][v];if(!w.length)continue;prod*=vc(S[v].map(i=>ns[i]),S[v].map(i=>ms[i]),w);}
 return prod*faces[j].reduce((x,e)=>x*Math.sqrt((ns[e]+1)/(ms[e]+1)),1);
}

function barg(ns,ms,j){
 let v=2;
 for(let u=0;u<8;u++){
 const w=local[j][u];if(!w.length)continue;
 const x=S[u][w[0]],y=S[u][w[1]],z=S[u][[0,1,2].find(i=>!w.includes(i))];
 const n=ns[x],m=ns[y],o=ns[z],a=(n+m-o)/2,b=(m+o-n)/2,c=(o+n-m)/2,J=a+b+c;
 const u1=ms[x]-n,u2=ms[y]-m;
 const num=u1===1?(u2===1?(a+1)*(J+2):b*(c+1)):(u2===1?c*(b+1):a*(J+1));
 v*=Math.sqrt(num/(2*(n+1)*(m+1)));
 if(u1===1&&u2===-1)v=-v;
 }
 return v*faces[j].reduce((x,e)=>x*Math.sqrt((ns[e]+1)/(ms[e]+1)),1);
}



const states=[[1,2,1,3,2,4,2,3,0,1,2,1],[2,1,1,4,2,3,2,3,0,1,2,1],[2,1,1,4,2,3,2,3,1,0,1,2],[2,2,0,4,2,3,1,3,1,1,1,2],[2,2,0,3,1,3,1,4,1,1,2,2],[2,2,0,3,1,4,2,3,1,1,2,1]],fs=[4,5,0,1,3,2];

const fail=(v,m)=>{if(!v)throw Error(m)};
const approx=(a,b,t=2e-10)=>fail(Math.abs(a-b)<=t,"different coefficient: "+a+" vs "+b);
const phase=[1,1,1,1,-1,1];
const pref=[1/12,1/6,1/6,1/12,-1/12,1/6];
const lim=[3,1,1,3,-3,1].map(x=>x/32);
let signed=0, energies=0, late=0, perturbation=0;
function checkedBarg(a,b,f){
 let p=0;
 for(let v=0;v<8;v++){
  const w=local[f][v];
  if(w.length&&[0,1,2].find(i=>!w.includes(i))===1)p+=S[v].reduce((s,e)=>s+a[e]+b[e],0)/2;
 }
 return Math.sign(co[f])*sign(p)*barg(a,b,f);
}
fail(new Set(fs).size===6,"uses each distinct cube face");
for(const Q of [0,2,4,6,8,10,12,14,16,18,20,22,24,60,128,1024,16384]){
 const g=states.map(r=>r.map(n=>n+Q));
 for(const r of g){
  fail(S.every(e=>good(...e.map(i=>r[i]))),"Gauss invariant");
  fail(r.reduce((a,n)=>a+n*(n+2),0)===98+68*Q+12*Q*Q,"common Casimir");
  energies++;
 }
 let prod=1;
 for(let i=0;i<6;i++){
  const a=g[i],b=g[(i+1)%6],j=fs[i],change=b.map((x,k)=>x-a[k]);
  fail(change.every((v,k)=>faces[j].includes(k)?Math.abs(v)===1:v===0),"exact four-edge parity");
  fail(change.filter(x=>x===1).length===2&&change.filter(x=>x===-1).length===2,"balanced lift");
  const w=checkedBarg(a,b,j);
  fail(Math.sign(w)===phase[i]&&Math.abs(w)>=1/5000,"lifted sign and lower");
  if(Q===0)approx(w,pref[i]);
  if(Q<=24){
   approx(w,val(a,b,j));approx(w,val(b,a,j));signed+=2;
  }
  if(Q===16384){approx(w,lim[i],.00007);late++;}
  prod*=w;
 }
 fail(prod<0,"negative cyclic product");
 if(Q===0)approx(prod,-1/373248,1e-16);
 if(Q===16384)approx(prod,-27/32**6,1e-9);
}
for(const g of [1e-14,1e-10,1e-7,1/7e6,1/6e6,1/48]){
 const res=2*144*g*g/(1-12*g);
 const E=.5*res, D=.25*res;
 fail(E<=192*g*g*(1+1e-12)&&D<=96*g*g*(1+1e-12),"resolvent bounds");
 fail(4*D+36*g*E<=600*g*g,"uniform cluster shift");
 if(g<1/6e6)fail(600*g*g<g/10000,"negative sign robust");
 perturbation++;
}
console.log(JSON.stringify({signed,energies,late,perturbation}));
