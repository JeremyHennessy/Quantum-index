// The graph rank fixtures are exact modular arithmetic. Clock sums are floating-point cross-checks only.
let checks=0;const ck=x=>{if(!x)throw Error("fixture "+checks);checks++;};
const prime=1009,mod=x=>((x%prime)+prime)%prime;
const factorial=[1];for(let i=1;i<=64;i++)factorial.push(mod(i*factorial.at(-1)));
function inv(a){let o=1;for(let p=prime-2;p;p>>=1,a=mod(a*a))if(p&1)o=mod(o*a);return o;}
function mons(r,m,d){if(d<0)return[];if(r===0)return d===0?[[]]:[];let z=[];
 for(let u=0;u<m&&u<=d;u++)for(const v of mons(r-1,m,d-u))z.push([u,...v]);return z;}
function rank(rows){
 let s=0,n=rows[0]?.length??0;
 for(let c=0;c<n;c++){const p=rows.findIndex((r,i)=>i>=s&&r[c]);if(p<0)continue;
 [rows[p],rows[s]]=[rows[s],rows[p]];const u=inv(rows[s][c]);
 for(let i=s+1;i<rows.length;i++)if(rows[i][c]){const q=mod(u*rows[i][c]);for(let j=c;j<n;j++)rows[i][j]=mod(rows[i][j]-q*rows[s][j]);}s++;}
 return s;
}
for(let m=2;m<=14;m++)for(const r of [2,3]){
 const last=r===2?Math.floor(3*(m-1)/2):2*m-2;
 for(let d=Math.max(0,last-2);d<=last+2;d++){
  const a=mons(r,m,d),b=mons(r,m,d-m);
  const M=a.map(x=>b.map(y=>{const z=x.map((t,i)=>t-y[i]);if(z.some(j=>j<0))return 0;return z.reduce((v,j)=>mod(v*inv(factorial[j])),factorial[m]);}));
  const q=a.length-rank(M);ck(q===Math.max(0,a.length-b.length));ck((q>0)===(d<=last));
 }
}
ck(3*8>Math.floor(7*6/2));
ck(16-9===7);ck((16-27)===-11);
const alpha=[.7,1.1,-.8];
function val(L,al,a){
 let v=0,c=0;for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++){
  const p=[i,j,k],w=theta=>2*Math.hypot(...p.map((q,h)=>Math.sin((2*Math.PI*q+theta[h])/(2*L))));
  const s=x=>a?2*Math.asinh(x/2):x;
  const u=2*(s(w(al))-s(w([0,0,0])))-c,t=v+u;c=(t-v)-u;v=t;
 }return v;
}
let cut=0;for(let i=-32;i<=32;i++)for(let j=-32;j<=32;j++)for(let k=-32;k<=32;k++){
 const r=i*i+j*j+k*k;if(r)cut+=(1-Math.cos(i*alpha[0]+j*alpha[1]+k*alpha[2]))/r**3/Math.PI**2;
}
let old=Infinity;
for(const L of [8,12,16,24,32,48]){
 const a=val(L,alpha,false),b=val(L,alpha,true);ck(a>0&&b>a);
 ck(Math.abs(a-val(L,alpha.map(x=>-x),false))<1e-8);
 ck(Math.abs(a-val(L,alpha.map((x,i)=>x+(i===0?2*Math.PI:0)),false))<1e-8);
 const defect=Math.abs(L**3*(b-a)-cut);ck(defect<old);old=defect;
}ck(old<.002);
console.log("PASS "+checks+" fixture checks (261 exact algebra, 25 numerical clock)");
