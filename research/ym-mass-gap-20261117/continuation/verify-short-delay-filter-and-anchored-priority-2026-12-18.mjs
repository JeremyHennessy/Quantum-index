// Exact coefficient and separation checks, plus finite graph-cut audit.
import {strict as assert} from 'node:assert';
let checks=0; const ck=x=>{assert.ok(x);checks++};
function cheb(m,d){let a=[1n],b=[-1n,m]; if(d===0)return a;
 for(let j=2;j<=d;j++){const p=Array(j+1).fill(0n);for(let k=0;k<b.length;k++){p[k]-=2n*b[k];p[k+1]+=2n*m*b[k];}for(let k=0;k<a.length;k++)p[k]-=a[k];[a,b]=[b,p];}
 return b;
}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
function scaled(a,x,y){let s=0n;for(let j=0;j<a.length;j++)s+=a[j]*x**BigInt(j)*y**BigInt(a.length-1-j);return s}
const abs=a=>a<0n?-a:a;
for(let a=1;a<=8;a++)for(let d=1;d<=20;d++){
 const m=2n*BigInt(a+1), q=cheb(m,d),sq=mul(q,q),y=100n*m;
 const C=scaled(q,3n,m); // b=3/m so argument at b is 2
 ck(C>0n);
 ck(sq.reduce((s,x)=>s+abs(x),0n)===scaled(q,-1n,1n)**2n);
 ck(scaled(sq,3n,m)===C*C);
 for(let i=0n;i<=200n;i+=4n)ck(abs(scaled(q,i,y))<=y**BigInt(d));
 for(let i=300n;i<=y;i+=37n)ck(scaled(q,i,y)*m**BigInt(d)>=C*y**BigInt(d));
}
const nodes=['X','Y','a','b','c','d'];
for(const central of [false,true]){
 let edges=[];for(const h of ['X','Y']) for(const u of nodes.slice(2))edges.push([h,u]);edges.push(['a','b'],['a','c']);if(central)edges.push(['X','Y']);
 function components(removed){let out=[], un=new Set(nodes.filter(x=>!removed.has(x)));while(un.size){let v=[un.values().next().value];un.delete(v[0]);for(let i=0;i<v.length;i++)for(const [a,b] of edges){const u=a===v[i]?b:b===v[i]?a:null;if(un.has(u)){v.push(u);un.delete(u);}}out.push(v)}return out}
 const cuts=[];
 for(let mask=1;mask<64;mask++){const r=new Set(nodes.filter((_,i)=>mask&(1<<i))),cc=components(r);if(![...r].every(v=>components(new Set([...r].filter(u=>v!==u))).length<cc.length))continue;
  cuts.push([...r].join(''));ck([...r].every(v=>cc.filter(c=>c.some(u=>edges.some(e=>e.includes(u)&&e.includes(v)))).length>=2));}
 ck(JSON.stringify(cuts)===JSON.stringify(central?['XY','XYa']:['XY','XYa','abcd']));
}
console.log(checks+' exact checks passed');
