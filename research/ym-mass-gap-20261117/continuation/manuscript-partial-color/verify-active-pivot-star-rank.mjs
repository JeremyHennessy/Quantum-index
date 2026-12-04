// Exact finite-field tests of the pivot-active star count, with direct 5-variable kernels.
const P=1009;
const mod=x=>((x%P)+P)%P;
function tuples(c,k){if(k<0)return [];if(!c.length)return k===0?[[]]:[];const out=[];for(let i=0;i<=Math.min(k,c[0]);i++)for(const v of tuples(c.slice(1),k-i))out.push([i,...v]);return out;}
const inv=[0,1];for(let i=2;i<P;i++)inv[i]=mod(-Math.floor(P/i)*inv[P%i]);
function reduce(rows,n){let rank=0;const piv=[];for(let j=0;j<n&&rank<rows.length;j++){const k=rows.findIndex((r,i)=>i>=rank&&r[j]);if(k<0)continue;[rows[rank],rows[k]]=[rows[k],rows[rank]];const r=rows[rank],v=inv[r[j]];for(let i=j;i<n;i++)r[i]=mod(r[i]*v);for(let i=0;i<rows.length;i++)if(i!==rank&&rows[i][j]){const s=rows[i],w=s[j];for(let p=j;p<n;p++)s[p]=mod(s[p]-w*r[p]);}piv.push(j);rank++;}return {rank,piv};}
function kernelInBox(c,d,ambient){const b=tuples(c,d),t=tuples(c,d-1),map=new Map(t.map((v,i)=>[v.join(),i])),aim=new Map(ambient.map((v,i)=>[v.join(),i])),m=t.map(()=>new Int32Array(b.length));b.forEach((v,j)=>v.forEach((x,i)=>{if(x){const w=[...v];w[i]--;m[map.get(w.join())][j]=x;}}));const {piv}=reduce(m,b.length);if(piv.length!==Math.min(b.length,t.length))throw Error("bad characteristic for derivative");const left=new Set(piv),out=[];for(let j=0;j<b.length;j++)if(!left.has(j)){const row=new Int32Array(ambient.length);row[aim.get(b[j].join())]=1;piv.forEach((p,l)=>row[aim.get(b[p].join())]=mod(-m[l][j]));out.push(row);}return out;}
function count(c,k){if(k<0)return 0;let dp=[1,...Array(k).fill(0)];for(const x of c){let sum=0;dp=dp.map((v,i,a)=>{sum+=v-(a[i-x-1]??0);return sum;});}return dp[k];}
let seed=18229;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);
let seen=0,escaped=0,active=0,onlySingleton=0,failures=0;
function check(n,s,q,h,expected=null){const d=(n.reduce((a,b)=>a+b,0)-s)/2,t=n[h]-q[h];if(!Number.isInteger(d)||d<1||!q[h]||n[h]<d||t<0||t>=d)return;
 const ids=n.map((_,i)=>i).filter(i=>i!==h),z=ids.map(i=>n[i]),m=ids.map(i=>q[i]),u=d-t-1;
 const A=count(z,d),B=count(z,u);
 let union=tuples(z,u).filter(v=>v.some((x,j)=>m[j]&&x<=z[j]-m[j])).length;
 let good=true;for(let j=0;j<m.length;j++)if(m[j]){const b=z.map((x,k)=>x-(j===k?m[j]:0));if(count(b,d)<count(b,u))good=false;}
 const b=tuples(n,d),ambient=count(n,d)-count(n,d-1),cols=[];n.forEach((x,i)=>{if(q[i])cols.push(...kernelInBox(n.map((y,j)=>y-(j===i?q[i]:0)),d,b));});const actual=ambient-reduce(cols,b.length).rank;
 if(expected!==null&&actual!==expected)throw Error('bad fixed example '+actual);
 if(!good){failures++;return}
 const pred=Math.min(A,B)-union;if(actual!==pred)throw Error(JSON.stringify({n,s,q,h,d,u,actual,pred}));seen++;
 const cuts=q.filter(x=>x>0);if(cuts.some((x,i)=>cuts.slice(i+1).some(y=>x+y>s+1)))escaped++;if(cuts.length>1)active++;if(A<B)onlySingleton++;
}
check([6,6,6,0,0],6,[6,6,6,0,0],0,4);
check([16,16,16,1,1],18,[15,15,15,1,1],0,9);
for(let m=1;m<=25;m++){
 const box=[15*m-1,15*m-1,m-1,m-1];
 if(count(box,13*m-5)!==m*m*(12*m-3))throw Error("growing family survivor");
 if(count([16*m,16*m,m,m],16*m)!==(m+1)**2*(15*m+1))throw Error("growing family ambient");
}
for(let j=0;j<1700;j++){const n=Array.from({length:5},()=>rand(6));const h=rand(5),d=1+rand(Math.max(1,n[h]));const s=n.reduce((a,b)=>a+b,0)-2*d;if(s<1)continue;const q=n.map(x=>rand(1+Math.min(s,x)));check(n,s,q,h);}
console.log(JSON.stringify({seen,escaped,active,onlySingleton,failures}));
