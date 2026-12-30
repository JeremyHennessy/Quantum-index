// Exact modular near-flat thermal patch mobility rank witness.
const p=1009,mod=x=>((x%p)+p)%p;function pow(x,k){let y=1;while(k){if(k&1)y=mod(y*x);x=mod(x*x);k>>=1}return y;}
function rank(mat){let a=mat.map(r=>r.map(mod)),j=0,piv=[];for(let k=0;k<a[0].length&&j<a.length;k++){let i=j;while(i<a.length&&!a[i][k])i++;if(i===a.length)continue;[a[i],a[j]]=[a[j],a[i]];let z=pow(a[j][k],p-2);a[j]=a[j].map(x=>mod(x*z));for(let i=j+1;i<a.length;i++){let f=a[i][k];if(f)for(let c=k;c<a[i].length;c++)a[i][c]=mod(a[i][c]-f*a[j][c]);}piv.push(k);j++;}return {rank:j,piv};}
let assertions=0;function ck(x){assertions++;if(!x)throw Error("failed "+assertions)}
for(const L of [6,8]){const n=3*L**3,at=(x,y,z,d)=>3*(modL(x)+L*modL(y)+L*L*modL(z))+d,modL=x=>(x+L)%L;const rows=[];let seed=123456789;const x=Array.from({length:n},()=>[0,0,0].map(()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%17-8}));
for(let z=0;z<L;z++)for(let y=0;y<L;y++)for(let xx=0;xx<L;xx++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let b=[xx,y,z],bi=b.slice(),bj=b.slice();bi[i]++;bj[j]++;rows.push([[at(...b,i),1],[at(...bi,j),1],[at(...bj,i),-1],[at(...b,j),-1]])}
function C(v){return rows.map(r=>[0,1,2].map(k=>r.reduce((s,[e,t])=>s+t*v[e][k],0)))}
function Ct(v){const a=Array.from({length:n},()=>[0,0,0]);for(let i=0;i<rows.length;i++)for(const [e,t] of rows[i])for(let k=0;k<3;k++)a[e][k]+=t*v[i][k];return a}
const f=C(x),k1=Ct(f),k2=Ct(C(k1)),active=[];let a0=L/2-1;for(let z=a0;z<=a0+1;z++)for(let y=a0;y<=a0+1;y++)for(let xx=a0;xx<=a0+1;xx++)for(let d=0;d<3;d++)if([xx,y,z][d]===a0)active.push(at(xx,y,z,d));ck(active.length===12);
let jac=[];for(let i=0;i<rows.length;i++){let rr=rows[i],r=active.flatMap(e=>{let a=rr.find(x=>x[0]===e);return a?f[i].map(v=>a[1]*v):[0,0,0]});if(rr.some(([e])=>active.includes(e)))jac.push(r);}
ck(jac.length===30);let r1=rank(jac),r2=rank(jac.concat([active.flatMap(e=>k2[e].map(v=>2*v))]));ck(r1.rank===30&&r2.rank===31);console.log("L",L,"trace rank",r1.rank,"augmented",r2.rank,"pivots",JSON.stringify(r2.piv));}
console.log("exact modular assertions",assertions,"PASS");
