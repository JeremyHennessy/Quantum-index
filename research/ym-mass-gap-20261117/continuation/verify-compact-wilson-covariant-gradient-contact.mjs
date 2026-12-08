const ck=(b,m)=>{if(!b)throw Error(m)};
const Q=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], norm=x=>Math.hypot(...x), A=(q,x)=>Q(Q(q,[0,...x]),inv(q)).slice(1);
const add=(x,y,s=1)=>x.map((z,i)=>z+s*y[i]), dot=(x,y)=>x.reduce((r,z,i)=>r+z*y[i],0), scale=(x,s)=>x.map(z=>z*s);
const edges=[[0,1],[0,2],[1,2]], n=3,vol=n**3;
const step=(x,i,s=1)=>x+( ((Math.floor(x/n**i)%n+s+n)%n) -Math.floor(x/n**i)%n)*n**i;
let checks=0,seed=991;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed/4294967296)*2-1;};
for(let t=0;t<32;t++){
 const us=Array.from({length:vol},()=>Array.from({length:3},()=>{let v=[1+rnd(),rnd(),rnd(),rnd()];return scale(v,1/norm(v));}));
 const p=(x,i,j)=>[us[x][i],us[step(x,i)][j],inv(us[step(x,j)][i]),inv(us[x][j])].reduce(Q);
 const f=(x,i,j)=>i===j?[0,0,0]:p(x,i,j).slice(1);
 const d=(f,i,s=1)=>x=>{const y=step(x,i,s);return add(A(s===1?us[x][i]:inv(us[y][i]),f(y)),f(x),-1);};
 const path=(x,is)=>{let q=[1,0,0,0];for(const i of is){q=Q(q,us[x][i]);x=step(x,i);}return q;};
 let lhs=0,tail=0,d2=0,del2=0;
 for(let x=0;x<vol;x++){
  const dirs=[0,1,2], df=add(add(d(y=>f(y,1,2),0)(x),d(y=>f(y,0,2),1)(x),-1),d(y=>f(y,0,1),2)(x));
  d2+=dot(df,df);let loop=[1,0,0,0],sum=[0,0,0],seq=[[0,1,2],[1,0,2],[1,2,0],[2,1,0],[2,0,1],[0,2,1],[0,1,2]];
  for(let j=0;j<6;j++){const z=Q(path(x,seq[j]),inv(path(x,seq[j+1])));loop=Q(loop,z);sum=add(sum,z.slice(1));}
  ck(norm(add(loop,[1,0,0,0],-1))<1e-12&&norm(add(df,sum))<1e-12,"cube");
  for(const i of dirs){
   let v=[0,0,0];for(const j of dirs)v=add(v,d(y=>f(y,j,i),j,-1)(x));del2+=dot(v,v);
   if(x===0){const orig=us[x][i];const total=()=>Array.from({length:vol},(_,y)=>edges.reduce((s,[k,l])=>s+1-p(y,k,l)[0],0)).reduce((s,z)=>s+z,0);
      const h=1e-5;us[x][i]=Q([Math.cos(h),Math.sin(h),0,0],orig);const pp=total();
      us[x][i]=Q([Math.cos(h),-Math.sin(h),0,0],orig);const pm=total();us[x][i]=orig;
      ck(Math.abs((pp-pm)/(2*h)-v[0])<1e-8,"staple force");}
  }
  for(const [i,j] of edges){
   const fj=f(x,i,j),comm=(ff,a,b)=>add(d(d(ff,b,-1),a)(x),d(d(ff,a),b,-1)(x),-1);
   for(const k of dirs){const u=d(y=>f(y,i,j),k)(x);lhs+=dot(u,u);tail+=dot(fj,add(comm(y=>f(y,k,j),i,k),comm(y=>f(y,k,i),j,k),-1));}
  }checks++;
 }
 ck(Math.abs(lhs+tail-d2-del2)<1e-9,"commutator covariant identity");
}
console.log({checks,fields:32,forceComparisons:96});
