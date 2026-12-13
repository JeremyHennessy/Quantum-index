// Direct derivatives, local orbit ranks, and independent bounded fusion counts.
const assert=(v,m)=>{if(!v)throw Error(m)};
const F=[1n];for(let k=1;k<=170;k++)F.push(F[k-1]*BigInt(k));
const bin=(n,k)=>k<0||k>n?0n:F[n]/(F[k]*F[n-k]);
const sign=k=>k%2?-1n:1n;
function scalar(a,b,c){
 const n=a+b+c;let v=0n;
 for(let k=0;k<=n;k++)v+=sign(k)*bin(n,k)*F[k]**2n*F[n-k]**2n*bin(a,k-c)*bin(a,n-k-c);
 return v;
}
function edge(a,b,c){
 const n=a+b+c,u=n-2*c,v=n-2*b,w=n-2*a;
 if(Math.min(u,v,w)<0)return 0n;
 let s=0n;
 for(let k=0;k<=u;k++){
  const l=a-k,m=b-u+k;
  if(l>=0&&l<=v&&m>=0&&m<=w)s+=sign(u-k+v-l+w-m)*bin(u,k)*bin(v,l)*bin(w,m);
 }
 return sign(u)*(F[n]/(F[u]*F[v]*F[w]))*s*(F[a]*F[b]*F[c])**2n;
}
let residues=0,nonzero=0;
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let c=1;c<=12;c++){
 const n=a+b+c,d=scalar(a,b,c);
 assert(d===edge(a,b,c),"direct derivatives vs exact edge coefficient");
 assert((d!==0n)===(n%2===0&&2*Math.max(a,b,c)<=n),"triangle/parity criterion");
 residues++;nonzero+=+(d!==0n);
}

const p=65521,mod=x=>((x%p)+p)%p;
function power(x,n){let y=1;for(;n;n>>=1,x=mod(x*x))if(n&1)y=mod(y*x);return y}
function ray(a,i,z,w){
 const v=Array(a+1).fill(0);
 for(let k=0;k<=a-i;k++)for(let j=0;j<=i;j++){
  const x=mod(Number(bin(a-i,k)%BigInt(p))*power(z,k));
  const y=mod(Number(bin(i,j)%BigInt(p))*power(w,j));
  v[k+j]=mod(v[k+j]+x*y);
 }
 return v;
}
function orbit(a,i,m){
 const wts=Array.from({length:a+1},(_,k)=>k).filter(k=>0<=a+m-k&&a+m-k<=a);
 const piv=[];let rank=0;
 for(let z=0;z<=a;z++)for(let w=0;w<=a;w++){
  const x=ray(a,i,z,w),y=ray(a,i,w,z), row=wts.map(k=>mod(x[k]*y[a+m-k]));
  for(let j=0;j<row.length;j++)if(row[j]){
   const u=row[j];
   if(piv[j])for(let l=j;l<row.length;l++)row[l]=mod(row[l]-u*piv[j][l]);
   else{piv[j]=row.map(v=>mod(v*power(u,p-2)));rank++;break}
  }
 }
 const missing=[];for(let J=Math.abs(m);J<=a;J++){
  let u=0n;for(let j=0;j<=i;j++)u+=sign(j)*bin(a-J,j)*bin(J,i-j)**2n;
  if(!u)missing.push(J);
 }
 assert(rank===wts.length-missing.length,"literal weighted orbit grid disagrees with fusion");
 return {a,i,m,rank,dim:wts.length,missing};
}
const orbits=[[4,1,-1],[6,1,2],[6,1,3],[6,2,0],[12,1,0],[12,1,3],[12,1,4],[12,1,-4],[20,1,4],[20,1,5],[30,1,6]].map(v=>orbit(...v));

function invar(d,cuts){
 const used=new Set(), match=cuts.map(([i,j,m])=>{assert(!used.has(i)&&!used.has(j),"non-disjoint count");used.add(i);used.add(j);return [i,j,m]});
 const rest=d.map((_,i)=>i).filter(i=>!used.has(i));
 while(rest.length)match.push([rest.shift(),rest.shift(),0]);
 const bands=match.map(([i,j,m])=>[Math.abs(d[i]-d[j]),d[i]+d[j]-2*m]);
 const [[a,b],[c,e],[f,g]]=bands;
 let v=0;for(let x=a;x<=b;x+=2)for(let y=c;y<=e;y+=2){
  let lo=Math.max(f,Math.abs(x-y)),hi=Math.min(g,x+y);
  if((lo+x+y)%2)lo++;
  if(lo<=hi&&((lo-f)%2===0))v+=1+Math.floor((hi-lo)/2);
 }
 return v;
}
function family(a,b,c,i){
 const n=a+b+c,d=n+1-i,hc=n+1-b,hd=n+1-c;
 const t={deg:[n,n,d,d,hc,hd],x:[a-i,i,b,c],y:[i,a-i,b,c],chord:d,center:n};
 const q=t.deg,S=[...t.x.map((s,j)=>[0,j+2,n+1-s]),...t.y.map((s,j)=>[1,j+2,n+1-s])], L=[2,3,d],C=[0,1,n];
 const disj=(v,w)=>!v.slice(0,2).some(x=>w.slice(0,2).includes(x));
 const sum=a=>a.reduce((x,y)=>x+y,0),pairs=(arr,other=[])=>sum(arr.flatMap((v,i)=>arr.slice(i+1).filter(w=>disj(v,w)).map(w=>invar(q,[v,w,...other]))));
 const internal=S.filter(e=>disj(e,L)), s=sum(S.map(x=>invar(q,[x])))-pairs(S);
 const sl=sum(internal.map(x=>invar(q,[x,L])))-pairs(internal,[L]);
 const l=invar(q,[L]),cen=invar(q,[C]),lc=invar(q,[L,C]),R=Math.min(hc,hd)+1;
 assert(sl===2&&l===R&&cen===R&&lc===+(b===c),"original overlap/component dimension");
 return {t,a,b,c,i,rank:[s,s+l-sl,s+l-sl+cen-lc],overlap:sl};
}
const cases=[[4,4,6,1],[6,5,7,2],[12,12,20,1],[20,20,30,1],[30,30,42,1],[6,6,6,2]].map(v=>family(...v));
console.log(JSON.stringify({residues,nonzero,orbits,cases:cases.map(({t,...r})=>r)}));
function full(driver,console){
 const at=driver.indexOf("const fixtures=[");assert(at>0,"original tableau driver missing");
 new Function("console","cases",driver.slice(0,at)+
 '\nfor(const {t,a,b,c,i,rank} of cases.slice(0,2)){\n'+
 'const pred=theoretical(t);A(pred.upper.every((v,j)=>v===rank[j]),"original tableau dimension reconciliation");\n'+
 'const u=numeric(t,rank[2]+8,615019),v=numeric(t,rank[2]+8,732619);A(u.every((x,j)=>x===v[j]&&x===rank[j]),"original bracket polynomial modular rank");\n'+
 'console.log(JSON.stringify({a,b,c,i,rank:u}));\n'+
 '}')(console,cases);
}
if(typeof process!=="undefined"&&process.argv.includes("--physical")){
 const [fs,path]=await Promise.all([import("node:fs"),import("node:path")]);
 full(fs.readFileSync(path.join(path.dirname(process.argv[1]),"verify-unequal-leaf-chord-merged-pole-referee.mjs"),"utf8"),console);
}
