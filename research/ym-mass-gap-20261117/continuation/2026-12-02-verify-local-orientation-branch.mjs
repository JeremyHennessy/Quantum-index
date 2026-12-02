import assert from 'node:assert/strict';
let state=97,k=0;
const ok=x=>{assert.ok(x);k++};
const rand=()=>{state=(Math.imul(1103515245,state)+12345)>>>0;return state/2**32-.5};
const norm=x=>{const a=Math.hypot(...x);return x.map(y=>y/a)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mul=(a,b)=>{const t=a.slice(1),u=b.slice(1);return [a[0]*b[0]-dot(t,u),...cross(t,u).map((x,j)=>x+a[0]*u[j]+b[0]*t[j])]};
const inv=a=>[a[0],...a.slice(1).map(x=>-x)];
const q=()=>norm(Array.from({length:4},rand));
const adj=(q,x)=>mul(mul(q,[0,...x]),inv(q)).slice(1);
const diff=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
for(let i=0;i<2500;i++){
 const na=norm(Array.from({length:3},rand)), nb=norm(Array.from({length:3},rand)), v=q();
 const J=v=>mul(mul([0,...na],v),inv([0,...nb]));
 ok(diff(J(J(v)),v)<4e-13);
 let b=Array.from({length:3},rand);const db=dot(b,nb);b=norm(b.map((x,j)=>x-db*nb[j]));
 const m=adj(v,b), mm=adj(J(v),b), a=dot(m,na);
 ok(diff(mm,m.map((x,j)=>x-2*a*na[j]))<4e-13);
 const cos=Math.abs(dot(na,adj(v,nb)));
 ok(Math.abs((2-2*Math.abs(dot(v,J(v))))-(2-2*cos))<4e-13);
 ok(2-2*cos+1e-15>=1-cos*cos);
}
for(const beta of [1,4,8,30])for(const v of [-.8,-.2,0,.2,.8])for(const w of [-.75,-.1,0,.1,.75]){
 const c=Math.exp(beta*v)+Math.exp(-beta*v),d=Math.exp(beta*w)+Math.exp(-beta*w);
 ok(Math.abs(c/(c+d)-.5)<1e-12 || (c>d)===(Math.abs(v)>Math.abs(w)));
}
console.log(k+' branch, Haar-involution and choice checks passed');
